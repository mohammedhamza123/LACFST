import { useEffect, useRef, useState } from 'react';
import {
  chapterForIndex,
  greenAt,
  mod,
  NATURE_CHAPTERS,
  NATURE_COUNT,
  NATURE_SCENES,
  type NatureChapter,
} from '../../data/natureDive';
import { NatureMotion, NatureRenderer } from './engine';
import site from '../../data/site.json';
import './NatureDive.css';

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export default function NatureDive() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<NatureMotion | null>(null);
  const rendererRef = useRef<NatureRenderer | null>(null);
  const chapterRef = useRef<NatureChapter>(NATURE_CHAPTERS[0]);
  const chapterBusy = useRef(false);
  const hintHidden = useRef(false);

  const [ready, setReady] = useState(false);
  const [loaderFading, setLoaderFading] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [phase, setPhase] = useState<'load' | 'brand' | 'ui' | 'live'>('load');
  const [hintGone, setHintGone] = useState(false);
  const [chapter, setChapter] = useState(NATURE_CHAPTERS[0]);
  const [chapterAnim, setChapterAnim] = useState<'', 'is-out', 'is-in'>('');
  const [cardAnim, setCardAnim] = useState<'', 'is-out', 'is-in'>('');
  const [displayNext, setDisplayNext] = useState(NATURE_SCENES[1]);
  const [green, setGreen] = useState(Math.round(greenAt(0)));
  const smoothGreen = useRef(greenAt(0));
  const cardBusy = useRef(false);
  const pendingNext = useRef(1);
  const pendingChapter = useRef<NatureChapter | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = new NatureMotion(reduced);
    const renderer = new NatureRenderer(canvas);
    renderer.setReduced(reduced);
    motionRef.current = motion;
    rendererRef.current = renderer;

    let running = false;
    let interactive = false;
    let last = performance.now();
    let raf = 0;
    let dragging = false;
    let lastY = 0;

    // Hold still on first frame until the branded intro finishes
    motion.paused = true;
    motion.speed = 0;
    motion.drift = 0;

    const hideHint = () => {
      if (hintHidden.current) return;
      hintHidden.current = true;
      setHintGone(true);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!interactive) return;
      hideHint();
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;
      if (e.deltaMode === 2) dy *= window.innerHeight;
      dy = Math.max(-240, Math.min(240, dy));
      motion.push(dy * 0.002);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !interactive) return;
      dragging = true;
      lastY = e.clientY;
      canvas.classList.add('is-dragging');
      canvas.setPointerCapture(e.pointerId);
      hideHint();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging || !interactive) return;
      const dy = e.clientY - lastY;
      lastY = e.clientY;
      motion.push(-dy * 0.0075);
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      canvas.classList.remove('is-dragging');
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || !interactive) return;
      hideHint();
      if (e.code === 'ArrowDown' || e.code === 'PageDown') {
        e.preventDefault();
        motion.push(0.85);
      } else if (e.code === 'ArrowUp' || e.code === 'PageUp') {
        e.preventDefault();
        motion.push(-0.85);
      } else if (e.code === 'Space') {
        e.preventDefault();
        motion.togglePause();
      }
    };

    const transitionChapter = async (c: NatureChapter) => {
      pendingChapter.current = c;
      chapterRef.current = c;
      if (chapterBusy.current) return;
      chapterBusy.current = true;

      while (pendingChapter.current) {
        const nextChapter = pendingChapter.current;
        pendingChapter.current = null;
        setChapterAnim('is-out');
        await wait(780);
        setChapter(nextChapter);
        setChapterAnim('is-in');
        await wait(880);
        setChapterAnim('');
        if (!pendingChapter.current) break;
      }

      chapterBusy.current = false;
    };

    const swapCard = async (ni: number) => {
      pendingNext.current = ni;
      if (cardBusy.current) return;
      cardBusy.current = true;

      while (true) {
        const target = pendingNext.current;
        setCardAnim('is-out');
        await wait(280);
        setDisplayNext(NATURE_SCENES[target]);
        setCardAnim('is-in');
        await wait(420);
        setCardAnim('');
        if (pendingNext.current === target) break;
      }

      cardBusy.current = false;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (running) {
        motion.update(dt);
      }
      // Keep drawing the held first frame during intro, then live dive
      if (running || renderer.slots[0]?.ready) {
        renderer.draw(motion.T, dt);

        if (running && !motion.paused) {
          const dom = mod(Math.floor(motion.T), NATURE_COUNT);
          const ch = chapterForIndex(dom);
          if (ch.label !== chapterRef.current.label) {
            void transitionChapter(ch);
          }

          const ni = mod(dom + 1, NATURE_COUNT);
          if (ni !== pendingNext.current) {
            void swapCard(ni);
          }

          const target = greenAt(motion.T);
          smoothGreen.current += (target - smoothGreen.current) * 0.12;
          setGreen(Math.round(smoothGreen.current));
        }
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    const root = rootRef.current;
    root?.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKey);

    void (async () => {
      await renderer.preload((done, total) => {
        if (fillRef.current) fillRef.current.style.width = `${(done / total) * 100}%`;
      });

      // 1) Brand beat — logo + title held on the loader
      setReady(true);
      setPhase('brand');
      await wait(1700);

      // 2) Fade loader, reveal first scene still motionless
      running = true;
      setLoaderFading(true);
      await wait(1200);
      setLoaderDone(true);
      await wait(250);

      // 3) Bring in chapter / cards with staggered polish
      setPhase('ui');
      setChapterAnim('is-in');
      await wait(1000);
      setChapterAnim('');
      await wait(500);

      // 4) Soft-start the dive drift
      setPhase('live');
      interactive = true;
      if (!reduced) {
        motion.paused = false;
        motion.driftSign = 1;
        motion.drift = 0.018;
        motion.speed = 0.01;
        await wait(700);
        motion.drift = 0.032;
      } else {
        motion.paused = true;
      }
    })();

    return () => {
      cancelAnimationFrame(raf);
      root?.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const next = displayNext;

  return (
    <section
      ref={rootRef}
      className={`ndive${ready ? ' is-ready' : ''} is-${phase}`}
      aria-label="رحلة الجمعية نحو ليبيا منخفضة الكربون"
    >
      <canvas ref={canvasRef} className="ndive__canvas" aria-hidden="true" />

      <div className="ndive__ui">
        <div className="ndive__vig-top" />
        <div className="ndive__vig-bot" />

        <div className="ndive__ctas">
          <div className="ndive__ctas-right">
            <a className="ndive__link" href="/about">
              عن الجمعية
            </a>
            <a className="ndive__link" href="/conference">
              المؤتمر العلمي
            </a>
          </div>
          <div className="ndive__ctas-left">
            <a className="ndive__link" href="/activities">
              برامجنا
            </a>
            <a className="ndive__link" href="/contact">
              انضم إلينا
            </a>
          </div>
        </div>

        <div className="ndive__brand">
          <img
            className="ndive__logo"
            src="/logo-circular.png"
            alt=""
            width={72}
            height={72}
            decoding="async"
          />
          <div className="ndive__abbr">{site.abbr}</div>
          <h1 className="ndive__title">{site.nameAr}</h1>
          <div className="ndive__sub">{site.tagline}</div>
        </div>

        <div className={`ndive__chapter ${chapterAnim}`} aria-live="polite">
          <div className="ndive__rule" />
          <div className="ndive__label">
            <span key={chapter.label}>{chapter.label}</span>
          </div>
          <div className="ndive__headline">
            <div className="ndive__line">
              <span key={`a-${chapter.line1}`}>{chapter.line1}</span>
            </div>
            <div className="ndive__line">
              <span key={`b-${chapter.line2}`}>{chapter.line2}</span>
            </div>
          </div>
        </div>

        <div className="ndive__cards">
          <button
            type="button"
            className={`ndive__card ndive__card--next ${cardAnim}`}
            aria-label="الانتقال إلى المحور التالي للجمعية"
            onClick={() => {
              hintHidden.current = true;
              setHintGone(true);
              motionRef.current?.push(1.35);
            }}
          >
            <div className="ndive__card-copy">
              <div className="ndive__kicker">المحور التالي</div>
              <div className="ndive__card-title">{next.title}</div>
              <div className="ndive__card-line">{next.line}</div>
            </div>
            <img className="ndive__thumb" src={next.src} alt="" width={88} height={68} />
            <span className="ndive__arrow" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M8 5H2M5 2L2 5l3 3"
                  stroke="#fff"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          <div className="ndive__card ndive__card--meter">
            <div className="ndive__meter-num">
              {green}
              <span className="ndive__meter-unit">%</span>
            </div>
            <div className="ndive__meter-sub">مؤشر التحول المستدام</div>
          </div>
        </div>

        <div className="ndive__explore">
          <button
            type="button"
            className="ndive__explore-btn"
            onClick={() => {
              document.getElementById('after-dive')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            اكتشف رسالة الجمعية
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M7 2v9M3.5 7.5 7 11l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className={`ndive__hint${hintGone ? ' is-hidden' : ''}`}>
          <div className="ndive__mouse">
            <div className="ndive__wheel" />
          </div>
          <div className="ndive__hint-text">مرّر لاستكشاف محاور الجمعية</div>
        </div>
      </div>

      {!loaderDone && (
        <div
          className={`ndive__loader${loaderFading ? ' is-done' : ''}${phase === 'brand' ? ' is-hold' : ''}`}
        >
          <div className="ndive__loader-inner">
            <img
              className="ndive__loader-logo"
              src="/logo-circular.png"
              alt=""
              width={120}
              height={120}
              decoding="async"
            />
            <div className="ndive__loader-mark">{site.abbr}</div>
            <div className="ndive__loader-title">{site.nameAr}</div>
            <div className="ndive__loader-tag">{site.tagline}</div>
            <div className="ndive__bar">
              <div ref={fillRef} className="ndive__fill" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
