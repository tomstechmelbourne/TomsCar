#!/usr/bin/env python3
"""Tom's Car 0.9.39 (#501): fetch NASA's CGI Moon Kit (LRO colour map + LOLA elevation, public domain) and make the
three files the app uses:
  moon4k.jpg  4096×2048 colour (big moons on 2K screens)
  moon2k.jpg  2048×1024 colour (small moons)
  moonh.png   1024×512 8-bit elevation (crater shading)
usage: fetch_moon.py <out dir>        prints what it fetched; exits 1 if no colour map could be made
"""
import io, os, sys, urllib.request

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
BASE = 'https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/'
COLOR = ['lroc_color_16bit_srgb_4k.tif', 'lroc_color_poles_4k.tif', 'lroc_color_4k.jpg', 'lroc_color_poles_8k.tif', 'lroc_color_poles_2k.tif', 'lroc_color_2k.jpg', 'lroc_color_poles_1k.jpg']
ELEV = ['ldem_3_8bit.jpg', 'ldem_4.tif', 'ldem_16_uint.tif']


def get(name):
    req = urllib.request.Request(BASE + name, headers={'User-Agent': 'TomsCar-build/0.9.39'})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read()


def load(data, name):
    import numpy as np
    from PIL import Image
    if name.endswith('.tif'):
        import tifffile
        a = tifffile.imread(io.BytesIO(data))
        a = np.asarray(a)
        if a.dtype != np.uint8:
            a = a.astype('float64'); a = (a - a.min()) / max(1e-9, (a.max() - a.min())) * 255.0
            a = a.clip(0, 255).astype('uint8')
        if a.ndim == 3 and a.shape[2] > 3: a = a[:, :, :3]
        return Image.fromarray(a)
    return Image.open(io.BytesIO(data))


def main():
    from PIL import Image
    col = None
    for n in COLOR:
        try:
            d = get(n); im = load(d, n).convert('RGB'); print('colour:', n, im.size, len(d) // 1024, 'KB'); col = im; break
        except Exception as e:
            print('colour: no', n, '-', str(e)[:120])
    if col is None:
        print('[moon] FAIL no colour map'); sys.exit(1)
    big = col.resize((4096, 2048), Image.LANCZOS) if col.size[0] >= 3000 else col.resize((4096, 2048), Image.BICUBIC)
    big.save(os.path.join(OUT, 'moon4k.jpg'), quality=86, optimize=True, progressive=True)
    col.resize((2048, 1024), Image.LANCZOS).save(os.path.join(OUT, 'moon2k.jpg'), quality=88, optimize=True, progressive=True)
    for n in ELEV:
        try:
            d = get(n); im = load(d, n).convert('L').resize((1024, 512), Image.LANCZOS); im.save(os.path.join(OUT, 'moonh.png'), optimize=True)
            print('elevation:', n); break
        except Exception as e:
            print('elevation: no', n, '-', str(e)[:120])
    for f in ('moon4k.jpg', 'moon2k.jpg', 'moonh.png'):
        p = os.path.join(OUT, f)
        if os.path.exists(p): print('[moon]', f, os.path.getsize(p) // 1024, 'KB')


main()
