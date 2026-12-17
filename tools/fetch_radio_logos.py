#!/usr/bin/env python3
"""Tom's Car 0.9.38 (#487): fetch every radio station's logo at build time (on GitHub, which can reach the web)
and pack them into the app as assets/rlogos/<key>.png, so the station list shows logos from the first start.

Where a logo comes from, in order:
  1. the free radio directory (radio-browser.info) - the station's "favicon" picture
  2. the station's own website - apple-touch-icon / icon links / og:image in the page, then /favicon.ico
  3. the website icon service at Google (s2/favicons, 128 px)
PNG, JPG, GIF, WEBP, ICO and SVG are read. Each logo is saved as a 128 x 128 PNG with a see-through edge.
The file name is the same key the phone uses (Java String.hashCode of the lower-case name, in hex).
Stations with no logo are listed in rlogos/missing.txt and printed, so Tom can see them in the build log.

Usage: python3 tools/fetch_radio_logos.py app/src/main/assets/music/data.json app/src/main/assets/rlogos
"""
import io, json, os, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

UA = 'TomsCar/0.9.38 (build; Tom\'s Technology Solutions)'
HOSTS = ['de1.api.radio-browser.info', 'nl1.api.radio-browser.info', 'at1.api.radio-browser.info', 'de2.api.radio-browser.info']
PX = 128
# Websites we know for sure (helps when the directory has no picture)
HOME = {
    'SBS Tiếng Việt (SBS Radio 1)': 'https://www.sbs.com.au', 'VOV1 – Thời Sự': 'https://vov.vn', 'VOV2 – Văn Hoá Xã Hội': 'https://vov.vn',
    'VOV3 – Âm Nhạc': 'https://vov.vn', 'VOV Giao Thông Hà Nội': 'https://vovgiaothong.vn', 'VOV Giao Thông TP.HCM': 'https://vovgiaothong.vn',
    'VOV Mê Kông': 'https://vovgiaothong.vn', 'Hà Nội FM 90': 'https://hanoionline.vn', 'Hà Nội FM 96': 'https://hanoionline.vn',
    'Đài Cần Thơ': 'https://canthotv.vn', '3ZZZ (Có Giờ Tiếng Việt)': 'https://3zzz.com.au', 'Cherry Radio (Melbourne)': 'https://cherryradio.com.au',
    '4EB 98.1 (Brisbane)': 'https://4eb.org.au', 'RFI Tiếng Việt': 'https://www.rfi.fr/vi', 'RVA Tiếng Việt (Vatican)': 'https://www.rvasia.org',
    'Little Saigon Radio': 'https://www.littlesaigonradio.com', 'Zing Bolero': 'https://zingmp3.vn',
}


def jhash(s):
    h = 0
    data = s.encode('utf-16-be')
    for i in range(0, len(data), 2):
        h = (31 * h + ((data[i] << 8) | data[i + 1])) & 0xFFFFFFFF
    return '%x' % h


def key(name):
    return jhash(name.lower().strip())


def get(url, t=12, limit=1_500_000):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
    with urllib.request.urlopen(req, timeout=t) as r:
        b = r.read(limit + 1)
        if len(b) > limit:
            return None, ''
        return b, r.geturl()


def to_png(b):
    """bytes of any picture -> 128 px PNG bytes, or None"""
    if not b:
        return None
    head = b[:400].lstrip().lower()
    try:
        if head.startswith(b'<svg') or head.startswith(b'<?xml') and b'<svg' in b[:2000].lower():
            import cairosvg
            b = cairosvg.svg2png(bytestring=b, output_width=PX * 2)
        im = Image.open(io.BytesIO(b))
        if im.format == 'ICO':
            im = im.ico.getimage(max(im.ico.sizes(), key=lambda s: s[0] * s[1]))
        im.load()
        im = im.convert('RGBA')
    except Exception:
        return None
    if im.width < 24 or im.height < 24:
        return None
    # a single flat colour is a broken or blank picture
    ex = im.convert('RGB').getextrema()
    if all(hi - lo < 6 for lo, hi in ex):
        return None
    sc = min(PX / im.width, PX / im.height)
    w, h = max(1, round(im.width * sc)), max(1, round(im.height * sc))
    out = Image.new('RGBA', (PX, PX), (0, 0, 0, 0))
    out.paste(im.resize((w, h), Image.LANCZOS), ((PX - w) // 2, (PX - h) // 2))
    bo = io.BytesIO()
    out.save(bo, 'PNG')
    return bo.getvalue()


def directory(q):
    for h in HOSTS:
        try:
            b, _ = get('https://%s/json/stations/search?name=%s&hidebroken=true&order=votes&reverse=true&limit=8' % (h, urllib.parse.quote(q)))
            return json.loads(b or b'[]')
        except Exception:
            continue
    return []


def page_icons(home):
    out = []
    try:
        b, final = get(home, limit=800_000)
        html = (b or b'').decode('utf-8', 'ignore')
    except Exception:
        return [urllib.parse.urljoin(home, '/favicon.ico')]
    for m in re.finditer(r'<link[^>]+>', html, re.I):
        tag = m.group(0)
        rel = re.search(r'rel=["\']([^"\']+)', tag, re.I)
        href = re.search(r'href=["\']([^"\']+)', tag, re.I)
        if rel and href and re.search(r'apple-touch-icon|icon', rel.group(1), re.I):
            sz = re.search(r'sizes=["\'](\d+)', tag)
            out.append((int(sz.group(1)) if sz else (180 if 'apple' in rel.group(1).lower() else 32), urllib.parse.urljoin(final, href.group(1))))
    og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html, re.I)
    out.sort(key=lambda x: -x[0])
    urls = [u for _, u in out]
    if og:
        urls.append(urllib.parse.urljoin(final, og.group(1)))
    urls.append(urllib.parse.urljoin(final, '/favicon.ico'))
    return urls


def one(s):
    name, q = s['n'], s.get('q') or s['n']
    tried = []
    rows = directory(q)
    homes = [HOME[name]] if name in HOME else []
    for r in rows:
        f = r.get('favicon') or ''
        if f.startswith('http'):
            tried.append(f)
        if r.get('homepage', '').startswith('http'):
            homes.append(r['homepage'])
    for f in tried[:3]:
        try:
            p = to_png(get(f)[0])
            if p:
                return name, p, 'directory'
        except Exception:
            pass
    for home in homes[:2]:
        for u in page_icons(home)[:5]:
            try:
                p = to_png(get(u)[0])
                if p:
                    return name, p, 'website'
            except Exception:
                pass
        host = urllib.parse.urlparse(home).hostname or ''
        if host:
            try:
                p = to_png(get('https://www.google.com/s2/favicons?domain=%s&sz=128' % host)[0])
                if p:
                    return name, p, 'website icon'
            except Exception:
                pass
    return name, None, ''


def main():
    src, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    st = json.load(open(src, encoding='utf-8'))['stations']
    seen, todo = set(), []
    for s in st:
        k = key(s['n'])
        if k not in seen:
            seen.add(k)
            todo.append(s)
    t0 = time.time()
    got, miss, how = 0, [], {}
    with ThreadPoolExecutor(8) as ex:
        for name, png, src_ in ex.map(one, todo):
            if png:
                open(os.path.join(out, key(name) + '.png'), 'wb').write(png)
                got += 1
                how[src_] = how.get(src_, 0) + 1
            else:
                miss.append(name)
    open(os.path.join(out, 'missing.txt'), 'w', encoding='utf-8').write('\n'.join(miss) + '\n')
    print('[logos] %d / %d stations have a logo (%s) in %.0f s' % (got, len(todo), ', '.join('%s %d' % kv for kv in how.items()), time.time() - t0))
    print('[logos] missing %d: %s' % (len(miss), ' | '.join(miss)))


if __name__ == '__main__':
    main()
