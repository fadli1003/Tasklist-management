function KonfirmasiDelete({ open, onClose, onConfirm }: {
  open: boolean,
  onClose: () => void,
  onConfirm: () => void
}) {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Konfirmasi Hapus</h2>
        <p className="mb-6">Apakah kamu yakin ingin menghapus data ini?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 cursor-pointer"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-red-600 text-white cursor-pointer"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  )
}

export default KonfirmasiDelete;
