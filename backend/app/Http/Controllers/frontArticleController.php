<?php

namespace App\Http\Controllers;


use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
class frontArticleController extends Controller
{
    public function index()
    {
        $articles = Article::orderBy('created_at', 'DESC')->where('status', 1)->get();
        return response()->json([
            'status' => true,
            'data' => $articles

        ]);
    }
    public function lastestArticles(Request $request)
    {
        $articles = Article::orderBy('created_at', 'DESC')->where('status', 1)->limit($request->limit)->get();
        return response()->json([
            'status' => true,
            'data' => $articles

        ]);
    }
    public function article($id)
    {
        $article = Article::find($id);
        if ($article == null) {
            return response()->json([
                'status' => true,
                'message' => "Article not found"

            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $article
        ]);
    }
}
