<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\AttendanceController;
use Inertia\Inertia;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

use App\Models\Employee;
use App\Models\Attendance;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard', [
            'totalEmployees' => Employee::count(),
            'presentToday' => Attendance::whereDate('check_in', now()->toDateString())->distinct('employee_id')->count(),
        ]);
    })->name('dashboard');

    Route::resource('employees', EmployeeController::class);
    Route::get('attendance', [AttendanceController::class, 'index'])->name('attendance.index');
    Route::post('attendance', [AttendanceController::class, 'store'])->name('attendance.store');
    Route::delete('attendance/reset', [AttendanceController::class, 'destroyToday'])->name('attendance.reset');

    Route::get('scan', function () {
        return Inertia::render('Attendance/Scan');
    })->name('attendance.scan');
});

require __DIR__.'/settings.php';
