# Cermin Musim — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NathaniaQuentin/cermin-musim-spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NathaniaQuentin/cermin-musim-spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Dua gambar yang nyaris sama, berdampingan — temukan semua bedanya sebelum
waktu habis. Empat scene yang digambar prosedural dengan canvas, tanpa satu
pun file gambar: **Kebun Dua Musim**, **Bengkel Jam Tengah Malam**,
**Stasiun Senja Raya**, dan **Dapur Roti Pagi**. Setiap scene menyembunyikan
8–9 perbedaan (warna, benda hilang, jarum jam berpindah, lampu padam…),
makin rapat dari scene ke scene.

## Cara main

- **Mouse:** klik perbedaan di gambar A atau B. Yang ketemu dilingkari
  hijau di kedua gambar, counter "Sisa perbedaan" berkurang.
- **Keyboard:** tombol panah menggerakkan bidikan, Enter menebak, Tab
  pindah gambar, H hint, P jeda, M suara, R ulangi scene.
- Klik salah memotong **5 detik** dan mereset combo. Temuan beruntun
  menaikkan combo (×1 sampai ×8) dan skor per temuan.
- **Hint** terbatas 3 per scene: lingkaran putus-putus menandai satu
  perbedaan, harganya 50 poin.
- Selesaikan scene untuk bonus waktu; selesaikan keempatnya untuk tamat.
- Semua suara dibuat dengan WebAudio — tidak ada file audio.

## Menjalankan

Game adalah file statis di `game/` tanpa network request: buka
`game/index.html` di Chrome desktop, atau sajikan foldernya:

```sh
python3 -m http.server -d game 8080
# lalu buka http://localhost:8080
```

Entrypoint make.fun adalah `main.ts` (Node 22, standard library saja):
menyalin `game/` dan `screenshots/` ke `/output` dan menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur

- `game/index.html` + `game/style.css` — HUD, dua panel, overlay
- `game/src/scenes.js` — empat scene prosedural dan daftar perbedaannya
- `game/src/main.js` — state, input, marker, timer, hint, skor
- `game/src/audio.js` — suara WebAudio
- `screenshots/` — render asli game (mode `?shot=` di `shots.json`)
- `vendor/makefun-game.ts` — library kit make.fun, tidak diubah

Lisensi MIT — lihat `LICENSE`.
