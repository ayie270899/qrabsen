<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceController extends Controller
{
    public function index()
    {
        return Inertia::render('Attendance/Index', [
            'attendances' => Attendance::with('employee')
                ->where('check_in', 'like', now()->toDateString() . '%')
                ->latest()
                ->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'qr_token' => 'required|string',
        ]);

        $employee = Employee::where('qr_token', $request->qr_token)->first();

        if (!$employee) {
            return redirect()->back()->with('error', 'Karyawan tidak ditemukan!');
        }

        $today = now()->toDateString();
        $attendance = Attendance::where('employee_id', $employee->id)
            ->where('check_in', 'like', $today . '%')
            ->first();

        // Work Hours Configuration
        $tolerance_time = "07:30:00"; // Toleransi 30 menit
        $end_time = "15:00:00";
        $current_time = now('Asia/Jakarta')->format('H:i:s');

        // Case 1: First scan (Check-In)
        if (!$attendance) {
            // Tentukan status: terlambat jika scan setelah tolerance_time
            $status = ($current_time > $tolerance_time) ? 'late' : 'present';

            Attendance::create([
                'employee_id' => $employee->id,
                'check_in' => now(),
                'status' => $status,
            ]);

            $message = $status === 'late'
                ? 'Absen Masuk Berhasil untuk ' . $employee->name . ' (TERLAMBAT)'
                : 'Absen Masuk Berhasil untuk ' . $employee->name;

            return redirect()->back()->with('success', $message);
        }

        // Case 2: Already checked in, trying to Check-Out
        if ($attendance && !$attendance->check_out) {
            if ($current_time < $end_time) {
                return redirect()->back()->with('error', 'Belum waktunya pulang! Jam pulang adalah ' . $end_time);
            }

            $attendance->update([
                'check_out' => now(),
            ]);

            return redirect()->back()->with('success', 'Absen Pulang Berhasil untuk ' . $employee->name . '. Sampai jumpa!');
        }

        // Case 3: Already checked out
        return redirect()->back()->with('error', 'Karyawan ini sudah absen masuk dan pulang hari ini!');
    }

    public function destroyToday()
    {
        // Hanya hapus absensi HARI INI, bukan semua data
        Attendance::whereDate('check_in', now()->toDateString())->delete();

        return redirect()->back()->with('success', 'Data absensi hari ini telah dibersihkan!');
    }
}
