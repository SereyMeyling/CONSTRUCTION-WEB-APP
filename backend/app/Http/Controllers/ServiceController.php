<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Str;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::orderBy('created_at', 'DESC')->get();

        return response()->json([
            'status' => true,
            'data' => $services,
        ]);
    }

    public function store(Request $request)
    {
        $request->merge([
            'slug' => Str::slug($request->slug),
        ]);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'slug' => 'required|string|unique:services,slug',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $service = new Service();
        $service->title = $request->title;
        $service->slug = Str::slug($request->slug);
        $service->short_desc = $request->short_desc;
        $service->content = $request->content;
        $service->status = $request->status ?? 1;

        $service->save();

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                $service->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->createServiceImage($tempImage, $service);

            if (!$fileName) {
                $service->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process the uploaded image',
                ], 422);
            }

            $service->image = $fileName;
            $service->save();
        }

        return response()->json([
            'status' => true,
            'message' => 'Service added successfully',
            'data' => $service,
        ]);
    }

    public function show($id)
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found',
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $service,
        ]);
    }

    public function update(Request $request, $id)
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found',
            ], 404);
        }

        $request->merge([
            'slug' => Str::slug($request->slug),
        ]);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'slug' => 'required|string|unique:services,slug,' . $id . ',id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $service->title = $request->title;
        $service->slug = Str::slug($request->slug);
        $service->short_desc = $request->short_desc;
        $service->content = $request->content;
        $service->status = $request->status ?? 1;

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->createServiceImage($tempImage, $service);

            if (!$fileName) {
                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process the uploaded image',
                ], 422);
            }

            $oldImage = $service->image;

            $service->image = $fileName;
            $service->save();

            if (!empty($oldImage)) {
                File::delete(
                    public_path('uploads/services/small/' . $oldImage)
                );

                File::delete(
                    public_path('uploads/services/large/' . $oldImage)
                );
            }
        } else {
            $service->save();
        }

        return response()->json([
            'status' => true,
            'message' => 'Service updated successfully',
            'data' => $service,
        ]);
    }

    public function destroy($id)
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found',
            ], 404);
        }

        if (!empty($service->image)) {
            File::delete(
                public_path('uploads/services/small/' . $service->image)
            );

            File::delete(
                public_path('uploads/services/large/' . $service->image)
            );
        }

        $service->delete();

        return response()->json([
            'status' => true,
            'message' => 'Service deleted successfully',
        ]);
    }

    private function createServiceImage(TempImage $tempImage, Service $service)
    {
        $sourcePath = public_path('uploads/temp/' . $tempImage->name);

        if (!File::exists($sourcePath)) {
            return null;
        }

        $smallDir = public_path('uploads/services/small');
        $largeDir = public_path('uploads/services/large');

        foreach ([$smallDir, $largeDir] as $dir) {
            if (!File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }
        }

        $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);
        $fileName = time() . '_' . $service->id . '.' . $ext;

        $manager = ImageManager::usingDriver(Driver::class);

        // Create thumbnail
        $smallImage = $manager->decodePath($sourcePath);
        $smallImage->coverDown(500, 600);
        $smallImage->save($smallDir . '/' . $fileName);

        // Create large image
        $largeImage = $manager->decodePath($sourcePath);
        $largeImage->scaleDown(1200);
        $largeImage->save($largeDir . '/' . $fileName);

        return $fileName;
    }
}
