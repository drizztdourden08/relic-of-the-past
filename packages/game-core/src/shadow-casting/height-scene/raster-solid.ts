/* @layer bridge-wasm @kind logic */
import { FLAT_TOP, WALL_DROP } from './height-scene.constants';
import { bentNormal } from './bent-normal';
import type { ColumnProfile, PartColumn, PartPlace, SceneDraft } from './height-scene.type';
import { columnProfile } from './column-profile';
import { isOnCrown } from './is-on-crown';
import { partColumns } from './part-columns';
import { unitNormal } from './unit-normal';
import { writePlan } from './write-plan';
import { writeSurface } from './write-surface';

const slopeAt = (from: number, to: number): number => Math.max(-1, Math.min(1, (from - to) / 2));

const bottomTurn = (columns: readonly PartColumn[], at: number, own: PartColumn) =>
  unitNormal(slopeAt(columns[at - 1]?.bottom ?? own.bottom, columns[at + 1]?.bottom ?? own.bottom), 1, 0);

const rasterSolid = (draft: SceneDraft, place: PartPlace): void => {
  const columns = partColumns(place);
  const shifted = { ...place.part, x: place.x, y: place.y };
  const profiles = columns.map((column) => columnProfile(shifted, column));

  const drawColumn = (column: PartColumn, profile: ColumnProfile, at: number): void => {
    const left = profiles[at - 1] ?? profile, right = profiles[at + 1] ?? profile;
    const turn = bottomTurn(columns, at, column);
    const { back, depth, heightAt } = profile, foot = column.bottom + place.part.lift;
    const front = (from: number, to: number, footing: number): void => {
      for (let y = from; y <= to; y += 1) {
        const bent = place.part.edge ? bentNormal(turn, y - from) : turn;
        writeSurface(draft, place, { x: column.x, y, rise: footing - y, footing, ...bent });
      }
    };
    let last = Math.round(back - heightAt(0)) - 1;
    for (let row = 0; row < depth; row += 1) {
      const height = heightAt(row), footing = back + row, isInside = footing <= foot;
      const y = Math.round(footing - height);
      const isWall = heightAt(row - 1) - height > WALL_DROP;
      if (isWall) front(last + 1, y - 1, footing);
      const west = slopeAt(left.heightAt(row), right.heightAt(row));
      const south = slopeAt(heightAt(Math.max(0, row - 1)), heightAt(Math.min(depth - 1, row + 1)));
      const top = unitNormal(west, south, 1);
      for (let to = isWall ? y : Math.min(y, last + 1); to <= y; to += 1) {
        writeSurface(draft, place, { x: column.x, y: to, rise: height, footing, ...(isOnCrown(place, column.x, to) ? FLAT_TOP : top) });
      }
      if (isInside) writePlan(draft, place, { x: column.x, y: footing }, height);
      last = y;
    }
    front(last + 1, column.bottom, Math.min(foot, back + depth - 1));
  };

  for (const [at, column] of columns.entries()) {
    const profile = profiles[at];
    if (profile) drawColumn(column, profile, at);
  }
};

export { rasterSolid };
