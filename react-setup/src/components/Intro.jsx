import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

// 5×7 pixel-art font for each letter
const PIXEL = {
  R: [[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,1,0,0],[1,0,0,1,0],[1,0,0,0,1]],
  O: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  U: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  T: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  I: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1]],
  N: [[1,0,0,0,1],[1,1,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  E: [[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]],
  X: [[1,0,0,0,1],[0,1,0,1,0],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[0,1,0,1,0],[1,0,0,0,1]],
};

const WORD        = 'ROUTINEX';
const LETTER_COLS = 5;   // pixel columns per letter
const LETTER_ROWS = 7;   // pixel rows per letter
const NUM_LETTERS = WORD.length; // 8

const Intro = ({ onComplete }) => {
  const canvasRef  = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const canvas  = canvasRef.current;
    const overlay = overlayRef.current;
    const ctx     = canvas.getContext('2d');

    const setupCanvas = () => {
      // ── Screen size ─────────────────────────────────────────────────
      // Use clientWidth to avoid scrollbar / visual-viewport issues on Android
      const W   = document.documentElement.clientWidth  || window.innerWidth;
      const H   = document.documentElement.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width        = Math.round(W * dpr);
      canvas.height       = Math.round(H * dpr);
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // ── Breakpoints ─────────────────────────────────────────────────
      const isSmallMobile = W <= 375;
      const isMobile      = W <  768;
      const isTablet      = W >= 768 && W < 1024;

      // ── Gap between letters in INTEGER pixel-grid columns ───────────
      // Keeping this an integer is critical — fractional gaps accumulate
      // rounding error across 8 letters and push the last letter off-screen.
      // Use 2 cols gap everywhere — this is what makes letters readable.
      const GAP = isSmallMobile ? 1 : 2;

      // ── Total grid columns for the whole word ───────────────────────
      // 8 letters × 5 cols  +  7 gaps × GAP cols
      const totalGridCols = NUM_LETTERS * LETTER_COLS + (NUM_LETTERS - 1) * GAP;

      // ── Horizontal padding (px each side) ───────────────────────────
      const hPad = isSmallMobile ? 4 : isMobile ? 8 : isTablet ? 20 : 40;

      // ── Cell size: largest integer that fits the word on screen ─────
      // Using Math.floor guarantees totalGridCols * CELL <= available width
      const available = W - hPad * 2;
      const CELL      = Math.max(3, Math.floor(available / totalGridCols));

      // ── Actual rendered pixel dimensions ────────────────────────────
      const wordW = totalGridCols * CELL;
      const wordH = LETTER_ROWS   * CELL;

      // ── Canvas origin (top-left of the word bounding box) ───────────
      // Math.round keeps it on a whole pixel — eliminates sub-pixel drift
      const ox = Math.round((W - wordW) / 2);
      const oy = Math.round((H - wordH) / 2);

      // ── Cube draw size ───────────────────────────────────────────────
      // Leave a 2px gap between cubes so individual pixels are visible.
      // On very small cells keep at least a 1px gap.
      const GAP_PX = CELL >= 6 ? 2 : 1;
      const CUBE   = Math.max(2, CELL - GAP_PX);

      // ── Build letter cubes ──────────────────────────────────────────
      // Each cube's target position (tx, ty) is computed with pure integers
      // so there is zero accumulated drift across the 8 letters.
      const letterCubes = [];

      WORD.split('').forEach((ch, ci) => {
        // Column offset for letter ci (in grid columns)
        const letterOffset = ci * (LETTER_COLS + GAP);

        PIXEL[ch].forEach((row, ri) => {
          row.forEach((val, col) => {
            if (val !== 1) return;

            letterCubes.push({
              // target: exact integer pixel position
              tx: ox + (letterOffset + col) * CELL,
              ty: oy + ri * CELL,

              // start: random scattered position
              x:   Math.random() * W,
              y:   Math.random() * H,
              rot: (Math.random() - 0.5) * Math.PI * 8,
              op:  0,
              sz:  CUBE,
              bright: Math.random() > 0.4,
            });
          });
        });
      });

      // ── Debris ──────────────────────────────────────────────────────
      const DEBRIS_COUNT = isSmallMobile ? 18 : isMobile ? 30 : isTablet ? 55 : 90;

      const debris = Array.from({ length: DEBRIS_COUNT }, () => ({
        x:       Math.random() * W,
        y:       -30 - Math.random() * H * 0.6,
        rot:     Math.random() * Math.PI * 2,
        op:      0,
        sz:      CUBE * (0.4 + Math.random() * 0.6),
        targetY: H * 0.3 + Math.random() * H * 0.5,
        exitY:   H + 100,
      }));

      // ── Draw loop ────────────────────────────────────────────────────
      let rafId;
      let globalGlow = 0;

      const draw = () => {
        ctx.clearRect(0, 0, W, H);

        // -- Debris cubes
        debris.forEach(d => {
          if (d.op < 0.01) return;
          ctx.save();
          ctx.globalAlpha = d.op;
          ctx.translate(d.x + d.sz * 0.5, d.y + d.sz * 0.5);
          ctx.rotate(d.rot);
          ctx.fillStyle   = '#0f172a';
          ctx.strokeStyle = 'rgba(56,189,248,0.15)';
          ctx.lineWidth   = 0.5;
          ctx.fillRect  (-d.sz / 2, -d.sz / 2, d.sz, d.sz);
          ctx.strokeRect(-d.sz / 2, -d.sz / 2, d.sz, d.sz);
          ctx.restore();
        });

        // -- Letter cubes
        letterCubes.forEach(c => {
          if (c.op < 0.01) return;
          ctx.save();
          ctx.globalAlpha = c.op;
          ctx.translate(c.x + c.sz * 0.5, c.y + c.sz * 0.5);
          ctx.rotate(c.rot);

          // Glow (skip on very small screens for performance)
          if (globalGlow > 0 && !isSmallMobile) {
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur  = (isMobile ? 6 : 16) * globalGlow * c.op;
          }

          // Cube fill — brighter palette for readability
          ctx.fillStyle = c.bright ? '#7dd3fc' : '#38bdf8';
          ctx.fillRect(-c.sz / 2, -c.sz / 2, c.sz, c.sz);

          // Dark inner border so each cube is distinct
          if (c.sz >= 4) {
            ctx.strokeStyle = 'rgba(0,0,0,0.45)';
            ctx.lineWidth   = 1;
            ctx.strokeRect(-c.sz / 2 + 0.5, -c.sz / 2 + 0.5, c.sz - 1, c.sz - 1);
          }

          // Top + left highlight bevel
          if (c.sz >= 5) {
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.fillRect(-c.sz / 2, -c.sz / 2, c.sz, 2);
            ctx.fillRect(-c.sz / 2, -c.sz / 2, 2, c.sz);
          }

          ctx.restore();
        });

        rafId = requestAnimationFrame(draw);
      };

      draw();

      // ── GSAP Timeline ─────────────────────────────────────────────────
      const tl  = gsap.timeline();
      const spd = isMobile ? 0.85 : 1; // mobile plays a touch faster

      // Phase 1 — debris falls in + cubes appear scattered
      debris.forEach((d, i) => {
        const t = i * (isMobile ? 0.005 : 0.008);
        tl.to(d, { op: 0.3 + Math.random() * 0.35, duration: 0.25 * spd, ease: 'none' }, t);
        tl.to(d, { y: d.targetY, rot: d.rot + Math.PI * (2 + Math.random() * 2), duration: 1.6 * spd, ease: 'power1.inOut' }, t);
      });

      letterCubes.forEach((c, i) => {
        tl.to(c, { op: 0.35 + Math.random() * 0.3, duration: 0.3 * spd, ease: 'none' }, 0.1 + i * 0.003);
      });

      // Phase 2 — debris exits, cubes snap into word
      debris.forEach((d, i) => {
        tl.to(d, { y: d.exitY, op: 0, rot: d.rot + Math.PI * 3, duration: 1.0 * spd, ease: 'power2.in' }, 0.9 + i * 0.004);
      });

      letterCubes.forEach((c, i) => {
        tl.to(c, { x: c.tx, y: c.ty, rot: 0, op: 1, duration: 0.85 * spd, ease: 'power4.inOut' }, 0.95 + i * 0.003);
      });

      // Glow pulse
      const glowProxy = { v: 0 };
      tl.to(glowProxy, { v: 1, duration: 0.4, ease: 'power2.out',    onUpdate() { globalGlow = glowProxy.v; } }, 2.1 * spd);
      tl.to(glowProxy, { v: 0, duration: 0.5, ease: 'power2.inOut',  onUpdate() { globalGlow = glowProxy.v; } }, 2.5 * spd);

      // Explosion — cubes fly outward from centre then fade
      letterCubes.forEach(c => {
        const angle = Math.atan2(c.ty - H / 2, c.tx - W / 2);
        const dist  = isMobile ? 120 + Math.random() * 160 : 280 + Math.random() * 350;
        tl.to(c, {
          x:   c.tx + Math.cos(angle) * dist,
          y:   c.ty + Math.sin(angle) * dist,
          rot: (Math.random() - 0.5) * Math.PI * 10,
          op:  0,
          duration: 0.6 * spd,
          ease: 'power3.in',
        }, (3.0 + Math.random() * 0.12) * spd);
      });

      // Fade overlay out → call onComplete
      tl.to(overlay, {
        opacity:  0,
        duration: 0.45,
        ease:     'power2.inOut',
        onComplete: () => {
          cancelAnimationFrame(rafId);
          onComplete?.();
        },
      }, 3.5 * spd);

      return { tl, rafId };
    };

    let animation = setupCanvas();

    // Debounced resize — safe on orientation change too
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        animation.tl.kill();
        cancelAnimationFrame(animation.rafId);
        animation = setupCanvas();
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    // orientationchange fires before innerWidth updates; resize fires after
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(resizeTimer);
      animation.tl.kill();
      cancelAnimationFrame(animation.rafId);
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      style={{
        position:   'fixed',
        inset:      0,
        zIndex:     100000,
        background: '#000',
        overflow:   'hidden',
        touchAction:'none',   // prevent iOS rubber-band scroll during animation
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
};

export default Intro;