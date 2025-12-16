import { Button } from '@/components/ui/button';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import listTugas from '@/routes/listTugas';
import { type BreadcrumbItem } from '@/types';
import { itemListTugas } from '@/types/custom/tugas';
import { Head, Link, router } from '@inertiajs/react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import KonfirmasiModal from '@/components/tambahan/confirm-delete';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'List Tugas',
        href: listTugas.index().url,
    },
];

type PageProps = {
    list_tugas: itemListTugas[];
};

export default function Index( {list_tugas} : PageProps ) {
    // const handelDelete = (id: number) => { 
    //     if (confirm("Are you sure you want to delete this item?")) {
    //         listTugas.destroy(id);
    //     }
    // }
    const [openModal, setOpenModal] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const handelDelete = (id: number) => {
    setSelectedId(id)
    setOpenModal(true)
  }

  const confirmDelete = () => {
    if (selectedId) {
      // Inertia delete request
      router.delete(listTugas.destroy(selectedId));
    }
    setOpenModal(false)
  }


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="List Tugas" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20 pointer-events-none z-0" />
                    <div className='py-4.5 px-6 '>
                        <div className="flex justify-between mb-3">
                            <h1 className='text-2xl font-bold'>Daftar Tugas</h1>
                            <Link href={listTugas.create()} >
                                <Button className='text-lg cursor-pointer hover:bg-gray-900'>+ Tambah Tugas</Button>
                            </Link>
                        </div>
                        <div className=' overflow-auto'>
                            <div className='table-wrapper'>
                                <table className='table'>
                                    <thead className='capitalize border-b-1'>
                                        <tr>
                                            <th>no</th>
                                            <th>judul</th>
                                            <th>id</th>
                                            <th>deskripsi</th>
                                            <th>petugas</th>
                                            <th>aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className='text-center'>
                                        {list_tugas.map(({id, judul, deskripsi, user_id}, index) => (
                                        <tr key={id}>
                                            <td>{index + 1}</td>
                                            <td>{judul}</td>
                                            <td>{id}</td>
                                            <td>{deskripsi}</td>
                                            <td>{user_id}</td>
                                            <td>
                                                <div className='flex gap-3 items-center justify-center'>
                                                    <Link href={listTugas.show(id)} className='p-1 rounded-lg bg-blue-500 text-white cursor-pointer'>
                                                        <Eye />
                                                    </Link>
                                                    <Link href={listTugas.edit(id)} className='p-1 rounded-lg bg-gray-500 text-gray-800 cursor-pointer'>
                                                        <Pencil />
                                                    </Link>
                                                    <span 
                                                      onClick={() => handelDelete(id)} 
                                                      className='p-1 rounded-lg bg-red-500 text-white cursor-pointer'
                                                    >
                                                        <Trash2 />
                                                    </span>                                                
                                                </div>
                                            </td>                                        
                                        </tr>
                                        ))}
                                    </tbody>   
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <KonfirmasiModal 
                open={openModal} 
                onClose={() => setOpenModal(false)} 
                onConfirm={confirmDelete} 
            />

        </AppLayout>
    );
}
