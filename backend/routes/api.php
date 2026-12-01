<?php

use App\Http\Controllers\admin\ArticleController;
use App\Http\Controllers\admin\MemberController;
use App\Http\Controllers\admin\TempController;
use App\Http\Controllers\admin\TestimonialController;
use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\frontArticleController;
use App\Http\Controllers\frontContactController;
use App\Http\Controllers\frontMemberController;
use App\Http\Controllers\frontProjectController;

use App\Http\Controllers\FrontTestimonialController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\Service\FrontServiceController;
use App\Http\Controllers\ServiceController;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// -----------------frontend controller-----------------

Route::post('authenticate', [AuthenticationController::class, 'authenticate']);

Route::post('get-service', [FrontServiceController::class, 'index']);
Route::get('get-lastes-service', [FrontServiceController::class, 'lastestServices']);
Route::get('get-service/{id}', [FrontServiceController::class, 'service']);

Route::get('get-projects', [frontProjectController::class, 'index']);
Route::get('get-latest-projects', [frontProjectController::class, 'lastestProjects']);
Route::get('get-project/{id}', [frontProjectController::class, 'project']);

Route::get('get-articles', [frontArticleController::class, 'index']);
Route::get('get-latest-articles', [frontArticleController::class, 'lastestArticles']);
Route::get('get-article/{id}', [frontArticleController::class, 'article']);

Route::get('get-testimonials', [FrontTestimonialController::class, 'index']);

Route::get('get-members', [frontMemberController::class, 'index']);

Route::get('contact-now', [frontContactController::class, 'index']);



// ----------------- backend controller-----------------
Route::group(['middleware' => ['auth:sanctum']], function () {
    Route::get('dashboard', [AuthenticationController::class, 'index']);
    Route::get('logout', [AuthenticationController::class, 'logout']);
    //service routes
    Route::post('services', [ServiceController::class, 'store']);
    Route::get('services', [ServiceController::class, 'index']);
    Route::put('services/{id}', [ServiceController::class, 'update']);
    Route::get('services/{id}', [ServiceController::class, 'show']);
    Route::delete('services/{id}', [ServiceController::class, 'destroy']);
    //composer require intervention/image
    Route::post('temp-images', [TempController::class, 'store']);
    // project route
    Route::post('projects', [ProjectController::class, 'store']);
    Route::get('projects', [ProjectController::class, 'index']);
    Route::put('projects/{id}', [ProjectController::class, 'update']);
    Route::get('projects/{id}', [ProjectController::class, 'show']);
    Route::delete('projects/{id}', [ProjectController::class, 'destroy']);
    // article route
    Route::post('articles', [ArticleController::class, 'store']);
    Route::get('articles', [ArticleController::class, 'index']);
    Route::put('articles/{id}', [ArticleController::class, 'update']);
    Route::get('articles/{id}', [ArticleController::class, 'show']);
    Route::delete('articles/{id}', [ArticleController::class, 'destroy']);
    // testimonial route
    Route::post('testimonials', [TestimonialController::class, 'store']);
    Route::get('testimonials', [TestimonialController::class, 'index']);
    Route::put('testimonials/{id}', [TestimonialController::class, 'update']);
    Route::get('testimonials/{id}', [TestimonialController::class, 'show']);
    Route::delete('testimonials/{id}', [TestimonialController::class, 'destroy']);
    // member route
    Route::post('members', [MemberController::class, 'store']);
    Route::get('members', [MemberController::class, 'index']);
    Route::put('members/{id}', [MemberController::class, 'update']);
    Route::get('members/{id}', [MemberController::class, 'show']);
    Route::delete('members/{id}', [MemberController::class, 'destroy']);

});





// php artisan tinker
// $user = User::create(['name' => 'Admin','email' => 'admin@gmail.com','password' => Hash::make('12345678') ]);
