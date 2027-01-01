# Vœux 2027, BNI Cagnes Baie des Anges
Vidéo 1080×1920, 23 s. Pour remplacer un logo : écraser `v/faces/<id>.png` (768×480), puis relancer le rendu.
Dans `v/` : `npm i`, `mkdir fr`, `bash ../s/build.sh`, `node ../s/shot.js t 21` (aperçu et snd.json), `python3 ../s/audio.py`, `node ../s/shot.js f 0 689`, puis
`ffmpeg -framerate 30 -i fr/%04d.jpg -i a.wav -af loudnorm=I=-14:TP=-1.5 -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -shortest out.mp4`

Version LinkedIn 4:5 (1080×1350) : `mkdir fr45`, puis `FMT=4x5 node ../s/shot.js f 0 689` ; même commande ffmpeg avec `fr45/`.
