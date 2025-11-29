<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class PageSection extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'identifier', 'html_template', 'fields_config', 
        'css_styles', 'javascript', 'is_active'
    ];

    protected $casts = [
        'fields_config' => 'array',
        'is_active' => 'boolean'
    ];

    public function pages()
    {
        return $this->belongsToMany(Page::class, 'page_section')
                    ->withPivot('order', 'section_data')
                    ->withTimestamps()
                    ->orderBy('order');
    }

    public function getDynamicFields()
    {
        return $this->fields_config ?? [];
    }

    public function getTemplateVariables()
    {
        preg_match_all('/\{(\w+)\}/', $this->html_template, $matches);
        return $matches[1] ?? [];
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeByIdentifier($query, $identifier)
    {
        return $query->where('identifier', $identifier);
    }
}
