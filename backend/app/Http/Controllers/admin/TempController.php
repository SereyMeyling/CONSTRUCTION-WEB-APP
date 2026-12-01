<?php

namespace App\Http\Controllers\admin;
use App\Models\TempImage;
use Illuminate\Routing\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Illuminate\Support\Facades\File;
class TempController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|mimes:png,jpg,jpeg,gif'

        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors('image')
            ]);
        }
        $image = $request->image;

        $ext = $image->getClientOriginalExtension();
        $imageName = strtotime('now') . '.' . $ext;
        // save data in temp images table
        $model = new TempImage();
        $model->name = $imageName;
        $model->save();
        // save image in uploads/temp dir
        $image->move(public_path('uploads/temp'), $imageName);
        // create small thumbnail here


        $sourcePath = public_path('uploads/temp/' . $imageName);
        $destPath = public_path('uploads/temp/thumb/' . $imageName);

        // បង្កើត folder ប្រសិនបើមិនទាន់មាន
        if (!File::exists(dirname($destPath))) {
            File::makeDirectory(dirname($destPath), 0755, true);
        }

        $manager = ImageManager::usingDriver(Driver::class);
        $thumbnail = $manager->decodePath($sourcePath);

        $thumbnail->coverDown(300, 300);
        $thumbnail->save($destPath);


        return response()->json([
            'status' => true,
            'message' => 'Image uploaded successfully',
            'data' => [
                'id' => $model->id,
                'image' => $model->name,
            ],
        ]);

    }
}
