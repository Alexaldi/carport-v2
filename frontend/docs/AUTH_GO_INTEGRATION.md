# Integrasi Auth Frontend dengan Backend Go

Auth Carport masih memakai `mockAuthService`. UI hanya mengenal `authApi`, sehingga integrasi Go nanti dilakukan dengan mengganti isi tiga fungsi di `src/api/authApi.js`, bukan mengubah AuthProvider atau halaman.

## Kontrak endpoint yang dibutuhkan

### `POST /api/auth/login`

Request JSON:

```json
{
  "email": "admin@carport.id",
  "password": "password dari form"
}
```

Response sukses minimal:

```json
{
  "user": {
    "name": "Admin Carport",
    "email": "admin@carport.id"
  }
}
```

Password tidak boleh dikirim kembali atau disimpan oleh frontend.

### `GET /api/auth/me`

Mengembalikan user yang sedang memiliki sesi valid. Jika tidak ada sesi, backend mengembalikan status `401`. Endpoint ini dipanggil oleh `restoreSession` saat aplikasi dibuka.

### `POST /api/auth/logout`

Mengakhiri sesi pada backend dan menghapus cookie sesi bila digunakan. Response sukses dapat memakai status `204 No Content`.

## Konfigurasi HTTP

`httpClient` membaca base URL dari `VITE_API_BASE_URL`, memakai timeout 10 detik, dan mengaktifkan `withCredentials`. Dengan contoh `.env`, adapter nanti memanggil path `/auth/login`, `/auth/me`, dan `/auth/logout` karena `/api` sudah berada pada base URL.

## Rencana token bila diperlukan nanti

Jika backend Go nanti memakai access token dan refresh token, pola yang disarankan adalah:

- Access token disimpan di memory React, bukan `localStorage`.
- Refresh token dikirim backend melalui cookie `HttpOnly`, sehingga JavaScript tidak dapat membacanya.
- `restoreSession` memanggil endpoint refresh atau `/auth/me`.
- Browser mengirim cookie melalui `withCredentials: true`.

Detail refresh flow, rotasi token, retry request, dan interceptor belum diimplementasikan. Dokumen ini tidak menyatakan bahwa endpoint Go tersebut sudah tersedia.
