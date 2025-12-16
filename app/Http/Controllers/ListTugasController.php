<?php

namespace App\Http\Controllers;

use App\Models\ListTugas;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ListTugasController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $list = ListTugas::all();
        return Inertia::render('listTugas/Index', [
            'list_tugas' => $list,
            'flash' => [
                'sukses' => session('success'),
                'error' => session('errors'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('listTugas/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'user_id' => 'required|exists:users,id',
        ]);

        ListTugas::create($validated);

        return redirect()->route('listTugas.index')->with('success', 'List tugas berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        ListTugas::findOrFail($id);
        return Inertia::render('listTugas/Show', [
            'list_tugas' => ListTugas::findOrFail($id),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        ListTugas::findOrFail($id);
        return Inertia::render('listTugas/Edit', [
            'list_tugas' => ListTugas::findOrFail($id),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'user_id' => 'required|exists:users,id',
        ]);

        $list = ListTugas::findOrFail($id);
        $list->update($validated);

        return redirect()->route('listTugas.index')->with('success', 'List tugas berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        ListTugas::destroy($id);
        return redirect()->route('listTugas.index')->with('success', 'List tugas berhasil dihapus.');
    }
}
