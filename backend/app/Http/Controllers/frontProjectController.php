<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class frontProjectController extends Controller
{
    public function lastestProjects(Request $request)
    {
        $projects = Project::orderBy('created_at', 'DESC')->where('status', 1)->limit($request->limit)->get();
        return response()->json([
            'status' => true,
            'data' => $projects
        ]);
    }
    public function index()
    {
        $projects = Project::orderBy('created_at', 'DESC')->where('status', 1)->get();
        return response()->json([
            'status' => true,
            'data' => $projects
        ]);
    }
    public function project($id)
    {
        $project = Project::find($id);
        if ($project == null) {
            return response()->json([
                'status' => false,
                'mmessage' => "Project not found"
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $project
        ]);
    }
}
