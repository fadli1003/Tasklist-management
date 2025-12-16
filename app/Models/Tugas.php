<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tugas extends Model
{
    protected $table = 'tugas';
    protected $fillable = ['judul', 'deskripsi', 'is_selesai', 'deadline', 'list_id'];
    public function list()
    {
        $this->belongsTo(ListTugas::class, 'list_tugas_id');
    }
}
