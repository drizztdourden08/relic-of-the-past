/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasPlace } from './atlas-graph.type';
import type { NeedTable } from './need-table';

const BODY: readonly (readonly [row: number, column: number])[] = [[0, 0], [0, 1], [-1, 0], [-1, 1]];

const cellNeeds = (record: AtlasPlaceRecord, { nodes, span }: AtlasPlace, needs: NeedTable, need: Uint16Array): void => {
  for (const [name, cells] of record.asks ?? []) {
    for (const cell of cells) {
      const node = nodes[cell] ?? -1;
      if (node < 0) continue;
      const known = needs.names[need[node] ?? 0] ?? '';
      need[node] = needs.numberOf(known === '' ? [name] : [known, name]);
    }
  }
  for (const [name, floor, top, left, rows, columns] of record.things ?? []) {
    const number = needs.numberOf([name]);
    for (let row = top; row < top + rows; row += 1) {
      for (let column = left; column < left + columns; column += 1) {
        for (const [down, right] of BODY) {
          const [atRow, atColumn] = [row - down, column - right];
          if (atRow < 0 || atColumn < 0 || atRow >= span || atColumn >= span) continue;
          const node = nodes[(floor * span + atRow) * span + atColumn] ?? -1;
          if (node >= 0 && need[node] === 0) need[node] = number;
        }
      }
    }
  }
};

export { cellNeeds };
