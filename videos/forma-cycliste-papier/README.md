# Vidéo Alatere forMa : le cycliste de papier (45 s, 1920×1080)

- `scene.js` : la scène 3D (three.js). `ZN`, `SK`, `KF` : quartiers, compétences, trajectoire de caméra.
- `audio.py` : musique et bruitages synthétisés (numpy), sans échantillon externe.
- `render.mjs` : génère les images avec Playwright.

```bash
npm i --prefix /tmp/three three@0.188 @fontsource/poppins
node render.mjs /tmp/three /tmp/images
python3 audio.py /tmp/son.wav
ffmpeg -framerate 30 -i /tmp/images/f%04d.jpg -i /tmp/son.wav -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -t 45 -movflags +faststart alatere-forma-cycliste-papier.mp4
```
