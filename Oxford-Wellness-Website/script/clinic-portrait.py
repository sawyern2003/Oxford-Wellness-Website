"""Combine the clinic's unretouched desk portrait with its painted Oxford facade.

Run after watercolour-assets.py with the same Python environment.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "client/public/images/home"
photo = Image.open(ROOT / "client/src/assets/dr-inga-taganova-desk.jpg").convert("RGB")
facade = Image.open(OUT / "belsyre-exterior-1024.webp").convert("RGB")
portrait = np.asarray(photo.crop((0, 66, 768, 820)), dtype=float)
h, w = portrait.shape[:2]
y, x = np.mgrid[:h, :w]

# Restrict the white backdrop selection to the studio wall above the desk.
# Connected components keep highlights in the face and jacket intact.
white = portrait.min(axis=2)
wall = (white > 242) & (y < 614 - 0.057 * x)
background = ndimage.binary_propagation(wall & (y < 12), mask=wall)
background |= wall & (x > 455) & (x < 510) & (y > 458) & (y < 546)
alpha = ndimage.gaussian_filter((~background).astype(float), .75)
alpha *= np.clip(1 - np.maximum(0, 118 - x) / 118, 0, 1) ** 1.5

# Fade the painted skyline into the original paper. Use an irregular wet edge
# instead of extending the straight edges of the scan into the headline.
sheet = Image.new("RGBA", (1050, h))
wash = np.asarray(facade.resize((1110, 740), Image.Resampling.LANCZOS), dtype=float)[:640, :1050]
yy, xx = np.mgrid[:640, :1050]
rng = np.random.default_rng(4727817)
noise = sum(ndimage.zoom(rng.normal(size=(n, n)), (640 / n, 1050 / n)) * a
            for n, a in [(14, 19), (50, 8), (160, 3)])
edge = np.clip((xx + noise - (yy - 430) ** 2 / 900) / 285, 0, 1)
edge *= np.clip((640 - yy + noise * .35) / 155, 0, 1)
matte = np.clip((255 - wash.min(axis=2)) / 45, 0, 1) * edge * .41
sheet.paste(Image.fromarray(np.dstack([wash, 255 * matte]).astype("uint8")))
sheet.alpha_composite(Image.fromarray(np.dstack([portrait, 255 * alpha]).astype("uint8")), (282, 0))

for width in [640, 1050]:
    sheet.resize((width, round(h * width / sheet.width)), Image.Resampling.LANCZOS).save(
        OUT / f"clinic-portrait-{width}.webp", quality=87, method=6,
        xmp=b'<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description xmlns:dc="http://purl.org/dc/elements/1.1/" dc:source="Clinic originals: dr-inga-taganova-desk.jpg and belsyre-court-exterior.jpg"/></rdf:RDF></x:xmpmeta>',
    )
