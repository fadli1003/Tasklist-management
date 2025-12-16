<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ListTugas extends Model
{
    protected $table = 'list_tugas';
    protected $fillable = [
        'judul',
        'deskripsi',
        'user_id',
    ];
    public function tugas()
    {
        $this->hasMany(Tugas::class, 'list_tugas_id');
    }
    public function user()
    {
        $this->belongsTo(User::class, 'user_id');
    }

}
