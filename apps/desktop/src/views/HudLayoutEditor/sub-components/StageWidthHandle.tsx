/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { MAX_PREVIEW_WIDTH, MIN_PREVIEW_WIDTH, WIDTH_STEP, WIDTH_STRIDE } from '@app/hud-layout-editing/preview';
import { useWindowDrag } from '@app/hud-layout-editing/useWindowDrag';
import type { KeyboardEvent, PointerEvent } from 'react';
import type { StageWidthHandleProps } from './StageWidthHandle.type';
import { useT } from '@drizztdourden08/brock-react';

const StageWidthHandle = (props: StageWidthHandleProps) => {
  const t = useT();
  const { view, frame, onResize } = props;
  const from = useRef({ width: view.w, scale: frame.scale });
  const begin = useWindowDrag((travel) => onResize(from.current.width + (2 * travel.x) / from.current.scale));

  const grab = (event: PointerEvent): void => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    from.current = { width: view.w, scale: frame.scale };
    begin(event);
  };

  const nudge = (event: KeyboardEvent): void => {
    const direction = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft');
    if (direction === 0) return;
    event.preventDefault();
    event.stopPropagation();
    onResize(view.w + direction * (event.shiftKey ? WIDTH_STRIDE : WIDTH_STEP));
  };

  return (
    <Box
      className="hud-width-handle"
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={t('hud-editor:preview.width-handle')}
      aria-valuenow={view.w}
      aria-valuemin={MIN_PREVIEW_WIDTH}
      aria-valuemax={MAX_PREVIEW_WIDTH}
      title={t('hud-editor:preview.width-handle')}
      style={{ left: frame.origin.x + view.w * frame.scale, top: frame.origin.y, height: view.h * frame.scale }}
      onPointerDown={grab}
      onKeyDown={nudge}
    />
  );
};

export { StageWidthHandle };
