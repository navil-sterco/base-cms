<?php

namespace App\Http\Controllers;
use Carbon\Carbon;
use Inertia\Inertia;
use App\Models\Banner;
use App\Models\Course;
use App\Models\School;
use App\Models\Program;
use App\Models\Happening;
use App\Models\Recruiter;
use App\Models\Department;
use App\Models\ContactInfo;
use App\Models\Testimonial;
use App\Models\FactsAndFigures;


class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/Dashboard');
    }
}
