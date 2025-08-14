import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../lib/prisma'; 

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { unit, user, hostname, ip } = req.body;

    if (!unit || !user || !hostname || !ip) {
      return res.status(400).json({ message: 'Semua field (unit, user, hostname, ip) wajib diisi.' });
    }

    try {
      const newDevice = await prisma.deviceData.create({
        data: {
          unit,
          user,
          hostname,
          ip,
        },
      });
      res.status(201).json({ message: 'Data device berhasil ditambahkan!', device: newDevice });
    } catch (error) {
      console.error('Gagal menyimpan data device:', error);
      res.status(500).json({ message: 'Terjadi kesalahan server saat menyimpan data device.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).json({ message: `Metode ${req.method} tidak diizinkan.` });
  }
}