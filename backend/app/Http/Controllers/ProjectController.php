<?php

namespace App\Http\Controllers;

use App\Models\Project;
use File;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Str;
use Validator;
use App\Models\TempImage;


class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::orderBy('created_at', 'DESC')->get();
        return response()->json([
            'status' => true,
            'data' => $projects
        ]);
    }
    public function store(Request $request)
    {
        $request->merge(['slug' => Str::slug($request->slug)]);
        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:projects,slug',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }
        $project = new Project();
        $project->title = $request->title;
        $project->slug = Str::slug($request->slug);
        $project->short_desc = $request->short_desc;
        $project->content = $request->content;
        $project->construction_type = $request->construction_type;
        $project->sector = $request->sector;
        $project->status = $request->status;
        $project->location = $request->location;
        $project->save();

        if ($request->filled('imageId') && $request->imageId > 0) {

            $tempImage = TempImage::find($request->imageId);

            if (
                $tempImage && File::exists(
                    public_path('uploads/temp/' . $tempImage->name)
                )
            ) {
                $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);
                $fileName = time() . '_' . $project->id . '.' . $ext;

                $sourcePath = public_path('uploads/temp/' . $tempImage->name);

                $smallDir = public_path('uploads/projects/small');
                $largeDir = public_path('uploads/projects/large');

                foreach ([$smallDir, $largeDir] as $dir) {
                    if (!File::exists($dir)) {
                        File::makeDirectory($dir, 0755, true);
                    }
                }



                $manager = ImageManager::usingDriver(Driver::class);

                $smallImage = $manager->decodePath($sourcePath);
                $smallImage->coverDown(500, 600);
                $smallImage->save($smallDir . '/' . $fileName);

                $largeImage = $manager->decodePath($sourcePath);
                $largeImage->scaleDown(1200);
                $largeImage->save($largeDir . '/' . $fileName);
                $project->image = $fileName;
                $project->save();
            }

        }
        return response()->json([
            'status' => true,
            'message' => 'Project added successfully',
            'data' => $project,
        ]);
    }


    public function update($id, Request $request)
    {
        $project = Project::find($id);

        if (!$project) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found',
            ], 404);
        }

        $request->merge([
            'slug' => Str::slug($request->slug),
        ]);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'slug' => 'required|string|unique:projects,slug,' . $id,
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $project->title = $request->title;
        $project->slug = Str::slug($request->slug);
        $project->short_desc = $request->short_desc;
        $project->content = $request->content;
        $project->construction_type = $request->construction_type;
        $project->sector = $request->sector;
        $project->status = $request->status;
        $project->location = $request->location;

        // Process a new image only when imageId is provided.
        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $sourcePath = public_path('uploads/temp/' . $tempImage->name);

            if (!File::exists($sourcePath)) {
                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image file not found',
                ], 422);
            }

            $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);
            $fileName = time() . '_' . $project->id . '.' . $ext;

            $smallDir = public_path('uploads/projects/small');
            $largeDir = public_path('uploads/projects/large');

            foreach ([$smallDir, $largeDir] as $dir) {
                if (!File::exists($dir)) {
                    File::makeDirectory($dir, 0755, true);
                }
            }
            $manager = ImageManager::usingDriver(Driver::class);

            $smallImage = $manager->decodePath($sourcePath);
            $smallImage->coverDown(500, 600);
            $smallImage->save($smallDir . '/' . $fileName);

            $largeImage = $manager->decodePath($sourcePath);
            $largeImage->scaleDown(1200);
            $largeImage->save($largeDir . '/' . $fileName);

            // Delete old images after creating the replacements.
            if (!empty($project->image)) {
                File::delete(public_path(
                    'uploads/projects/small/' . $project->image
                ));

                File::delete(public_path(
                    'uploads/projects/large/' . $project->image
                ));
            }

            $project->image = $fileName;
        }

        $project->save();

        return response()->json([
            'status' => true,
            'message' => 'Project updated successfully',
            'data' => $project,
        ]);
    }


    public function show($id)
    {
        $project = Project::find($id);

        if (!$project) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found',
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $project,
        ]);
    }
    public function destroy($id)
    {
        $project = Project::find($id);

        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found'
            ]);
        }
        File::delete(public_path('uploads/services/large/' . $project->image));
        File::delete(public_path('uploads/services/small/' . $project->image));
        $project->delete();

        return response()->json([
            'status' => true,
            'message' => "Project deleted successfully"
        ]);
    }



}
