/* @layer renderer-components @kind component */
import { useLayoutEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Canvas } from '@drizztdourden08/tessera/primitives';
import { drawPartSide } from '../behavior/draw-part-side';
import { sideFrame } from '../behavior/side-frame';
import type { PartSideProps } from './PartSide.type';

const PartSide = ({ part, onFront }: PartSideProps) => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const watch = new ResizeObserver(() => drawPartSide(canvas, part));
    watch.observe(canvas);
    return () => watch.disconnect();
  }, [part]);

  const drag = (event: PointerEvent<HTMLCanvasElement>): void => {
    if (event.buttons !== 1) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const { ground, scale } = sideFrame(part, rect);
    const up = (ground - (event.clientY - rect.top)) / scale;
    onFront(Math.max(0, Math.min(part.height - 1, Math.round(up - part.lift))));
  };

  return (
    <Canvas ref={ref} className="light-studio__side" role="img" aria-label={t('light-studio:part.side')} onPointerDown={drag} onPointerMove={drag} />
  );
};

export { PartSide };
