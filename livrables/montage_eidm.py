"""Montage 60 s 'Le marketing sensoriel' — charte EIDM (maquette)."""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, "build"); os.makedirs(OUT, exist_ok=True)
W, H, FPS = 1920, 1080, 30
VIOLET, IVOIRE, NOIR, LILAS = "#8F00F0", "#F5F4F2", "#0E0E0E", "#F3DEFF"
F = lambda w, s: ImageFont.truetype(os.path.join(D, "fonts", {"light": "HG_50.ttf", "med": "HG_100.ttf", "bold": "HG_200.ttf"}[w]), s)
LOGO = Image.open(os.path.join(D, "logo.png")).convert("RGBA")
SRC = {k: os.path.join(D, "dl", v) for k, v in {"unbox": "ig_DWhX02TDZF-.mp4", "paris": "ig_DWtKw1ajc-8.mp4", "harley": "ig_DW6kCxtjqec.mp4",
    "grolet": "ig_DfM8E1Hg7um.mp4", "bentley": "ig_DZ7MvHdgLE-.mp4", "creme": "ig_Df0b3Z5ReeE.mp4", "cheveux": "ig_DghreMgtx1t.mp4",
    "lavande": "ig_DeCZq1bMjoo.mp4", "dior": "ig_DZaDv4Oi0K8.mp4", "coca": "ig_DeObtQxB3sf.mp4", "nutella": "ig_DgDB6dps3AT.mp4",
    "gclass": "ig_DZG5S9HB46e.mp4", "portes": "ig_DU-2OGIjYpe.mp4", "lavande2": "ig_DaZrURuMEIJ.mp4",
    "ritz_table": "ig_DfIHmDaRW79.mp4", "ritz_salle": "ig_Dc0xMsqNG6R.mp4", "vanille": "ig_DQM574EAKvS.mp4",
    "appart1": "ig_Cxmy2yws7SZ.mp4", "appart2": "ig_DYup5RVChPv.mp4", "biere": "ig_DadOaP3sSkj.mp4"}.items()}
PRECROP = {"portes": "crop=iw:ih*0.86:0:ih*0.14,"}  # masque les noms de modèles incrustés

CLIP_H = 960; CLIP_W = CLIP_H * 9 // 16; CLIP_X = W - 160 - CLIP_W; CLIP_Y = (H - CLIP_H) // 2

def logo(img, width, xy, white=False):
    l = LOGO.resize((width, int(LOGO.height * width / LOGO.width)), Image.LANCZOS)
    if white:
        a = l.split()[3]; l = Image.new("RGBA", l.size, "white"); l.putalpha(a)
    img.alpha_composite(l, xy)

def wrap(draw, text, font, maxw):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur]

def panel(num, sens, phrase, path, placeholder=None):
    img = Image.new("RGBA", (W, H), IVOIRE); d = ImageDraw.Draw(img)
    x = 160
    d.text((x, 250), num, font=F("light", 150), fill=VIOLET)
    d.text((x, 430), sens.upper(), font=F("bold", 110), fill=NOIR)
    d.rectangle([x, 590, x + 90, 598], fill=VIOLET)
    y = 640
    for ln in wrap(d, phrase, F("light", 44), 900):
        d.text((x, y), ln, font=F("light", 44), fill=NOIR); y += 60
    d.text((x, H - 120), "LE MARKETING SENSORIEL", font=F("med", 24), fill=NOIR)
    logo(img, 300, (x, 70))
    # cadre de la vidéo
    d.rectangle([CLIP_X - 14, CLIP_Y - 14, CLIP_X + CLIP_W + 14, CLIP_Y + CLIP_H + 14], fill=VIOLET)
    if placeholder:
        d.rectangle([CLIP_X, CLIP_Y, CLIP_X + CLIP_W, CLIP_Y + CLIP_H], fill=LILAS)
        yy = CLIP_Y + 380
        for ln in ["EXTRAIT À VENIR"] + wrap(d, placeholder, F("light", 34), CLIP_W - 80):
            f = F("bold", 36) if ln == "EXTRAIT À VENIR" else F("light", 34)
            d.text((CLIP_X + CLIP_W / 2, yy), ln, font=f, fill=VIOLET, anchor="mm"); yy += 56
    img.convert("RGB").save(path)

def card_intro(path):
    img = Image.new("RGBA", (W, H), VIOLET); d = ImageDraw.Draw(img)
    lw = 900; lh = int(LOGO.height * lw / LOGO.width); lx = (W - lw) // 2; ly = 170
    d.rounded_rectangle([lx - 60, ly - 50, lx + lw + 60, ly + lh + 50], radius=18, fill="white")
    logo(img, lw, (lx, ly))
    d.text((W / 2, 590), "LE MARKETING SENSORIEL", font=F("bold", 120), fill="white", anchor="mm")
    d.text((W / 2, 730), "Séduire le client par les cinq sens", font=F("light", 56), fill=LILAS, anchor="mm")
    img.convert("RGB").save(path)

def card_sens(num, sens, path):
    img = Image.new("RGBA", (W, H), VIOLET); d = ImageDraw.Draw(img)
    d.text((W / 2, 420), num, font=F("light", 160), fill=LILAS, anchor="mm")
    d.text((W / 2, 610), sens.upper(), font=F("bold", 170), fill="white", anchor="mm")
    img.convert("RGB").save(path)

def card_outro(path):
    img = Image.new("RGBA", (W, H), IVOIRE); d = ImageDraw.Draw(img)
    d.text((W / 2, 330), "Vue · Toucher · Ouïe · Odorat · Goût", font=F("med", 48), fill=VIOLET, anchor="mm")
    d.text((W / 2, 470), "Créer une émotion,", font=F("bold", 110), fill=NOIR, anchor="mm")
    d.text((W / 2, 600), "ancrer un souvenir.", font=F("bold", 110), fill=NOIR, anchor="mm")
    d.rectangle([W / 2 - 45, 700, W / 2 + 45, 708], fill=VIOLET)
    logo(img, 520, ((W - 520) // 2, 800))
    img.convert("RGB").save(path)

def run(args):
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + args, check=True)

ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS),
       "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2"]

def still(png, dur, out, fade=True):
    vf = f"fade=t=in:st=0:d=0.4,fade=t=out:st={dur-0.4}:d=0.4" if fade else "null"
    run(["-loop", "1", "-t", str(dur), "-i", png, "-f", "lavfi", "-t", str(dur), "-i", "anullsrc=r=48000:cl=stereo",
         "-vf", vf, "-shortest"] + ENC + [out])

def clips_on_panel(png, cuts, out, vol=0.6):
    """cuts: list of (source, start, end) -> joined, placed in the frame of the panel."""
    n = len(cuts); fc = []; inputs = ["-loop", "1", "-i", png]
    for i, cut in enumerate(cuts):
        s, a, b = cut[:3]; v = cut[3] if len(cut) > 3 else vol
        inputs += ["-ss", str(a), "-t", str(b - a), "-i", SRC[s]]
        dur = b - a
        fc.append(f"[{i+1}:v]{PRECROP.get(s, '')}scale={CLIP_W}:{CLIP_H}:force_original_aspect_ratio=increase,crop={CLIP_W}:{CLIP_H},setsar=1,fps={FPS},"
                  f"fade=t=in:st=0:d=0.12,fade=t=out:st={dur-0.12}:d=0.12[v{i}]")
        fc.append(f"[{i+1}:a]aresample=48000,volume={v},afade=t=in:st=0:d=0.08,afade=t=out:st={dur-0.08}:d=0.08[a{i}]")
    total = sum(c[2] - c[1] for c in cuts)
    fc.append("".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[cv][ca]")
    fc.append(f"[0:v]trim=duration={total},setsar=1,fps={FPS}[bg]")
    fc.append(f"[bg][cv]overlay={CLIP_X}:{CLIP_Y}:shortest=1,fade=t=in:st=0:d=0.3,fade=t=out:st={total-0.3}:d=0.3[outv]")
    run(inputs + ["-filter_complex", ";".join(fc), "-map", "[outv]", "-map", "[ca]", "-t", str(total)] + ENC + [out])

SENS = [
    ("01", "La vue", "Lumière, volumes, mise en scène : du lieu à la vitrine, le premier contact avec la marque se joue en un regard.",
     [("paris", 0.0, 3.0), ("appart1", 9.0, 10.6), ("grolet", 0.0, 1.8), ("appart2", 41.5, 43.1), ("grolet", 4.4, 5.9),
      ("appart1", 17.6, 19.2), ("grolet", 12.2, 13.9)], 0.4),
    ("02", "Le toucher", "Texture d'une crème, papier de soie, cuir grainé : la matière fait naître le désir.",
     [("unbox", 13.4, 15.8), ("cheveux", 9.75, 11.2), ("creme", 3.3, 5.6), ("unbox", 22.6, 25.0)], 0.4),
    ("03", "L'ouïe", "Le pschitt d'une bouteille, le grondement d'un moteur, le clic d'une commande : la marque s'écoute.",
     [("coca", 0.0, 1.4), ("harley", 1.0, 3.0), ("bentley", 20.5, 22.3), ("gclass", 4.6, 6.6)], 1.0),
    ("04", "L'odorat", "« J'adore l'odeur du cuir » : le sens le plus lié à la mémoire, un parfum suffit à faire revivre une marque.",
     [("unbox", 20.5, 22.5, 1.0), ("vanille", 0.6, 2.0), ("lavande", 0.0, 2.0), ("dior", 3.0, 4.6), ("vanille", 7.6, 9.4)], 0.5),
    ("05", "Le goût", "Pétillant, mousseux, fondant : la gourmandise se savoure d'abord avec les yeux.",
     [("coca", 1.6, 4.0), ("biere", 2.0, 4.4), ("nutella", 4.2, 6.8), ("nutella", 8.2, 10.2)], 0.5),
    ("", "Tous les sens", "The Ritz London : une salle qui éblouit, l'argenterie, le champagne qui pétille, une sauce nappée en salle. L'expérience totale.",
     [("ritz_salle", 0.0, 2.0), ("ritz_table", 0.3, 2.0), ("ritz_salle", 2.2, 3.4), ("ritz_table", 18.2, 19.6), ("ritz_salle", 20.5, 22.8)], 0.7),
]

OUTRO = float(os.environ.get("OUTRO", "8"))

def main():
    parts = []
    p = f"{OUT}/intro.png"; card_intro(p); still(p, 3.5, f"{OUT}/00.mp4"); parts.append("00.mp4")
    for i, (num, sens, phrase, cuts, vol) in enumerate(SENS, 1):
        c = f"{OUT}/card{i}.png"; card_sens(num, sens, c); still(c, 1.5, f"{OUT}/{i}a.mp4"); parts.append(f"{i}a.mp4")
        pn = f"{OUT}/panel{i}.png"; panel(num, sens, phrase, pn)
        clips_on_panel(pn, cuts, f"{OUT}/{i}b.mp4", vol)
        parts.append(f"{i}b.mp4")
    p = f"{OUT}/outro.png"; card_outro(p); still(p, OUTRO, f"{OUT}/99.mp4"); parts.append("99.mp4")
    with open(f"{OUT}/list.txt", "w") as f: f.write("".join(f"file '{x}'\n" for x in parts))
    final = sys.argv[1] if len(sys.argv) > 1 else f"{OUT}/final.mp4"
    run(["-f", "concat", "-safe", "0", "-i", f"{OUT}/list.txt", "-c", "copy", "-movflags", "+faststart", final])
    print(final)

if __name__ == "__main__":
    main()
