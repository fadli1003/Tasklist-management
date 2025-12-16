<?php

namespace Database\Seeders;

use App\Models\ListTugas;
use App\Models\Tugas;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::insert([
            [   
                'email' => 'test1@example.com',
                'name' => 'Test User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ],
            [   
                'email' => 'test2@example.com',
                'name' => 'Test User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        ]);
        ListTugas::insert([
            [
                'judul' => 'Belajar laravel',
                'deskripsi' => 'mendalami framework laravel dan bahasa permograman yang terkait.',
                'user_id' => 1,
            ],
            [
                'judul' => 'Belajar React',
                'deskripsi' => 'mendalami framework react dan bahasa permograman yang terkait.',
                'user_id' => 1,
            ],
            [
                'judul' => 'Belajar Vue',
                'deskripsi' => 'mendalami framework vue dan bahasa permograman yang terkait.',
                'user_id' => 2,
            ],
        ]);

        Tugas::insert([
            [
                'judul' => 'Laravel staterkit',
                'deskripsi' => 'membuat aplikasi dengan backend laravel dan framework modern seperti livewire, vue, dan react.',
                'is_selesai' => true,
                'deadline' => now()->addWeek(),
                'list_tugas_id' => 1,
            ],
            [
                'judul' => 'Laravel SPA',
                'deskripsi' => 'membuat aplikasi dengan backend laravel dan framework modern seperti livewire, vue, dan react.',
                'is_selesai' => false,
                'deadline' => now()->addWeek(),
                'list_tugas_id' => 1,
            ],
            [
                'judul' => 'React dgn laravel',
                'deskripsi' => 'membuat aplikasi modern dan integrasi dengan backend seperti laravel, node, dan go.',
                'is_selesai' => false,
                'deadline' => now()->addWeek(),
                'list_tugas_id' => 2,
            ],
            [
                'judul' => 'React dengan node',
                'deskripsi' => 'membuat aplikasi modern dan integrasi dengan backend seperti laravel, node, dan go.',
                'is_selesai' => false,
                'deadline' => now()->addWeek(2),
                'list_tugas_id' => 2,
            ],
            [
                'judul' => 'Vue dengan node',
                'deskripsi' => 'membuat aplikasi modern dan integrasi dengan backend seperti laravel, node, dan go.',
                'is_selesai' => false,
                'deadline' => now()->addWeek(2),
                'list_tugas_id' => 3,
            ],
            [
                'judul' => 'Vue dengan laravel',
                'deskripsi' => 'membuat aplikasi modern dan integrasi dengan backend seperti laravel, node, dan go.',
                'is_selesai' => false,
                'deadline' => now()->addWeek(2),
                'list_tugas_id' => 2,
            ],
        ]);
    }
}
