#!/usr/bin/env python3
"""A 4:3 journal hero made from the artwork file itself: deterministic, nothing generated.

Mark, 11 Dec 2026: the article hero is 4:3, and an article whose hero would otherwise be a bare
painting (The Scream cropped edge to edge) or a soft room scene gets "some kind of mockup like we
use for social media but that fits the 4:3 size". This is that mockup, built the way the social
posts are (marks-magazine platform/skills/branded-posts):

  --kind print     a print from the shop: the shop's own oak frame (scripts/assets/frame-template.png,
                   the frame on every product photo, re-proportioned to the artwork by splicing its
                   straight rails as scripts/emma-framed.py does) with a soft shadow, centred on the
                   site's image-bg paper (#F7F1EC). The social "framed print on paper" slide.
  --kind painting  a painting, a photograph or any other picture that is not a shop room scene: the
                   picture whole and unframed, centred on the same paper, as the journal's social
                   posts show old masters. Never enlarged past its own pixels.

The artwork is never cropped (contain-fitted), and the file comes out 2400 x 1800 so the hero stays
sharp at 1280 wide on a retina screen. Feed it the full-resolution file: a print file from the Print
files folder (a PDF first rasterised with `pdftoppm -f 1 -l 1 -scale-to 3200 -png in.pdf out`) or a
public domain painting's original. A print enlarged past its own pixels is reported as soft.

    python3 scripts/journal-hero-mockup.py <artwork> <out.jpg> [--kind print|painting] [--mount 0.06]

--mount adds a white paper border inside the frame (as a fraction of the opening; photographs use
about 0.06, illustrations none). Then add the file to the article with
`node bin/decisions.mjs articles images add <out.jpg> --by claude` (datamachine-reports) and set
the article's image to the media ref it prints.
"""
import argparse, io, os, sys
import numpy as np
from PIL import Image, ImageCms, ImageFilter

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 2400, 1800                       # 4:3, the hero's shape on every screen
GROUND = (0xF7, 0xF1, 0xEC)             # image-bg, the paper behind prints on the site and the posts
FILL = 0.74                             # the frame (or painting) is at most this share of the height
FILL_W = 0.66                           # and of the width, so a landscape piece keeps its margins

T = np.asarray(Image.open(os.path.join(HERE, 'assets', 'frame-template.png')).convert('RGB')).astype(np.float32)
OX0, OY0, OW, OH = 111, 113, 775, 1106  # the template's opening
FX0, FY0, FR, FB = 92, 92, 18, 20       # the frame's outer edge: left/top corner, right and bottom rail past the opening
K, FADE = 150, 120


def splice(a, axis, lo, hi, new_len):
    """Resize the straight band a[lo:hi] along its own length only (scripts/emma-framed.py)."""
    a = np.moveaxis(a, axis, 0)
    head, mid, tail = a[:lo], a[lo:hi], a[hi:]
    n = mid.shape[0]
    if new_len == n:
        out = mid
    else:
        f = int(min(FADE, 2 * n - new_len))
        if f < 40:
            raise SystemExit(f'the frame cannot stretch that far ({n} to {new_len} px)')
        p = (new_len + f) // 2
        q = new_len + f - p
        L, R = mid[:p], mid[n - q:]
        w = np.linspace(0, 1, f)[:, None, None]
        out = np.concatenate([L[:-f], L[-f:] * (1 - w) + R[:f] * w, R[f:]], 0)
    return np.moveaxis(np.concatenate([head, out, tail], 0), 0, axis)


def load_srgb(path):
    im = Image.open(path)
    icc = im.info.get('icc_profile')
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            return ImageCms.profileToProfile(im, src, ImageCms.createProfile('sRGB'), renderingIntent=1, outputMode='RGB')
        except Exception:
            pass
    return im.convert('RGB')


def framed(art, mount):
    """The shop's oak frame around the artwork (plus an optional white mount), cropped to the frame's edge."""
    ar = art.width / art.height
    short = 775
    ow, oh = (round(short * ar), short) if ar > 1 else (short, round(short / ar))
    a = splice(T, 0, OY0 + K, OY0 + OH - K, oh - 2 * K)
    a = splice(a, 1, OX0 + K, OX0 + OW - K, ow - 2 * K)
    a = a[FY0:OY0 + oh + FB, FX0:OX0 + ow + FR]
    fr = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    s = min(FILL * H / fr.height, FILL_W * W / fr.width)
    fr = fr.resize((round(fr.width * s), round(fr.height * s)), Image.LANCZOS)
    x0, y0 = round((OX0 - FX0) * s), round((OY0 - FY0) * s)
    pw, ph = round(ow * s), round(oh * s)
    mx, my = round(pw * mount), round(ph * mount)
    paper = Image.new('RGB', (pw, ph), (255, 255, 255))
    inner = art.resize((pw - 2 * mx, ph - 2 * my), Image.LANCZOS)
    paper.paste(inner, (mx, my))
    fr.paste(paper, (x0, y0))
    return fr, inner.width


def shadow(size, box):
    """A soft drop shadow under the frame, as on the posts' framed-print slide."""
    sh = Image.new('L', size, 0)
    x, y, w, h = box
    off = round(H * 0.012)
    sh.paste(255, (x, y + off, x + w, y + h + off))
    return sh.filter(ImageFilter.GaussianBlur(H * 0.014))


def main():
    p = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    p.add_argument('artwork')
    p.add_argument('out')
    p.add_argument('--kind', choices=['print', 'painting'], default='print')
    p.add_argument('--mount', type=float, default=0.0)
    args = p.parse_args()
    art = load_srgb(args.artwork)
    canvas = Image.new('RGB', (W, H), GROUND)
    if args.kind == 'print':
        piece, art_w = framed(art, args.mount)
        x, y = (W - piece.width) // 2, (H - piece.height) // 2
        dark = Image.new('RGB', (W, H), (60, 45, 35))
        canvas = Image.composite(dark, canvas, shadow((W, H), (x, y, piece.width, piece.height)).point(lambda v: v * 0.22))
        canvas.paste(piece, (x, y))
    else:
        # Never enlarged: a small picture sits a little smaller rather than going soft.
        s = min(FILL * H / art.height, FILL_W * W / art.width, 1.0)
        piece = art.resize((round(art.width * s), round(art.height * s)), Image.LANCZOS)
        art_w = piece.width
        canvas.paste(piece, ((W - piece.width) // 2, (H - piece.height) // 2))
    canvas.save(args.out, quality=92, subsampling=0, optimize=True)
    upscale = art_w / art.width
    note = f'; SOFT: the source is upscaled {upscale:.2f}x, find a larger file' if upscale > 1.05 else ''
    print(f'{args.out}: {W} x {H}, artwork {art.width} x {art.height} shown {art_w} px wide{note}')
    return 1 if note else 0


if __name__ == '__main__':
    sys.exit(main())
