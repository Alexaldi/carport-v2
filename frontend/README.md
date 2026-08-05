# Carport V2 Frontend

Blueprint frontend React JavaScript untuk booking servis dan antrean bengkel. Prototype memakai mock service berbasis `localStorage`; belum terhubung ke backend Go.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Verifikasi

```bash
npm test
npm run lint
npm run build
```

## Akun admin demo

- Email: `admin@carport.id`
- Password: `carport123`

Data tracking contoh tersedia pada halaman Cek Status. Gunakan tombol **Reset Data Demo** di halaman Pengaturan Admin untuk mengembalikan keadaan awal.

## API asli

Salin `.env.example` menjadi `.env`, lalu sesuaikan `VITE_API_BASE_URL`. Saat REST API Go siap, ganti delegasi mock di `src/api/bookingApi.js` dan `src/api/adminApi.js` dengan pemanggilan `httpClient`.
