/* @layer shared-together @kind logic */
import { HISTORY } from './enemies.constants';

const createVerdictBook = () => {
  const book = new Map<number, Map<string, { first: boolean; last: boolean }>>();
  let settled = { blows: 0, refused: 0 };

  const countIn = (page: Map<string, { first: boolean; last: boolean }> | undefined): { blows: number; refused: number } => ({
    blows: page?.size ?? 0,
    refused: [...(page?.values() ?? [])].filter(({ first, last }) => first && !last).length,
  });

  const settle = (frame: number): void => {
    const { blows, refused } = countIn(book.get(frame));
    settled = { blows: settled.blows + blows, refused: settled.refused + refused };
    book.delete(frame);
  };

  return {
    note: (frame: number, name: string, isTaken: boolean): void => {
      const page = book.get(frame) ?? new Map<string, { first: boolean; last: boolean }>();
      page.set(name, { first: page.get(name)?.first ?? isTaken, last: isTaken });
      book.set(frame, page);
    },
    settle: (now: number): void => { [...book.keys()].filter((frame) => frame < now - HISTORY).forEach(settle); },
    counts: (): { blows: number; refused: number } => [...book.values()].map(countIn)
      .reduce((sum, { blows, refused }) => ({ blows: sum.blows + blows, refused: sum.refused + refused }), settled),
  };
};

export { createVerdictBook };
