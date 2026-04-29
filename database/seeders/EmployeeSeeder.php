<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employees = [
            ['name' => 'Budi Santoso', 'age' => 28, 'work_duration' => '3 Tahun', 'qr_token' => 'EMP001'],
            ['name' => 'Siti Aminah', 'age' => 32, 'work_duration' => '5 Tahun', 'qr_token' => 'EMP002'],
            ['name' => 'Agus Wijaya', 'age' => 40, 'work_duration' => '10 Tahun', 'qr_token' => 'EMP003'],
            ['name' => 'Dewi Lestari', 'age' => 25, 'work_duration' => '1 Tahun', 'qr_token' => 'EMP004'],
            ['name' => 'Eko Prasetyo', 'age' => 35, 'work_duration' => '7 Tahun', 'qr_token' => 'EMP005'],
            ['name' => 'Fitriani', 'age' => 22, 'work_duration' => '6 Bulan', 'qr_token' => 'EMP006'],
            ['name' => 'Guntur Pratama', 'age' => 45, 'work_duration' => '15 Tahun', 'qr_token' => 'EMP007'],
            ['name' => 'Hani Saputri', 'age' => 29, 'work_duration' => '4 Tahun', 'qr_token' => 'EMP008'],
            ['name' => 'Iwan Fals', 'age' => 38, 'work_duration' => '8 Tahun', 'qr_token' => 'EMP009'],
            ['name' => 'Joko Widodo', 'age' => 50, 'work_duration' => '20 Tahun', 'qr_token' => 'EMP010'],
            ['name' => 'Kartini', 'age' => 27, 'work_duration' => '2 Tahun', 'qr_token' => 'EMP011'],
            ['name' => 'Lutfi Hakim', 'age' => 31, 'work_duration' => '5 Tahun', 'qr_token' => 'EMP012'],
            ['name' => 'Maya Sari', 'age' => 24, 'work_duration' => '1 Tahun', 'qr_token' => 'EMP013'],
            ['name' => 'Nugroho', 'age' => 33, 'work_duration' => '6 Tahun', 'qr_token' => 'EMP014'],
            ['name' => 'Olivia', 'age' => 26, 'work_duration' => '3 Tahun', 'qr_token' => 'EMP015'],
        ];

        foreach ($employees as $employee) {
            \App\Models\Employee::create($employee);
        }
    }
}
