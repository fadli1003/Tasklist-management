<?php

use App\Http\Controllers\TugasController;
use App\Http\Controllers\ListTugasController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::resource('tugas', TugasController::class);
    Route::resource('listTugas', ListTugasController::class);
    Route::resource('user', UserController::class);
});

require __DIR__.'/settings.php';
