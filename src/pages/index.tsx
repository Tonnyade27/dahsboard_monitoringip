import { useState, useEffect } from 'react';
import Head from 'next/head';

interface DeviceData {
  id: string; // Pastikan ID ada dan tipenya string sesuai Prisma
  unit: string;
  user: string;
  hostname: string;
  ip: string;
  timestamp: string;
}

export default function Home() {
  const [devices, setDevices] = useState<DeviceData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [newDevice, setNewDevice] = useState({
    unit: '',
    user: '',
    hostname: '',
    ip: '',
  });

  const fetchDevices = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/getdevicedata');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: DeviceData[] = await response.json();
      setDevices(data);
    } catch (err) {
      console.error('Error fetching devices:', err);
      setError('Gagal mengambil data device.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/devicedata', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newDevice),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      setNewDevice({ unit: '', user: '', hostname: '', ip: '' }); // Reset form
      alert('Device berhasil ditambahkan! Silakan klik "Refresh Data Device" untuk melihat perubahan.');
    } catch (err: any) {
      console.error('Error adding device:', err);
      alert(`Gagal menambahkan device: ${err.message}`);
    }
  };

  // --- Fungsi untuk Delete Device ---
  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus device ini?')) {
      return; // Batalkan jika pengguna tidak yakin
    }

    setLoading(true); // Set loading saat delete juga
    setError(null);
    try {
      const response = await fetch(`/api/devicedata/${id}`, { // Panggil endpoint DELETE dengan ID
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      alert('Device berhasil dihapus!');
      fetchDevices(); // Muat ulang data setelah penghapusan berhasil
    } catch (err: any) {
      console.error('Error deleting device:', err);
      setError(`Gagal menghapus device: ${err.message}`);
      alert(`Gagal menghapus device: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  // --- Akhir Fungsi Delete Device ---

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Head>
        <title>IP Device Monitoring</title>
        <meta name="description" content="Aplikasi monitoring IP device sederhana" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <h1>Monitoring IP Device</h1>

        {/* Formulir Tambah Device (Tidak Berubah) */}
        <h2>Tambah Device Baru</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '300px', marginBottom: '30px' }}>
          <input
            type="text"
            placeholder="Unit (e.g., raspberry)"
            value={newDevice.unit}
            onChange={(e) => setNewDevice({ ...newDevice, unit: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="User (e.g., server1)"
            value={newDevice.user}
            onChange={(e) => setNewDevice({ ...newDevice, user: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Hostname (e.g., server)"
            value={newDevice.hostname}
            onChange={(e) => setNewDevice({ ...newDevice, hostname: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="IP (e.g., 192.168.1.1)"
            value={newDevice.ip}
            onChange={(e) => setNewDevice({ ...newDevice, ip: e.target.value })}
            pattern="^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$"
            title="Masukkan format IP yang valid (contoh: 192.168.1.1)"
            required
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer' }}>
            Tambah Device
          </button>
        </form>

        {/* Tombol Refresh Data Device (Tidak Berubah) */}
        <div style={{ marginBottom: '20px' }}>
          <button
            onClick={fetchDevices}
            disabled={loading}
            style={{
              padding: '10px 15px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Memuat...' : 'Refresh Data Device'}
          </button>
        </div>

        {/* Daftar Device - Perubahan di sini untuk Kolom Action */}
        <h2>Daftar Device</h2>
        {loading && <p>Memuat data device...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && devices.length === 0 && !error && <p>Belum ada data device. Klik "Refresh Data Device" untuk memuat.</p>}
        {!loading && devices.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Unit</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>User</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Hostname</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>IP</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Waktu Terakhir Diterima</th>
                <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Aksi</th> {/* Kolom baru */}
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id}>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{device.unit}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{device.user}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{device.hostname}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{device.ip}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    {new Date(device.timestamp).toLocaleString()}
                  </td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    <button
                      onClick={() => handleDelete(device.id)} // Panggil handleDelete dengan ID device
                      style={{
                        padding: '5px 10px',
                        backgroundColor: '#dc3545', // Warna merah
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '0.9em',
                      }}
                    >
                      Delete
                    </button>
                  </td> {/* Tombol delete baru */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>

      <footer style={{ marginTop: '50px', textAlign: 'center', color: '#555' }}>
        <p>Powered by Next.js & Neon DB</p>
      </footer>
    </div>
  );
}