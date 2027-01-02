/* @layer tests @kind test */
import { describe, expect, it } from 'vitest';
import { buildFillWorld, fillOptionsFromSnapshot } from '@rotp/randomizer';
import { getCheck } from '@rotp/game-data';

const fill = (values: Record<string, boolean>) => buildFillWorld(fillOptionsFromSnapshot(
  { schema: 'ap-options-v2', values }, {},
));

describe('Kakariko Painting', () => {
  it('adds one reachable village location and one filler only for seeds with the option enabled', { tags: ['standard'] }, () => {
    const legacy = fill({});
    const off = fill({ kakariko_painting: false });
    const on = fill({ kakariko_painting: true });
    const key = 'check-669';
    expect(legacy.world.locationsByKey.has(key)).toBe(false);
    expect(off.world.locationsByKey.has(key)).toBe(false);
    expect(on.world.locationsByKey.get(key)?.region).toBe('region-068');
    expect(on.world.locationsByKey.size).toBe(off.world.locationsByKey.size + 1);
    expect(on.pool.pool.length).toBe(off.pool.pool.length + 1);
    expect(getCheck(key).gameId).toEqual({ bufferIndex: 25, mask: 0x20 });
  });
});
