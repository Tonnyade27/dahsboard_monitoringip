import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../lib/prisma'; 

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const devices = await prisma.deviceData.findMany({
        orderBy: {
          timestamp: 'desc', 
        },
      });
      res.status(200).json(devices);
    } catch (error) {
      console.error('Gagal mengambil data device:', error);
      res.status(500).json({ message: 'Terjadi kesalahan server saat mengambil data device.' });
    }
  } else {
   
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ message: `Metode ${req.method} tidak diizinkan.` });
  }
}