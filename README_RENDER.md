# Pak Rahmat Menanam Sendok — Proyek Remotion (`inkbeat-shorts`)

Proyek ini dibangun langsung di atas template **inkbeat-shorts** (Remotion 4 + React Three Fiber + Three.js) dengan:
- **Format:** Vertikal 9:16 (`1080×1920`, 30 fps, durasi **63,86 detik** / 1.916 frame)
- **Audio narasi Indonesia** (`public/audio/narration.wav`) yang sudah dipangkas jedanya agar ritme pas untuk Shorts/Reels/TikTok
- **Perencana berbasis kata** (`plan/plan_src.py` → `src/plan.gen.ts` & `plan.json`): 8 setup adegan, 132 chunk *caption* putih otomatis, 12 kata aksen, dan 4 *painted world tag* (`RT 04`, `MUSIM HUJAN`, `RESAPAN`, `KEBUN MAKAN`)
- **4 karakter satu keluarga** (`src/pakrahmat/cast.ts`): Pak Rahmat (memegang sendok), Anak, Bu Sari, dan Pak Budi (membawa sekop & garpu)
- **Set kampung 3D** (`src/pakrahmat/KampungSet.tsx`): 12 sendok tertanam di tanah gembur, hujan deterministik bebas kedip, genangan `LiquidPool` di halaman tetangga vs halaman resapan Pak Rahmat, serta kebun garpu di akhir cerita

## Cara Menjalankan & Merender

1. **Instal dependensi (sekali saja):**
   ```bash
   npm install
   ```

2. **Pratinjau interaktif di Remotion Studio:**
   ```bash
   npm run studio
   ```
   Pilih komposisi **`PakRahmatShort`** di sidebar kiri.

3. **Cek cepat *still frame* QA (opsional tapi disarankan):**
   ```bash
   npx remotion still src/index.ts PakRahmatCast out/cast.jpg --gl=angle --timeout=240000
   npx remotion still src/index.ts PakRahmatShort out/s01_day.jpg --frame=45 --scale=0.5 --gl=angle --timeout=240000
   npx remotion still src/index.ts PakRahmatShort out/s05_rain.jpg --frame=930 --scale=0.5 --gl=angle --timeout=240000
   npx remotion still src/index.ts PakRahmatShort out/s07_punchline.jpg --frame=1710 --scale=0.5 --gl=angle --timeout=240000
   ```

4. **Render video MP4 final (siap unggah):**
   ```bash
   npx remotion render src/index.ts PakRahmatShort out/pak-rahmat-menanam-sendok.mp4 --gl=angle --concurrency=4 --timeout=240000
   ```

5. **Render dengan *motion blur* sinematik (opsional, sesuai `render-and-qa.md`):**
   ```bash
   npx remotion render src/index.ts PakRahmatShortSub out/sub.mp4 --gl=angle --concurrency=4 --timeout=240000
   ffmpeg -y -i out/sub.mp4 -i public/audio/narration.wav -vf "tmix=frames=3:weights='1 1 1',fps=30" -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest out/pak-rahmat-menanam-sendok-blur.mp4
   ```

## Jika Ingin Mengubah Naskah atau Waktu
Edit `vo/timings.json` atau `plan/plan_src.py`, lalu jalankan ulang:
```bash
python3 plan/plan_src.py vo/timings.json src/plan.gen.ts
```
