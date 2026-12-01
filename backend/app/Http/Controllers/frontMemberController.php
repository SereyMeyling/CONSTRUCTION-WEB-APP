<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use
Illuminate\Routing\Controller;

class frontMemberController extends Controller
{
    public function index()
    {
        $members = Member::where('status', 1)->orderBy('created_at', 'DESC')->get();
        return response()->json([
            'status' => true,
            'data' => $members
        ]);
    }

}
