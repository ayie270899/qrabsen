<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    protected $fillable = [
        'name',
        'age',
        'work_duration',
        'qr_token',
    ];

    public function attendances()
    {
        return $this->hasMany(Attendance::class);
    }
}
