<?php

namespace App\Http\Controllers\Service;


use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class FrontServiceController extends Controller
{

    public function index()
    {
        $services = Service::where('status', 1)
            ->orderBy('created_at', 'DESC')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $services
        ]);
    }

    public function lastestServices(Request $request)
    {
        $limit = $request->get('limit', 6);

        $services = Service::where('status', 1)
            ->orderBy('created_at', 'DESC')
            ->take($limit)
            ->get();

        return response()->json([
            'status' => true,
            'data' => $services
        ]);
    }

    public function service($id)
    {
        $service = Service::where('status', 1)->find($id);

        if (!$service) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found',
                'data' => null
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $service
        ]);
    }

}


