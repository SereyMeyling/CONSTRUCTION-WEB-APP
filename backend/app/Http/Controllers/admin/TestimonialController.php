<?php

namespace App\Http\Controllers\admin;


use App\Models\TempImage;
use App\Models\Testimonial;
use File;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Validator;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonial = Testimonial::orderBy('created_at', 'DESC')->get();
        return response()->json([
            'status' => true,
            'data' => $testimonial
        ]);
    }

    public function show($id)
    {
        $testimonial = Testimonial::find($id);
        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'Testimonial not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $testimonial
        ]);
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'testimonial' => 'required',
            'citation' => 'required',
        ]);
        if ($validator->fails()) {
            return response()
                ->json([
                    'status' => false,
                    'errors' => $validator->errors()
                ]);
        }
        $testimonial = new Testimonial();
        $testimonial->testimonial = $request->testimonial;
        $testimonial->citation = $request->citation;
        $testimonial->designation = $request->designation;
        $testimonial->status = $request->status ?? 1;
        $testimonial->save();


        if ($request->filled('imageId') && $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if ($tempImage !== null) {
                $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);

                $fileName = time() . '_' . $testimonial->id . '.' . $ext;

                $sourcePath = public_path('uploads/temp/' . $tempImage->name);
                $destPath = public_path('uploads/testimonial/' . $fileName);

                if (!File::exists(dirname($destPath))) {
                    File::makeDirectory(dirname($destPath), 0755, true);
                }

                $manager = ImageManager::usingDriver(Driver::class);
                $image = $manager->decodePath($sourcePath);

                $image->coverDown(300, 300);
                $image->save($destPath);

                $testimonial->image = $fileName;
                $testimonial->save();
            }
        }


        return response()
            ->json([
                'status' => true,
                'errors' => 'Testimonial added successfully!'
            ]);

    }
    public function update($id, Request $request)
    {
        $testimonial = Testimonial::find($id);
        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'Testimonial not found'
            ]);
        }
        $validator = Validator::make($request->all(), [
            'testimonial' => 'required',
            'citation' => 'required',
        ]);
        if ($validator->fails()) {
            return response()
                ->json([
                    'status' => false,
                    'errors' => $validator->errors()
                ]);
        }

        $testimonial->testimonial = $request->testimonial;
        $testimonial->citation = $request->citation;
        $testimonial->designation = $request->designation;
        $testimonial->save();

        if ($request->imagedId > 0) {
            $oldImage = $testimonial->image;
            $tempImage = TempImage::find($request->imageId);
            if ($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);
                $fileName = time() . '_' . $testimonial->id . '.' . $ext;
                // create large thumbnail here
                $sourcePath = public_path('uploads/temp/' . $tempImage->name);
                $destPath = public_path('uploads/testimonial/' . $fileName);
                $manager = new TempImage(Driver::class);
                $image = $manager->read($sourcePath);
                $image->coverDown(300, 300);
                $image->save($destPath);

                $testimonial->image = $fileName;
                $testimonial->save();

                if ($oldImage != '') {
                    File::delete(public_path('uploads/testimonial/' . $oldImage));

                }

            }
        }

        return response()
            ->json([
                'status' => true,
                'errors' => 'Testimonial updated successfully!'
            ]);

    }


    public function destroy($id)
    {
        $testimonial = Testimonial::find($id);
        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'data' => 'testimonial not found'
            ]);
        }

        if ($testimonial->image != '') {
            File::delete(public_path('uploads/testimonial/' . $testimonial->image));

        }
        $testimonial->delete();
        return response()->json([
            'status' => true,
            'data' => 'testimonial deleted successfully'
        ]);
    }


}
