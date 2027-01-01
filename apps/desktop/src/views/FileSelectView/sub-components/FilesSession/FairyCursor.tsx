/* @layer renderer-hud @kind component */
import { useEffect, useLayoutEffect, useRef } from 'react';
import { HudLayerCanvas } from '@app/primitives/HudLayerCanvas';
import type { FairyProps, Mote } from './FairyCursor.type';
import { drawDust } from './fairy-paint';
import { drawOrb } from './draw-orb';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useReducedMotion } from '../../../../compounds/HudNodeRenderer';

const FairyCursor = ({ rect, pictures, scale, paused }: FairyProps) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(rect);
  const glowing = useFileSelectStore(s => s.glowingFileFairy);
  const reduced = useReducedMotion();
  useLayoutEffect(() => { target.current = rect; }, [rect]);
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx || paused) return;
    const frames = [pictures.fairyUp, pictures.fairyDown].map(src => {
      const image = new Image();
      if (src) image.src = src;
      return image;
    });
    const motes: Mote[] = [];
    const extent = 96, ratio = Math.min(3, scale * window.devicePixelRatio);
    el.width = el.height = Math.max(1, Math.ceil(extent * ratio));
    el.style.width = el.style.height = `${extent * scale}px`;
    el.style.pointerEvents = 'none';
    ctx.scale(el.width / extent, el.height / extent);
    let x = target.current.x + target.current.w / 2, y = target.current.y + target.current.h / 2;
    let last = 0, age = 0, emitted = 0, raf = 0;
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      age += reduced ? 0 : dt;
      const box = target.current, follow = reduced ? 1 : 1 - Math.exp(-16 * dt);
      const dx = box.x + box.w / 2 - x, dy = box.y + box.h / 2 - y;
      x += dx * follow;
      y += dy * follow;
      const fx = x + Math.sin(age * 1.9) * 3 + Math.sin(age * 3.7), fy = y + Math.sin(age * 2.8) * 2;
      el.style.transform = `translate(${(fx - extent / 2) * scale}px, ${(fy - extent / 2) * scale}px)`;
      ctx.clearRect(0, 0, extent, extent);
      ctx.save();
      ctx.translate(extent / 2, extent / 2);
      emitted += reduced ? 0 : dt;
      if (emitted >= 0.075) {
        emitted %= 0.075;
        motes.push({ x: fx, y: fy + box.h * 0.15, vx: (Math.random() - 0.5) * 13, vy: 5 + Math.random() * 9, life: 1 });
      }
      drawDust(ctx, motes, dt, { fx, fy, glowing });
      ctx.globalAlpha = 1;
      ctx.rotate(Math.sin(age * 2.4) * 0.14 + Math.max(-0.35, Math.min(0.35, dy * 0.014)));
      const image = frames[Math.floor(age * 8) % 2];
      if (!glowing && image?.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(image, -box.w / 2, -box.h / 2, box.w, box.h);
      } else {
        drawOrb(ctx, box.w, age);
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };
    draw(performance.now());
    return () => cancelAnimationFrame(raf);
  }, [glowing, paused, pictures.fairyUp, pictures.fairyDown, reduced, scale]);
  return <HudLayerCanvas surface={canvas} width={96 * scale} height={96 * scale} />;
};
export { FairyCursor };
