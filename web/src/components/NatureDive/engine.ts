import { mod, NATURE_COUNT, NATURE_SCENES } from '../../data/natureDive';

const BAKE_SIZE = 1408;

export class NatureMotion {
  /** يبدأ على الخريطة واضحة قليلاً قبل الغوص */
  T = 0.0;
  speed = 0.032;
  drift = 0.032;
  driftSign = 1;
  paused = false;
  reduced = false;
  readonly maxSpeed = 2.2;

  constructor(reduced: boolean) {
    this.reduced = reduced;
    if (reduced) {
      this.drift = 0;
      this.speed = 0;
    }
  }

  push(d: number) {
    if (!d) return;
    this.speed = Math.max(-this.maxSpeed, Math.min(this.maxSpeed, this.speed + d));
    this.driftSign = Math.sign(this.speed) || this.driftSign;
    if (!this.reduced) this.drift = 0.032 * this.driftSign;
  }

  togglePause() {
    if (this.reduced) return;
    this.paused = !this.paused;
    this.speed = this.paused ? 0 : this.drift;
  }

  update(dt: number) {
    if (this.paused) {
      this.speed = 0;
      return;
    }
    const target = this.reduced ? 0 : this.drift;
    const rate = Math.abs(this.speed) > Math.abs(target) ? 1.4 : 0.75;
    this.speed += (target - this.speed) * (1 - Math.exp(-rate * dt));
    this.speed = Math.max(-this.maxSpeed, Math.min(this.maxSpeed, this.speed));
    this.T += this.speed * dt;
  }
}

type ImgSlot = {
  /** Droste-baked square (centre = next scene) */
  img: HTMLCanvasElement | null;
  ready: boolean;
};

function softstep(t: number) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(src));
    img.src = src;
  });
}

/** Square cover-draw */
function coverDraw(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sw: number,
  sh: number,
  dx: number,
  dy: number,
  dSide: number,
) {
  const scale = Math.max(dSide / sw, dSide / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  ctx.drawImage(source, dx - dw / 2, dy - dh / 2, dw, dh);
}

/** Unify frames into emerald grade. Map uses light grade so Libya outline stays sharp. */
function gradeToSquare(img: HTMLImageElement, size: number, opts?: { preserveMap?: boolean }): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  const preserveMap = !!opts?.preserveMap;

  ctx.fillStyle = '#071611';
  ctx.fillRect(0, 0, size, size);
  coverDraw(ctx, img, img.naturalWidth, img.naturalHeight, size / 2, size / 2, size);

  if (preserveMap) {
    // Keep silhouette clear: mild contrast + thin gold edge lift only
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(36, 120, 78, 0.16)';
    ctx.fillRect(0, 0, size, size);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.12, size * 0.5, size * 0.5, size * 0.7);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(7, 22, 17, 0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }

  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = 'rgba(36, 120, 78, 0.22)';
  ctx.fillRect(0, 0, size, size);

  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = 'rgba(15, 81, 50, 0.08)';
  ctx.fillRect(0, 0, size, size);

  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(size * 0.5, size * 0.35, size * 0.1, size * 0.5, size * 0.5, size * 0.75);
  g.addColorStop(0, 'rgba(201, 162, 75, 0.07)');
  g.addColorStop(1, 'rgba(7, 22, 17, 0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const frame = ctx.getImageData(0, 0, size, size);
  const d = frame.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i];
    let gch = d[i + 1];
    let b = d[i + 2];
    const y = 0.2126 * r + 0.7152 * gch + 0.0722 * b;
    const tr = y * 0.72 + 18;
    const tg = y * 1.05 + 8;
    const tb = y * 0.78 + 12;
    // خفيف حتى تبقى الصور مفهومة ومتناسقة دون طمس التفاصيل
    const mix = 0.22;
    r = r * (1 - mix) + tr * mix;
    gch = gch * (1 - mix) + tg * mix;
    b = b * (1 - mix) + tb * mix;
    r = (r - 128) * 1.03 + 128;
    gch = (gch - 128) * 1.03 + 128;
    b = (b - 128) * 1.02 + 128;
    d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
    d[i + 1] = gch < 0 ? 0 : gch > 255 ? 255 : gch;
    d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }
  ctx.putImageData(frame, 0, 0);
  return c;
}

/** Soft-square mask so nested child has no hard border inside the parent */
function softNestMask(side: number, softFrac = 0.035): HTMLCanvasElement {
  const soft = Math.max(2, side * softFrac);
  const m = document.createElement('canvas');
  m.width = side;
  m.height = side;
  const mc = m.getContext('2d')!;
  mc.fillStyle = '#000';
  mc.fillRect(soft, soft, side - soft * 2, side - soft * 2);

  let g = mc.createLinearGradient(0, 0, 0, soft);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, '#000');
  mc.fillStyle = g;
  mc.fillRect(soft, 0, side - soft * 2, soft);

  g = mc.createLinearGradient(0, side - soft, 0, side);
  g.addColorStop(0, '#000');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  mc.fillStyle = g;
  mc.fillRect(soft, side - soft, side - soft * 2, soft);

  g = mc.createLinearGradient(0, 0, soft, 0);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, '#000');
  mc.fillStyle = g;
  mc.fillRect(0, soft, soft, side - soft * 2);

  g = mc.createLinearGradient(side - soft, 0, side, 0);
  g.addColorStop(0, '#000');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  mc.fillStyle = g;
  mc.fillRect(side - soft, soft, soft, side - soft * 2);

  for (const [x, y] of [
    [soft, soft],
    [side - soft, soft],
    [soft, side - soft],
    [side - soft, side - soft],
  ] as [number, number][]) {
    const rg = mc.createRadialGradient(x, y, 0, x, y, soft);
    rg.addColorStop(0, '#000');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    mc.fillStyle = rg;
    mc.fillRect(x - soft, y - soft, soft * 2, soft * 2);
  }
  return m;
}

/**
 * الخريطة أصلاً مغطاة بالغابة — نربط وسطها بنعومة مع المشهد التالي فقط
 * حتى يبقى شكل ليبيا واضحاً والغوص مفهوماً.
 */
function layLargePortalOnMap(
  map: HTMLCanvasElement,
  nextForest: HTMLCanvasElement,
  size: number,
): HTMLCanvasElement {
  const out = document.createElement('canvas');
  out.width = size;
  out.height = size;
  const ctx = out.getContext('2d')!;
  ctx.drawImage(map, 0, 0);

  const forestLayer = document.createElement('canvas');
  forestLayer.width = size;
  forestLayer.height = size;
  const fl = forestLayer.getContext('2d')!;
  fl.drawImage(nextForest, 0, 0, size, size);

  const mask = document.createElement('canvas');
  mask.width = size;
  mask.height = size;
  const mc = mask.getContext('2d')!;
  const rg = mc.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.48,
  );
  rg.addColorStop(0, 'rgba(0,0,0,0.75)');
  rg.addColorStop(0.55, 'rgba(0,0,0,0.4)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  mc.fillStyle = rg;
  mc.fillRect(0, 0, size, size);

  fl.globalCompositeOperation = 'destination-in';
  fl.drawImage(mask, 0, 0);
  fl.globalCompositeOperation = 'source-over';

  ctx.globalAlpha = 0.7;
  ctx.drawImage(forestLayer, 0, 0);
  ctx.globalAlpha = 1;

  return out;
}

function pasteSoftChild(
  ctx: CanvasRenderingContext2D,
  child: HTMLCanvasElement,
  size: number,
  nestRatio: number,
  softFrac: number,
) {
  const nest = Math.round(size * nestRatio);
  const mask = softNestMask(nest, softFrac);
  const tmp = document.createElement('canvas');
  tmp.width = nest;
  tmp.height = nest;
  const tctx = tmp.getContext('2d')!;
  tctx.drawImage(child, 0, 0, nest, nest);
  tctx.globalCompositeOperation = 'destination-in';
  tctx.drawImage(mask, 0, 0);
  tctx.globalCompositeOperation = 'source-over';
  ctx.drawImage(tmp, (size - nest) / 2, (size - nest) / 2);
}

/**
 * Bake pair plates: each scene shows only itself + the next scene in the centre.
 * No deep recursive nest of the whole ring (avoids “all images at once”).
 */
function bakeDrosteRing(graded: HTMLCanvasElement[]): HTMLCanvasElement[] {
  const n = graded.length;
  const size = BAKE_SIZE;

  // Plate 0 (map): soft forest portal toward scene 1
  const bases = graded.map((g, i) => {
    if (i === 0) return layLargePortalOnMap(g, graded[1], size);
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    c.getContext('2d')!.drawImage(g, 0, 0);
    return c;
  });

  // Nest the *plain* next base only (not an already-nested plate)
  const out: HTMLCanvasElement[] = [];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    ctx.drawImage(bases[i], 0, 0);
    pasteSoftChild(
      ctx,
      bases[mod(i + 1, n)],
      size,
      0.5,
      i === 0 ? 0.1 : 0.07,
    );
    out.push(c);
  }

  return out;
}

export class NatureRenderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  slots: ImgSlot[] = [];
  private time = 0;
  private reduced = false;
  loaded = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('2d unavailable');
    this.ctx = ctx;
    this.slots = NATURE_SCENES.map(() => ({ img: null, ready: false }));
  }

  setReduced(v: boolean) {
    this.reduced = v;
  }

  async preload(onProgress: (done: number, total: number) => void): Promise<void> {
    const total = NATURE_COUNT + 2; // load + grade + bake steps as progress weight
    let done = 0;
    const bump = () => {
      done++;
      onProgress(Math.min(done, total), total);
    };

    const raw: HTMLImageElement[] = [];
    for (let i = 0; i < NATURE_COUNT; i++) {
      try {
        raw.push(await loadImage(NATURE_SCENES[i].src));
      } catch {
        const fallback = document.createElement('canvas');
        fallback.width = 8;
        fallback.height = 8;
        const fctx = fallback.getContext('2d')!;
        fctx.fillStyle = '#0f5132';
        fctx.fillRect(0, 0, 8, 8);
        const img = new Image();
        img.src = fallback.toDataURL();
        await new Promise<void>((r) => {
          img.onload = () => r();
        });
        raw.push(img);
      }
      bump();
    }

    // Grade on idle chunks so UI stays responsive
    const graded: HTMLCanvasElement[] = [];
    for (let i = 0; i < raw.length; i++) {
      graded.push(gradeToSquare(raw[i], BAKE_SIZE, { preserveMap: i === 0 }));
      onProgress(NATURE_COUNT + (i + 1) / raw.length, total);
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    }
    bump();

    const baked = bakeDrosteRing(graded);
    for (let i = 0; i < baked.length; i++) {
      this.slots[i] = { img: baked[i], ready: true };
    }
    bump();
    onProgress(total, total);
  }

  resize() {
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = window.innerWidth;
    const cssH = window.innerHeight;
    while (cssW * cssH * dpr * dpr > 8.5e6 && dpr > 0.75) dpr -= 0.25;
    const w = Math.round(cssW * dpr);
    const h = Math.round(cssH * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.canvas.style.width = `${cssW}px`;
      this.canvas.style.height = `${cssH}px`;
    }
  }

  private drawSquare(
    img: HTMLCanvasElement,
    cx: number,
    cy: number,
    side: number,
  ) {
    this.ctx.drawImage(img, cx - side / 2, cy - side / 2, side, side);
  }

  /**
   * Pair zoom: current plate (with next in centre) grows, then next plate
   * crossfades in — only two images on screen at a time.
   */
  draw(T: number, dt: number) {
    this.time += dt;
    this.resize();
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const cover = Math.max(w, h);

    ctx.fillStyle = '#071611';
    ctx.fillRect(0, 0, w, h);

    const k = Math.floor(T);
    const f = T - k;
    const side0 = cover * Math.pow(2, f);

    const slot0 = this.slots[mod(k, NATURE_COUNT)];
    const slot1 = this.slots[mod(k + 1, NATURE_COUNT)];
    if (!slot0.ready || !slot0.img) return;

    // Current + next-in-centre
    this.drawSquare(slot0.img, cx, cy, side0);

    // Soft handover to the next plate earlier so the swap feels gradual, not sudden
    if (slot1.ready && slot1.img && f > 0.42) {
      const close = softstep((f - 0.42) / 0.58);
      const side1 = cover * Math.pow(2, f - 1);
      ctx.save();
      ctx.globalAlpha = close * 0.92;
      this.drawSquare(slot1.img, cx, cy, side1);
      ctx.restore();
    }

    // Subtle living grade (constant — no scene flash)
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#2d8a5c';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const vig = ctx.createRadialGradient(cx, cy, cover * 0.2, cx, cy, cover * 0.78);
    vig.addColorStop(0, 'rgba(7,22,17,0)');
    vig.addColorStop(1, 'rgba(7,22,17,0.5)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    if (!this.reduced) {
      ctx.save();
      for (let i = 0; i < 10; i++) {
        const seed = i * 97.13;
        const x = (Math.sin(this.time * 0.12 + seed) * 0.5 + 0.5) * w;
        const y = (Math.cos(this.time * 0.09 + seed * 1.3) * 0.5 + 0.5) * h;
        ctx.globalAlpha = 0.05 + (i % 4) * 0.015;
        ctx.fillStyle = i % 2 === 0 ? '#8fd4a8' : '#d4b56a';
        ctx.beginPath();
        ctx.ellipse(x, y, 1.4 + (i % 3), 0.9 + (i % 2), this.time * 0.15 + i, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}
