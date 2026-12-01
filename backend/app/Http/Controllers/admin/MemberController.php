<?php

namespace App\Http\Controllers\admin;

use App\Models\Member;
use File;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Str;
use App\Models\TempImage;

class MemberController extends Controller
{
    public function index()
    {
        $member = Member::orderBy('created_at', "DESC")->get();
        return response()->json([
            'status' => true,
            'data' => $member
        ]);
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'job_title' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }
        $member = new Member();
        $member->name = $request->name;
        $member->job_title = $request->job_title;
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                $member->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->creatememberImage($tempImage, $member);

            if (!$fileName) {
                $member->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process the uploaded image',
                ], 422);
            }

            $member->image = $fileName;
            $member->save();
        }
        return response()->json([
            'status' => true,
            'messages' => "Member added successfully!"
        ]);
    }
    public function show($id)
    {
        $member = Member::find($id);
        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => "Member not found"
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $member
        ]);
    }
    public function update($id, Request $request)
    {
        $member = Member::find($id);
        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => "Member not found"
            ]);
        }
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'job_title' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $member->name = $request->name;
        $member->job_title = $request->job_title;
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->creatememberImage($tempImage, $member);

            if (!$fileName) {
                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process the uploaded image',
                ], 422);
            }

            $oldImage = $member->image;

            $member->image = $fileName;
            $member->save();

            if (!empty($oldImage)) {
                File::delete(
                    public_path('uploads/members/' . $oldImage)
                );
            }
        } else {
            $member->save();
        }
        return response()->json([
            'status' => true,
            'messages' => "Member updated successfully!"
        ]);
    }
    public function destroy($id)
    {
        $member = Member::find($id);

        if (!$member) {
            return response()->json([
                'status' => false,
                'message' => 'member not found',
            ], 404);
        }

        if (!empty($member->image)) {
            File::delete(
                public_path('uploads/members/' . $member->image)
            );

        }
        $member->delete();
        return response()->json([
            'status' => true,
            'message' => 'member deleted successfully',
        ]);
    }
    private function creatememberImage(TempImage $tempImage, Member $member)
    {
        $sourcePath = public_path('uploads/temp/' . $tempImage->name);

        if (!File::exists($sourcePath)) {
            return null;
        }

        $smallDir = public_path('uploads/member');

        foreach ([$smallDir] as $dir) {
            if (!File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }
        }

        $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);
        $fileName = time() . '_' . $member->id . '.' . $ext;

        $manager = ImageManager::usingDriver(Driver::class);

        // Create thumbnail
        $smallImage = $manager->decodePath($sourcePath);
        $smallImage->coverDown(500, 600);
        $smallImage->save($smallDir . '/' . $fileName);



        return $fileName;
    }
}
