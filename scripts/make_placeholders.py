from PIL import Image, ImageDraw, ImageFont
import os

OUT_DIR = "public/image"
os.makedirs(OUT_DIR, exist_ok=True)

def make_placeholder(filename, w, h, title, subtitle="Poof Alley"):
    img = Image.new("RGB", (w, h), (245, 245, 245))  # soft light gray
    d = ImageDraw.Draw(img)

    # subtle border
    d.rectangle([0, 0, w-1, h-1], outline=(220, 220, 220), width=2)

    # simple “product” shapes (soft charcoal)
    # big circle / pouf silhouette
    cx, cy = int(w * 0.62), int(h * 0.55)
    r = int(min(w, h) * 0.22)
    d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=(80, 80, 80), width=4)
    d.ellipse([cx-r+18, cy-r+18, cx+r-18, cy+r-18], outline=(120, 120, 120), width=2)

    # left “label” block
    d.rounded_rectangle([int(w*0.07), int(h*0.25), int(w*0.45), int(h*0.70)], radius=22, outline=(200,200,200), width=2, fill=(255,255,255))

    # fonts (best-effort)
    try:
        font_title = ImageFont.truetype("Arial.ttf", size=int(h*0.065))
        font_sub = ImageFont.truetype("Arial.ttf", size=int(h*0.030))
        font_small = ImageFont.truetype("Arial.ttf", size=int(h*0.026))
    except:
        font_title = ImageFont.load_default()
        font_sub = ImageFont.load_default()
        font_small = ImageFont.load_default()

    # text
    d.text((int(w*0.10), int(h*0.30)), title, fill=(30,30,30), font=font_title)
    d.text((int(w*0.10), int(h*0.40)), subtitle, fill=(70,70,70), font=font_sub)
    d.text((int(w*0.10), int(h*0.50)),
           "Placeholder image\nReplace with Bayti photos",
           fill=(110,110,110), font=font_small)

    img.save(os.path.join(OUT_DIR, filename), quality=92)

# Hero + About wide images
make_placeholder("pouf-hero.jpg", 1400, 900, "Premium Pouf Hero")
make_placeholder("about-hero.jpg", 1400, 900, "About / Story Hero")

# Square portfolio placeholders
make_placeholder("pouf-1.jpg", 1200, 1200, 'Square Pouf 24"')
make_placeholder("pouf-2.jpg", 1200, 1200, 'Round Pouf 24"')
make_placeholder("pouf-3.jpg", 1200, 1200, "Custom Colorway")

print("✅ Placeholder images generated in public/image/")