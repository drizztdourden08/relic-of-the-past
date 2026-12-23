/* @layer renderer-hud @kind logic */
import { textColumns } from './text-columns';

const fittedSize = (text: string, size: number, fit: number | undefined): number => {
  if (fit === undefined) return size;
  return Math.min(size, Math.floor(fit / Math.max(1, textColumns(text))));
};

export { fittedSize };
