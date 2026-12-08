/* Tom's Car 0.9.13 (#126) — vector map (MapLibre GL) behind the small part of the Leaflet API that nav.js uses,
   so the navigation code stays the same and the old map stays available as "Bản đồ kiểu cũ".
   Points are [lat, lon] like Leaflet; MapLibre wants [lon, lat]. */
(() => {
  'use strict';
  const ml = window.maplibregl;
  const glOk = (() => { try { const c = document.createElement('canvas'); return !!(ml && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } })();
  const LL = (p) => Array.isArray(p) ? [p[1], p[0]] : [p.lng != null ? p.lng : p.lon, p.lat];
  const toLatLng = (a) => ({ lat: a[1], lng: a[0] });

  // bounds in [lat, lon], with Leaflet's extend / isValid
  class Bounds {
    constructor(a, b) { this.s = 90; this.w = 180; this.n = -90; this.e = -180; if (a) this.extend(a); if (b) this.extend(b); }
    extend(x) {
      if (!x) return this;
      if (x instanceof Bounds) { if (x.isValid()) { this.extend([x.s, x.w]); this.extend([x.n, x.e]); } return this; }
      const lat = Array.isArray(x) ? x[0] : x.lat, lon = Array.isArray(x) ? x[1] : (x.lng != null ? x.lng : x.lon);
      if (lat == null || lon == null) return this;
      this.s = Math.min(this.s, lat); this.n = Math.max(this.n, lat); this.w = Math.min(this.w, lon); this.e = Math.max(this.e, lon); return this;
    }
    isValid() { return this.n >= this.s && this.e >= this.w; }
  }

  let uid = 0;
  class Line {
    constructor(pts, o) { this.pts = pts; this.o = o || {}; this.id = 'tcl' + (++uid); this.map = null; this.clicks = []; }
    addTo(m) { this.map = m; m._lines.push(this); m._addLine(this); return this; }
    setLatLngs(pts) { this.pts = pts; const s = this.map && this.map.gl.getSource(this.id); if (s) s.setData(this.geo()); return this; }
    geo() { return { type: 'Feature', geometry: { type: 'LineString', coordinates: (this.pts || []).map(LL) } }; }
    getBounds() { const b = new Bounds(); (this.pts || []).forEach((p) => b.extend(p)); return b; }
    on(ev, fn) { if (ev === 'click') this.clicks.push(fn); return this; }
    bringToBack() { if (this.map) this.map._toBack(this); return this; }
    setStyle(o) { Object.assign(this.o, o || {}); const g = this.map && this.map.gl; try { if (g && g.getLayer(this.id)) { if (o.color) g.setPaintProperty(this.id, 'line-color', o.color); if (o.opacity != null) g.setPaintProperty(this.id, 'line-opacity', o.opacity); if (o.weight) g.setPaintProperty(this.id, 'line-width', o.weight); } } catch (e) {} return this; }   // 0.9.21
  }

  class Pin {
    constructor(ll, o) {
      this.ll = ll; this.o = o || {};
      this.el = document.createElement('div'); this.el.style.cssText = 'width:0;height:0;overflow:visible';
      if (this.o.zIndexOffset) this.el.style.zIndex = String(1000 + this.o.zIndexOffset);
      this.setIcon(this.o.icon); this.mk = null; this.map = null;
    }
    addTo(m) { this.map = m; this.mk = new ml.Marker({ element: this.el, anchor: 'top-left', rotationAlignment: this.o.flat ? 'map' : 'viewport', pitchAlignment: this.o.flat ? 'map' : 'viewport' }).setLngLat(LL(this.ll)).addTo(m.gl); m._pins.push(this); return this; }
    setLatLng(ll) { this.ll = ll; if (this.mk) this.mk.setLngLat(LL(ll)); return this; }
    getLatLng() { return { lat: this.ll[0], lng: this.ll[1] }; }
    setIcon(ic) { this.el.innerHTML = ic && ic.html ? ic.html : ''; return this; }
    setRotation(d) { if (this.mk) this.mk.setRotation(d); return this; }
    on(ev, fn) { if (ev === 'click') this.el.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); return this; }
    off() { return this; }
    remove() { if (this.mk) this.mk.remove(); if (this.map) this.map._pins = this.map._pins.filter((p) => p !== this); this.mk = null; }
  }

  class GMap {
    constructor(el, o) {
      this._lines = []; this._pins = []; this._ev = {}; this._style = null; this.styleKey = '';
      this.gl = new ml.Map({ container: el, style: o.style, center: LL(o.center || [-37.75, 144.73]), zoom: o.zoom || 13, attributionControl: false, pixelRatio: Math.min(4, (window.devicePixelRatio || 1) * (window.__stageScale || 1)),
        maxPitch: 60, dragRotate: true, touchPitch: false, pitchWithRotate: false, fadeDuration: 150, refreshExpiredTiles: false, maxTileCacheSize: 120 });
      this.gl.touchZoomRotate.enableRotation();
      // 0.9.19 (#186): map credits sit bottom-left under the voice button, folded to ⓘ (tap shows the full line for 5 s)
      try { this.gl.addControl(new ml.AttributionControl({ compact: true }), 'bottom-left');
        const fold = () => { const a = el.querySelector('.maplibregl-ctrl-attrib'); if (a) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); } };
        this.gl.once('load', () => setTimeout(fold, 300)); this.gl.once('idle', () => setTimeout(fold, 300));
        el.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.maplibregl-ctrl-attrib-button')) { clearTimeout(this._attT); this._attT = setTimeout(fold, 5000); } }, true); } catch (e) {}
      this.gl.on('style.load', () => { this._loadedKey = this._appliedKey; this._nightLift(); this._lines.forEach((l) => this._addLine(l)); this._3dk = ''; if (this._3d) this._apply3d(); this._tsDone = 0; this._applyText(); this._applyHno(); if (this._fading) { this._fading = 0; const c = this.gl.getCanvas(); c.style.transition = 'opacity 1.4s ease'; requestAnimationFrame(() => { c.style.opacity = '1'; }); } });
      this.gl.on('click', (e) => {
        const f = this.gl.queryRenderedFeatures(e.point, { layers: this._lines.filter((l) => l.clicks.length && this.gl.getLayer(l.id)).map((l) => l.id) });
        if (f && f.length) { const l = this._lines.find((x) => x.id === f[0].layer.id); if (l) { l.clicks.forEach((fn) => fn(e)); return; } }
        (this._ev.click || []).forEach((fn) => fn({ latlng: toLatLng(e.lngLat.toArray()) }));
      });
      // only the person's own drag / pinch / twist stops "follow the car" — not the camera moves the app makes
      ['dragstart', 'rotatestart', 'pitchstart'].forEach((n) => this.gl.on(n, (e) => { if (e.originalEvent) (this._ev.dragstart || []).forEach((fn) => fn(e)); }));
      this.gl.on('zoomstart', (e) => { if (e.originalEvent) (this._ev.dragstart || []).forEach((fn) => fn(e)); });
      this.gl.on('zoomend', () => (this._ev.zoomend || []).forEach((fn) => fn()));
      this.gl.on('move', () => (this._ev.move || []).forEach((fn) => fn()));
      this.attributionControl = { setPrefix() {} };
      this.dragging = this.touchZoom = this.doubleClickZoom = { enable() {}, disable() {} };
    }
    on(n, fn) { (this._ev[n] = this._ev[n] || []).push(fn); return this; }
    // 0.9.17 (#170): 3D — buildings (OpenMapTiles heights), hills (free Terrarium elevation tiles) and a sky that follows the time of day
    set3d(o) { const k = JSON.stringify(o); if (k === this._3dk) return; this._3dk = k; this._3d = o; this._apply3d(); }
    _apply3d() { const g = this.gl, o = this._3d; if (!o || !g.getStyle()) return;
      try {
        const st = g.getStyle(), vec = Object.keys(st.sources || {}).find((k) => st.sources[k].type === 'vector');
        if (o.bld && vec && !st.layers.some((l) => l.type === 'fill-extrusion')) g.addLayer({ id: 'tc-bld3d', type: 'fill-extrusion', source: vec, 'source-layer': 'building', minzoom: 14.5,
          paint: { 'fill-extrusion-color': o.dark ? '#6E7884' : '#d8d2c6', 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], ['get', 'height'], 7], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0], 'fill-extrusion-opacity': 0.6 } }, this._firstSymbol());
        (g.getStyle().layers || []).filter((l) => l.type === 'fill-extrusion').forEach((l) => { g.setLayoutProperty(l.id, 'visibility', o.bld ? 'visible' : 'none'); if (o.bld) { g.setPaintProperty(l.id, 'fill-extrusion-opacity', o.bldOp || 0.6); if (o.dark) g.setPaintProperty(l.id, 'fill-extrusion-color', '#6E7884'); else if (l.id === 'tc-bld3d') g.setPaintProperty(l.id, 'fill-extrusion-color', '#d8d2c6'); } });   /* 0.9.31 (#348): mid-grey 3D buildings at night */
        if (o.terrain) {
          if (!g.getSource('tcdem')) g.addSource('tcdem', { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 13 });
          if (!g.getSource('tcdemh')) g.addSource('tcdemh', { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 13 });
          if (!g.getLayer('tc-hill')) g.addLayer({ id: 'tc-hill', type: 'hillshade', source: 'tcdemh', paint: { 'hillshade-exaggeration': 0.3, 'hillshade-shadow-color': '#5b5141' } }, this._firstSymbol());
          g.setLayoutProperty('tc-hill', 'visibility', o.dark ? 'none' : 'visible');   /* 0.9.31 (#348): no black hill shading at night */
          g.setTerrain({ source: 'tcdem', exaggeration: 1.3 });
        } else { try { g.setTerrain(null); } catch (e) {} if (g.getLayer('tc-hill')) g.removeLayer('tc-hill'); }
        if (g.setSky) { const SKY = { day: ['#7fb8ee', '#d9ecf8', '#e9eef2'], dusk: ['#45507a', '#f2a65a', '#c9a58a'], night: ['#050b1f', '#1b2c4f', '#1a2333'] }[o.tod] || ['#7fb8ee', '#d9ecf8', '#e9eef2'];
          g.setSky(o.sky ? { 'sky-color': SKY[0], 'horizon-color': SKY[1], 'fog-color': SKY[2], 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.5, 'fog-ground-blend': 0.6, 'atmosphere-blend': 0.8 } : { 'sky-color': 'rgba(0,0,0,0)', 'horizon-color': 'rgba(0,0,0,0)', 'fog-color': 'rgba(0,0,0,0)', 'fog-ground-blend': 1, 'atmosphere-blend': 0 }); }
      } catch (e) { /* style still loading — style.load applies it again */ }
    }
    // 0.9.27 (#314): day ⇄ night changes gently — the map dims out, the new colours load, then it brightens back in
    setStyle(key, style) { this._styles = this._styles || {}; this._styles[key] = style; if (this.styleKey === key) return; const was = this.styleKey; this.styleKey = key;
      const dn = (k) => k === 'dark' || k === 'dark2' ? 'n' : 'd', c = this.gl.getCanvas();
      if (was && dn(was) !== dn(key) && c) { this._fading = 1; c.style.transition = 'opacity .6s ease'; c.style.opacity = '0.2'; setTimeout(() => { if (this.styleKey === key) this._put(key); }, 600); setTimeout(() => { if (this._fading) { this._fading = 0; c.style.opacity = '1'; } }, 5000); }
      else this._put(key);
      this._watchStyle(); }
    /* 0.9.31 (#348): every style put is remembered, and a check every 3 s makes sure the map really shows the chosen day / night look */
    _put(key) { this._appliedKey = key; this._appliedAt = Date.now(); try { this.gl.setStyle(this._styles[key], { diff: false }); } catch (e) { this._appliedKey = ''; } }
    _isDarkKey(k) { return k === 'dark' || k === 'dark2'; }
    _bgDark() { try { const st = this.gl.getStyle(), bg = st && (st.layers || []).find((l) => l.type === 'background'); const v = bg && bg.paint && bg.paint['background-color']; if (typeof v !== 'string') return null;
      const d = document.createElement('i'); d.style.color = v; document.body.appendChild(d); const m = getComputedStyle(d).color.match(/[\d.]+/g); d.remove(); if (!m) return null;
      return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 90; } catch (e) { return null; } }
    _watchStyle() { if (this._wst) return; this._wst = setInterval(() => { const k = this.styleKey; if (!k || !this._styles || !this._styles[k] || this._fading) return;
      const late = Date.now() - (this._appliedAt || 0) > 8000;
      if (this._loadedKey !== k) { if (late || this._appliedKey !== k) { this._fixN = (this._fixN || 0) + 1; this._put(k); } return; }
      if ((k === 'light' || k === 'bright') && late && this._bgDark() === true) { this._fixN = (this._fixN || 0) + 1; this._put(k); }
      window.__tcStyleFix = this._fixN || 0; }, 3000); }
    /* 0.9.31 (#348): brighter night map - light-grey roads, pale-yellow main roads, white names, no black hills */
    _nightLift() { if (!this._isDarkKey(this.styleKey)) return; const g = this.gl; try {
      (g.getStyle().layers || []).forEach((l) => { const id = l.id.toLowerCase(), sl = (l['source-layer'] || '').toLowerCase();
        if (l.type === 'hillshade') g.setLayoutProperty(l.id, 'visibility', 'none');
        else if (l.type === 'background') g.setPaintProperty(l.id, 'background-color', '#26313C');
        else if (l.type === 'fill' && /water/.test(id + sl)) g.setPaintProperty(l.id, 'fill-color', '#1E3A56');
        else if (l.type === 'fill-extrusion') g.setPaintProperty(l.id, 'fill-extrusion-color', '#6E7884');
        else if (l.type === 'line' && /transportation|road|highway|street|bridge|tunnel/.test(id + ' ' + sl) && !/rail|ferry|path|casing|outline|case|tc-/.test(id)) g.setPaintProperty(l.id, 'line-color', /motorway|trunk|primary|major/.test(id) ? '#EEDC9A' : '#AEB8C2');
        else if (l.type === 'symbol' && l.layout && l.layout['text-field']) { g.setPaintProperty(l.id, 'text-color', '#FFFFFF'); g.setPaintProperty(l.id, 'text-halo-color', 'rgba(12,20,30,0.92)'); g.setPaintProperty(l.id, 'text-halo-width', 1.4); } });
    } catch (e) {} }
    // 0.9.27 (#314): bigger street names on the car screen (Vừa / To / Rất To)
    setTextScale(f) { f = +f || 1; if (f === this._tScale) return; this._tScale = f; this._tsDone = 0; this._applyText(); }
    _applyText() { const g = this.gl, f = this._tScale || 1; if (this._tsDone === f) return; try { const st = g.getStyle(); if (!st) return;
        this._ts = this._ts && this._tsStyle === st.name ? this._ts : {}; this._tsStyle = st.name;
        (st.layers || []).forEach((l) => { if (l.type !== 'symbol' || !l.layout || !l.layout['text-field'] || /^tc-/.test(l.id)) return;
          if (!(l.id in this._ts)) this._ts[l.id] = l.layout['text-size'] == null ? 16 : l.layout['text-size'];
          const o = this._ts[l.id]; let v = null; if (typeof o === 'number') v = Math.round(o * f * 10) / 10; else if (Array.isArray(o)) v = ['*', o, f];
          if (v != null) g.setLayoutProperty(l.id, 'text-size', v); });
        this._tsDone = f; } catch (e) {} }
    // 0.9.27 (#314): house numbers on the street when close to where Tom is going
    setHouseNumbers(on) { on = !!on; if (on === this._hno) return; this._hno = on; this._applyHno(); }
    _applyHno() { const g = this.gl; try { const st = g.getStyle(); if (!st) return; const vec = Object.keys(st.sources || {}).find((k) => st.sources[k].type === 'vector'); if (!vec) return;
        if (!g.getLayer('tc-hno')) g.addLayer({ id: 'tc-hno', type: 'symbol', source: vec, 'source-layer': 'housenumber', minzoom: 15.5,
          layout: { 'text-field': ['to-string', ['get', 'housenumber']], 'text-size': 13 * (this._tScale || 1), 'text-font': ['Noto Sans Bold'], 'text-allow-overlap': false, 'text-padding': 2 },
          paint: { 'text-color': this.styleKey === 'dark' || this.styleKey === 'dark2' ? '#FFE08A' : '#7A2E00', 'text-halo-color': this.styleKey === 'dark' || this.styleKey === 'dark2' ? '#000000' : '#FFFFFF', 'text-halo-width': 1.6 } });
        g.setLayoutProperty('tc-hno', 'visibility', this._hno ? 'visible' : 'none'); } catch (e) {} }
    // 0.9.22 (#243): our route / traffic lines go above every road and bridge layer (the first label can sit before the bridges, which then hid the route under the M1)
    _routeBefore() { const L = (this.gl.getStyle() || {}).layers || []; let last = -1;
      L.forEach((l, i) => { if (l.type !== 'symbol' && !/^tc-|^tcl|^tcr/.test(l.id) && (l['source-layer'] === 'transportation' || /bridge|road|highway|motorway|tunnel|street|rail|aeroway/i.test(l.id))) last = i; });
      for (let i = last + 1; i < L.length; i++) if (L[i].type === 'symbol') return L[i].id; return undefined; }
    _firstSymbol() { const L = (this.gl.getStyle() || {}).layers || []; const s = L.find((l) => l.type === 'symbol'); return s ? s.id : undefined; }
    _addLine(l) {
      const g = this.gl; if (!g.isStyleLoaded() && !g.getStyle()) return;
      try {
        if (g.getLayer(l.id + '-ar')) g.removeLayer(l.id + '-ar'); if (g.getLayer(l.id)) g.removeLayer(l.id); if (g.getSource(l.id)) g.removeSource(l.id);
        g.addSource(l.id, { type: 'geojson', data: l.geo() });
        g.addLayer({ id: l.id, type: 'line', source: l.id, layout: { 'line-cap': l.o.lineCap === 'round' || !l.o.lineCap ? 'round' : l.o.lineCap, 'line-join': 'round' },
          paint: Object.assign({ 'line-color': l.o.color || '#2fd0f5', 'line-width': l.o.weight || 6, 'line-opacity': l.o.opacity == null ? 1 : l.o.opacity }, l.o.blur ? { 'line-blur': l.o.blur } : {}) }, this._routeBefore());
        // 0.9.17 (#170): direction arrows along the route
        if (l.o.arrows) { if (!g.hasImage('tcarrow')) { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(9, 8); x.lineTo(21, 16); x.lineTo(9, 24); x.stroke(); g.addImage('tcarrow', x.getImageData(0, 0, 32, 32)); }
          if (g.getLayer(l.id + '-ar')) g.removeLayer(l.id + '-ar');
          g.addLayer({ id: l.id + '-ar', type: 'symbol', source: l.id, layout: { 'symbol-placement': 'line', 'symbol-spacing': 70, 'icon-image': 'tcarrow', 'icon-size': 0.55, 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-rotation-alignment': 'map', 'icon-pitch-alignment': 'map' }, paint: { 'icon-opacity': 0.9 } }, this._routeBefore()); }
      } catch (e) { /* style still loading — style.load adds it */ }
    }
    _toBack(l) { const g = this.gl; const ours = this._lines.filter((x) => x !== l && g.getLayer(x.id)); if (ours.length && g.getLayer(l.id)) { try { g.moveLayer(l.id, ours[0].id); } catch (e) {} } }
    removeLayer(x) {
      if (!x) return this;
      if (x instanceof Pin) { x.remove(); return this; }
      if (x instanceof Line) { const g = this.gl; try { if (g.getLayer(x.id + '-ar')) g.removeLayer(x.id + '-ar'); if (g.getLayer(x.id)) g.removeLayer(x.id); if (g.getSource(x.id)) g.removeSource(x.id); } catch (e) {} this._lines = this._lines.filter((l) => l !== x); x.map = null; }
      return this;
    }
    getZoom() { return this.gl.getZoom(); }
    setZoom(z) { this.gl.setZoom(z); return this; }
    zoomIn(n) { this.gl.zoomIn({ duration: 250 }); return this; }
    zoomOut(n) { this.gl.zoomOut({ duration: 250 }); return this; }
    getCenter() { const c = this.gl.getCenter(); return { lat: c.lat, lng: c.lng }; }
    setView(ll, z, o) { const opt = { center: LL(ll), zoom: z == null ? this.gl.getZoom() : z }; if (o && o.animate) this.gl.easeTo(Object.assign(opt, { duration: 600 })); else this.gl.jumpTo(opt); return this; }
    panBy(d) { this.gl.panBy(d, { duration: 0 }); return this; }
    fitBounds(b, o) {
      if (!b || !b.isValid()) return this; o = o || {};
      const tl = o.paddingTopLeft || [40, 40], br = o.paddingBottomRight || [40, 40];
      const W = this.gl.getContainer().clientWidth, H = this.gl.getContainer().clientHeight;
      const pad = { left: tl[0], top: tl[1], right: br[0], bottom: br[1] };
      // 0.9.19 (#189): keep the real side panels clear; only shrink the margins when they leave too little map
      const fw = W - pad.left - pad.right, fh = H - pad.top - pad.bottom;
      if (fw < 180) { const k = Math.max(0, W - 180) / Math.max(1, pad.left + pad.right); pad.left *= k; pad.right *= k; }
      if (fh < 140) { const k = Math.max(0, H - 140) / Math.max(1, pad.top + pad.bottom); pad.top *= k; pad.bottom *= k; }
      try { this.gl.fitBounds([[b.w, b.s], [b.e, b.n]], { padding: pad, maxZoom: o.maxZoom || 16, bearing: 0, pitch: 0, duration: 700 }); } catch (e) {}
      return this;
    }
    invalidateSize() { try { const pr = Math.min(4, (window.devicePixelRatio || 1) * (window.__stageScale || 1)); if (Math.abs(pr - this.gl.getPixelRatio()) > 0.05) this.gl.setPixelRatio(pr); } catch (e) {} this.gl.resize(); return this; }
  }

  window.GLL = glOk ? {
    ok: true,
    map: (el, o) => new GMap(el, o || {}),
    polyline: (pts, o) => new Line(pts, o),
    marker: (ll, o) => new Pin(ll, o),
    divIcon: (o) => ({ html: o.html }),
    latLngBounds: (a, b) => new Bounds(a, b),
    Bounds
  } : { ok: false };
})();
