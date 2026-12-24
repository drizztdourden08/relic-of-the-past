/* @layer renderer-components @kind logic */
import type { SideGap, SideGapInput } from './stage-view.type';

const sideGaps = (input: SideGapInput): SideGap[] => {
  const { rect, host } = input;
  const midX = rect.x + rect.w / 2;
  const midY = rect.y + rect.h / 2;
  const right = host.x + host.w - (rect.x + rect.w);
  const bottom = host.y + host.h - (rect.y + rect.h);
  const all: SideGap[] = [
    { side: 'left', size: rect.x - host.x, line: { x: host.x, y: midY, w: rect.x - host.x, h: 0 } },
    { side: 'right', size: right, line: { x: rect.x + rect.w, y: midY, w: right, h: 0 } },
    { side: 'top', size: rect.y - host.y, line: { x: midX, y: host.y, w: 0, h: rect.y - host.y } },
    { side: 'bottom', size: bottom, line: { x: midX, y: rect.y + rect.h, w: 0, h: bottom } },
  ];
  return all.filter((gap) => gap.size > 0);
};

export { sideGaps };
