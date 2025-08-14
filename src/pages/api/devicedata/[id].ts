// src/pages/api/devicedata/[id].ts

import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../lib/prisma'; // Sesuaikan path jika berbeda

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query; // Mengambil ID dari URL (misal: /api/devicedata/some-id-123)

  if (typeof id !== 'string') {
    return res.status(400).json({ message: 'ID device tidak valid.' });
  }

  if (req.method === 'DELETE') {
    try {
      // Hapus data dari database menggunakan Prisma Client
      const deletedDevice = await prisma.deviceData.delete({
        where: {
          id: id,
        },
      });
      res.status(200).json({ message: 'Data device berhasil dihapus!', device: deletedDevice });
    } catch (error: any) {
      // Tangani error jika ID tidak ditemukan atau masalah lain
      if (error.code === 'P2025') { // Prisma error code for record not found
        return res.status(404).json({ message: 'Device tidak ditemukan.' });
      }
      console.error('Gagal menghapus data device:', error);
      res.status(500).json({ message: 'Terjadi kesalahan server saat menghapus data device.' });
    }
  } else {
    // Handle metode HTTP yang tidak diizinkan
    res.setHeader('Allow', ['DELETE']);
    res.status(405).json({ message: `Metode ${req.method} tidak diizinkan.` });
  }
}