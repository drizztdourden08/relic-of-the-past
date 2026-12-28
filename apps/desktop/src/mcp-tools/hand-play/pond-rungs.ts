/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { itemKeyName, priceLabelOf, virtualChecksOf, virtualLocationOf } from '@rotp/randomizer';
import { getSessionState } from '@app/game/randomizer-client';
import type { PondRungs } from './pond-rungs.type';
import { seedChecks } from './seed-checks/seed-checks';
import { stemOf } from './seed-checks/stem-of';

const pondRungs = (core: DevCore, checks: readonly CheckRecord[]): PondRungs => {
  const { placement } = getSessionState();
  const named = checks.filter(({ kind }) => kind === 'pond-slot');
  if (!placement || named.length === 0) return { opened: new Set(), rows: [] };
  const opened = new Set((seedChecks(core, placement) ?? []).flatMap(({ id, state }) => (state === 'opened' ? [id] : [])));
  const [first] = named;
  const stem = stemOf(first?.name ?? '');
  const later = virtualChecksOf(placement).filter(({ kind, name }) => kind === 'pond-slot' && stemOf(name) === stem);
  let isNext = named.every(({ id }) => opened.has(id));
  const rows = later.map(({ id, kind, name }, at) => {
    const location = virtualLocationOf(id);
    const item = placement.locations[location];
    const demand = placement.pondDemands[location];
    const isOpened = opened.has(id);
    const isTold = isOpened || isNext;
    isNext = isNext && isOpened;
    return {
      checkId: id,
      kind,
      name,
      apName: null,
      opened: isOpened,
      pond: {
        pondId: first?.pond?.pondId ?? stem,
        rung: named.length + at + 1,
        ladder: null,
        item: isOpened && item !== undefined ? itemKeyName(item) : null,
        demand: isTold && demand ? priceLabelOf(demand) : null,
      },
    };
  });
  return { opened, rows };
};

export { pondRungs };
