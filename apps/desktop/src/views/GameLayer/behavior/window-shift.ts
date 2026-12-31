/* @layer renderer-components @kind logic */
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import { FRAME_COLUMNS, FRAME_ROWS, LOW_ROWS, WINDOW_DOTS } from './handheld-window.constants';
import type { WindowShift, WindowShiftParams } from './handheld-window.type';

const alongAxis = (start: number, window: number, frame: number, edge: 'start' | 'end' | 'middle'): number => {
  if (edge === 'start') return -start;
  if (edge === 'end') return frame - start - window;
  return frame / 2 - start - window / 2;
};

const edgeOf = (align: string, start: string, end: string): 'start' | 'end' | 'middle' => {
  if (align === start) return 'start';
  return align === end ? 'end' : 'middle';
};

const windowShift = ({ at, bufSize, align, dot }: WindowShiftParams): WindowShift => {
  const columns = bufSize.w / BUFFER_OVERSAMPLE, rows = bufSize.h / BUFFER_OVERSAMPLE;
  const left = (columns - FRAME_COLUMNS) / 2 + at.x;
  const above = rows > FRAME_ROWS + LOW_ROWS ? (rows - FRAME_ROWS) / 2 : 0;
  return {
    left: -left * dot.w,
    top: -(above + at.y) * dot.h,
    x: alongAxis(left, WINDOW_DOTS.w, columns, edgeOf(align, 'left', 'right')) * dot.w,
    y: alongAxis(above + at.y, WINDOW_DOTS.h, rows, edgeOf(align, 'top', 'bottom')) * dot.h,
  };
};

export { windowShift };
