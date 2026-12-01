# Panduan Deploy Ponpes As-Sidiq Al-Hasanah ke Vercel

Proyek ini adalah situs HTML/CSS/JavaScript statis. Tidak perlu build framework atau backend. Deploy dapat dilakukan langsung dari folder proyek menggunakan Vercel CLI.

## 1. Persiapan

1. Buat akun di [Vercel](https://vercel.com/signup).
2. Pastikan Node.js dan npm sudah terpasang. Buka terminal di VS Code, lalu jalankan:

   ```powershell
   node --version
   npm --version
   ```

   Jika perintah tidak dikenali, instal Node.js versi LTS terlebih dahulu, lalu buka ulang terminal.

3. Pastikan folder proyek berisi file berikut:

   - `index.html`
   - `dukungan.html` dan `dukungan.css`
   - `peraturan.html` dan `peraturan.css`
   - `styles.css` dan `script.js`
   - folder `assets` beserta gambar dan PDF

## 2. Deploy percobaan

Di terminal PowerShell, pindah ke folder proyek:

```powershell
Set-Location 'E:\profil'
```

Jalankan Vercel CLI:

```powershell
npx vercel@latest
```

Jika diminta:

1. Izinkan Vercel membuka browser untuk login.
2. Pilih akun atau tim Vercel yang akan memiliki proyek.
3. Untuk proyek baru, pilih **Create a new project** atau jawab **No** saat ditanya apakah ingin menghubungkan proyek yang sudah ada.
4. Gunakan nama proyek yang mudah dikenali, misalnya `ponpes-as-sidiq-al-hasanah`.
5. Untuk lokasi kode, gunakan `./` atau tekan Enter jika nilai bawaan sudah menunjukkan folder proyek.
6. Jika pengaturan build diminta, pilih **Other** sebagai framework. Biarkan build command kosong; jika diminta direktori output, gunakan `.`.

Setelah proses selesai, CLI menampilkan URL deployment percobaan. Buka URL itu dan periksa halaman utama, menu **Dukungan Pembangunan**, halaman **Peraturan Santri**, gambar, PDF, dan tautan WhatsApp.

## 3. Deploy produksi

Setelah deployment percobaan terlihat benar, jalankan dari folder yang sama:

```powershell
npx vercel@latest --prod
```

Vercel akan menampilkan URL produksi yang stabil, biasanya berakhiran `vercel.app`. Simpan URL tersebut.

## 4. Domain sendiri (opsional)

Jika memiliki domain sendiri:

1. Buka proyek di Vercel Dashboard.
2. Pilih **Settings → Domains**.
3. Tambahkan domain dan ikuti instruksi DNS yang diberikan Vercel.
4. Tunggu sampai status domain menunjukkan konfigurasi berhasil dan HTTPS aktif.

Gunakan domain produksi yang stabil saat membagikan situs, bukan URL deployment percobaan.

## 5. Setelah situs online

Metadata gambar dan deskripsi di halaman masih menggunakan path relatif karena domain publik belum tersedia. Setelah mendapat URL produksi, gunakan URL gambar penuh dengan HTTPS pada metadata `og:image` dan `twitter:image` di `index.html`, `dukungan.html`, dan `peraturan.html`.

Contoh jika URL produksinya `https://ponpescontoh.vercel.app`:

```html
<meta property="og:image" content="https://ponpescontoh.vercel.app/assets/depan-pesantren.jpg" />
<meta name="twitter:image" content="https://ponpescontoh.vercel.app/assets/depan-pesantren.jpg" />
```

Sesuaikan gambar untuk masing-masing halaman. Setelah metadata diperbarui, deploy ulang ke produksi. Platform sosial bisa menyimpan preview lama dalam cache, jadi perubahan mungkin tidak langsung terlihat.

## Referensi

- [Dokumentasi Vercel CLI Deploy](https://vercel.com/docs/cli/deploy)
- [Dokumentasi pengaturan build Vercel](https://vercel.com/docs/builds/configure-a-build)
