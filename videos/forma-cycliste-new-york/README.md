# Vidéo Alatere forMa : le cycliste de papier à New York, Nouvel An 2027 (45 s, 1920×1080)

- `scene.js` : la scène 3D (three.js). `ZN`, `SK`, `KF` : quartiers, titres et horaires des journaux, trajectoire de caméra.
- `audio.py` : musique et bruitages synthétisés (numpy), sans échantillon externe ; « Auld Lang Syne » est dans le domaine public.
- `render.mjs` : génère les images avec Playwright.

```bash
npm i --prefix /tmp/three three@0.188 @fontsource/poppins
node render.mjs /tmp/three /tmp/images
python3 audio.py /tmp/son.wav
ffmpeg -framerate 30 -i /tmp/images/f%04d.jpg -i /tmp/son.wav -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -t 45 -movflags +faststart alatere-forma-nouvel-an-2027.mp4
```
