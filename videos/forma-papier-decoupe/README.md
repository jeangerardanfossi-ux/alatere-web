# Alatere forMa : New York en papier découpé (vertical 9:16)

`alatere-forma-papier-decoupe-2027.mp4` : 45 s, 1080 x 1920, 30 i/s, son original.

- `scene.js` : toute l'animation (`renderAt(t)`), titres des journaux dans `NEWS`, horaires dans `ST` et `TN`.
- `art/` : pièces illustrées détourées (générées par IA, logo posé ensuite) et feuille de papier froissé.
- `audio.py` : bande-son synthétisée (`python3 audio.py son.wav`, numpy requis). Ses horaires suivent ceux de `scene.js`.
- `render.mjs` : `node render.mjs <dossier contenant node_modules/@fontsource/poppins> <sortie> [--part i/n]`, puis assemblage avec ffmpeg.
