/* @layer renderer-hud @kind logic */
import { touchTargetAt } from '@rotp/hud';
import { LINE_KINDS } from '../FileSelectView.constants';
import type { FilesPointerInput, ScreenPoint } from '../FileSelectView.type';

const lineAt = ({ files, placed, scale, open }: FilesPointerInput, box: DOMRect, { clientX, clientY }: ScreenPoint, reach: number): string | null => {
  if (!open) return null;
  const point = { x: (clientX - box.left) / scale, y: (clientY - box.top) / scale };
  const target = touchTargetAt({ menu: files, placed, point, kinds: LINE_KINDS, reach });
  return target?.kind === 'node' ? target.at : null;
};

export { lineAt };
