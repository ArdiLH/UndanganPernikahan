# Undangan Pernikahan

Website undangan statis (HTML/CSS/JS), siap dipublish di GitHub Pages.

## Struktur
```
index.html      -> isi & struktur halaman
css/style.css   -> tampilan + animasi
js/script.js    -> musik, countdown, animasi, RSVP (edit CONFIG di bagian atas)
assets/         -> foto, qris, music.mp3
```

## Edit cepat
- Nama, tanggal, alamat, rekening: edit langsung di `index.html`
- Nomor WA, tanggal countdown, lokasi peta: blok `CONFIG` di bagian atas `js/script.js`
- Nama tamu otomatis: `https://username.github.io/repo/?to=Budi+Santoso`

## Foto & musik (taruh di folder `assets/`)
`cover.jpg`, `hero.jpg`, `groom.jpg`, `bride.jpg`, `gallery-1..4.jpg`, `qris.png`, `music.mp3`
Jika file belum ada, otomatis tampil placeholder. Jika `music.mp3` belum ada, musik instrumental lembut bawaan dimainkan.
Gunakan lagu bebas royalti (mis. Pixabay Music, Uppbeat) agar aman dipublish.

## Publish ke GitHub Pages
1. Buat repo baru, upload semua file ini
2. Settings → Pages → Source: `main` branch, folder `/ (root)`
3. Buka `https://username.github.io/nama-repo/`
