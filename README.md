# NARIKU AI – Quest 3 (prototype)

Ini adalah prototipe awal: avatar manusia 3D bergaya futuristik, tombol Mixed Reality, pengenalan ucapan browser (jika didukung), dan text-to-speech bahasa Indonesia.

## Jalankan di Windows
1. Ekstrak ZIP ini.
2. Buka folder `nariku-ai-quest3`.
3. Klik kanan area kosong folder → **Open in Terminal**.
4. Jalankan:
   ```powershell
   npm install
   npm run dev -- --host 0.0.0.0
   ```
5. Untuk tes di PC, buka alamat lokal yang Vite tampilkan.

## Tes di Meta Quest 3
WebXR/AR biasanya memerlukan HTTPS dan browser yang mendukung WebXR. Untuk uji Quest, deploy folder ini ke hosting HTTPS (misalnya server HTTPS milik sendiri) lalu buka URL-nya di Meta Quest Browser. Pastikan izin mikrofon diberikan.

## Batasan prototipe ini
- Respons suara masih demo lokal berbasis beberapa kata kunci, **belum terhubung ke ChatGPT/OpenAI**.
- Avatar dibuat dari bentuk 3D sederhana; belum berupa model manusia realistis VRM/GLB.
- Untuk pengalaman stabil di Quest, gunakan HTTPS dan uji dukungan `immersive-ar` pada versi browser/headset.
- Jangan masukkan API key rahasia ke kode frontend. Integrasi AI sungguhan perlu backend yang aman.

## Berikutnya
Ganti model demo dengan model VRM/GLB berlisensi yang sesuai, tambahkan animasi/viseme, lalu hubungkan percakapan ke backend OpenAI dengan kredensial yang disimpan di server.
