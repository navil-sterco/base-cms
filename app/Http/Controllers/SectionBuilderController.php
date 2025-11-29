<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Inertia\Inertia;
use App\Models\Image;
use App\Models\PageSection;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class SectionBuilderController extends Controller
{
    public function sections($pageId)
    {
        $page = Page::findOrFail($pageId);
        $page->load(['sections' => function($query) {
            $query->orderBy('order');
        }]);

        $activeSections = $page->sections;
        $sections = PageSection::active()->get(['id', 'name', 'identifier', 'fields_config']);

        return Inertia::render('Page/Sections', [
            'page' => $page,
            'activeSections' => $activeSections,
            'sections' => $sections,
        ]);
    }

    public function storeSections(Request $request, $pageId)
    {
        $page = Page::findOrFail($pageId);
        
        $request->validate([
            'sections' => 'required|array',
            'sections.*.section_id' => 'required|exists:page_sections,id',
            'sections.*.order' => 'required|integer',
            'sections.*.section_data' => 'required|string',
            'sections.*.files' => 'sometimes|array',
            'sections.*.files.*' => 'file|mimes:jpg,jpeg,png,gif,svg,webp,mp4,avi,mov,ico|max:3000',
        ]);

        try {
            // First, detach all existing sections for this page
            $page->sections()->detach();
            
            foreach ($request->sections as $index => $section) {
                $sectionData = json_decode($section['section_data'], true);
                
                // Handle file uploads for this section
                if (isset($section['files'])) {
                    foreach ($section['files'] as $fieldName => $file) {
                        if ($file instanceof \Illuminate\Http\UploadedFile) {
                            // Generate unique filename
                            $extension = $file->getClientOriginalExtension();
                            $filename = 'section_' . $section['section_id'] . '_' . time() . '_' . uniqid() . '.' . $extension;
                            
                            // Create folder path like: assets/img/pages/{page-id}/
                            $folder = 'assets/img/pages/' . $page->id . '/';
                            $path = public_path($folder);
                            
                            // Create directory if it doesn't exist
                            if (!File::exists($path)) {
                                File::makeDirectory($path, 0755, true);
                            }
                            
                            // Move file to public directory
                            $file->move($path, $filename);
                            
                            // Store the relative path in section data
                            $sectionData[$fieldName] = asset($folder . $filename);
                        }
                    }
                }

                // Attach each section individually - this allows multiple same sections
                $page->sections()->attach($section['section_id'], [
                    'order' => $section['order'],
                    'section_data' => json_encode($sectionData),
                ]);
            }

            return redirect()->back()->with('success', 'Sections saved successfully!');
            
        } catch (\Exception $e) {
            \Log::error('Error saving sections: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Error saving sections: ' . $e->getMessage());
        }
    }

    public function destroySection($id)
    {
        DB::table('page_section')->where('id', $id)->delete();
        return back()->with('success', 'Section deleted successfully!');
    }
}