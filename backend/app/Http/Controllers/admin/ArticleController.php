<?php

namespace App\Http\Controllers\admin;

use App\Models\Article;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\GD\Driver;
use Str;

class ArticleController extends Controller
{
    public function index()
    {
        $articles = Article::orderBy('created_at', 'DESC')->get();

        return response()->json([
            'status' => true,
            'data' => $articles,
        ]);
    }

    public function show($id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $article,
        ]);
    }

    public function store(Request $request)
    {
        $request->merge([
            'slug' => Str::slug($request->slug),
        ]);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:articles,slug',
            'author' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:0,1',
            'imageId' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $article = new Article();
        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;
        $article->save();

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                $article->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->createArticleImage($tempImage, $article);

            if (!$fileName) {
                $article->delete();

                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process article image',
                ], 422);
            }

            $article->image = $fileName;
            $article->save();
        }

        return response()->json([
            'status' => true,
            'message' => 'Article added successfully',
            'data' => $article,
        ], 201);
    }

    public function update($id, Request $request)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ], 404);
        }

        $request->merge([
            'slug' => Str::slug($request->slug),
        ]);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:articles,slug,' . $id . ',id',
            'author' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:0,1',
            'imageId' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;

        if ($request->filled('imageId') && (int) $request->imageId > 0) {
            $tempImage = TempImage::find($request->imageId);

            if (!$tempImage) {
                return response()->json([
                    'status' => false,
                    'message' => 'Temporary image not found',
                ], 422);
            }

            $fileName = $this->createArticleImage($tempImage, $article);

            if (!$fileName) {
                return response()->json([
                    'status' => false,
                    'message' => 'Unable to process article image',
                ], 422);
            }

            $oldImage = $article->image;
            $article->image = $fileName;
        }

        $article->save();

        if (!empty($oldImage ?? null)) {
            File::delete(
                public_path('uploads/articles/small/' . $oldImage)
            );

            File::delete(
                public_path('uploads/articles/large/' . $oldImage)
            );
        }

        return response()->json([
            'status' => true,
            'message' => 'Article updated successfully',
            'data' => $article,
        ]);
    }

    public function destroy($id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ], 404);
        }

        if (!empty($article->image)) {
            File::delete(
                public_path('uploads/articles/small/' . $article->image)
            );

            File::delete(
                public_path('uploads/articles/large/' . $article->image)
            );
        }

        $article->delete();

        return response()->json([
            'status' => true,
            'message' => 'Article deleted successfully',
        ]);
    }

    private function createArticleImage(TempImage $tempImage, Article $article)
    {
        $sourcePath = public_path('uploads/temp/' . $tempImage->name);

        if (!File::exists($sourcePath)) {
            return null;
        }

        $smallDir = public_path('uploads/articles/small');
        $largeDir = public_path('uploads/articles/large');

        foreach ([$smallDir, $largeDir] as $dir) {
            if (!File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }
        }

        $ext = pathinfo($tempImage->name, PATHINFO_EXTENSION);
        $fileName = time() . '_' . $article->id . '.' . $ext;

        $manager = ImageManager::usingDriver(Driver::class);

        $smallImage = $manager->decodePath($sourcePath);
        $smallImage->coverDown(450, 300);
        $smallImage->save($smallDir . '/' . $fileName);

        $largeImage = $manager->decodePath($sourcePath);
        $largeImage->scaleDown(1200);
        $largeImage->save($largeDir . '/' . $fileName);

        return $fileName;
    }
}
