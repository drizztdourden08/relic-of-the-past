/* @layer renderer-components @kind logic */
import { LEAN } from '../PictureSwipe.constants';

const edgeSteps = (edge: number, { width, height }: { width: number; height: number }): string[] => {
  const columnAt = (row: number): number => Math.min(width, Math.max(0, Math.round(edge + LEAN * (height / 2 - row - 0.5))));
  const place = (column: number, row: number): string => `${(column / width) * 100}% ${(row / height) * 100}%`;
  const steps = [place(columnAt(0), 0)];
  for (let row = 1; row < height; row += 1) {
    const [above, here] = [columnAt(row - 1), columnAt(row)];
    if (above !== here) steps.push(place(above, row), place(here, row));
  }
  return [...steps, place(columnAt(height - 1), height)];
};

export { edgeSteps };
