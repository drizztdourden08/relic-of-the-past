/* @layer tests @kind test */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Core, ROOT } from '../story-events/core-harness';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';

const wasm = resolve(ROOT, 'apps/desktop/public/wasm/zelda3.js');
const pull = (core: Core, entrance: number): void => {
  expect(core.call('WasmDevTeleportRoom', 0x101, entrance, 128, 324, 0, 3)).toBe(0);
  core.frames(30);
  core.play([{ hold: ['Up'], frames: 55 }, { hold: ['A'], frames: 10 }, { hold: ['Down', 'A'], frames: 120 }]);
  core.frames(150);
};

describe.skipIf(!existsSync(wasm) || assetBlobPath() === undefined)('Painting pickup on the game core', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([false, true])('grants once, including after a reload (foreign item %s)', { tags: ['standard'] }, async (foreign) => {
    const core = await Core.load(wasm, 'painting');
    core.loadFixture('test-links-house');
    core.setGateWord(3, 1 << 20);
    core.setGateWord(5, foreign ? 1 << 26 : 0);
    const report = vi.fn();
    vi.stubGlobal('window', { __onOverrideFired: report });
    core.call('WasmSetPaintingGrantOverride', foreign ? 0xfe : 0x36, -1, 23);
    pull(core, 0x3f);
    expect(report).not.toHaveBeenCalled();
    pull(core, 0x3e);
    expect(report.mock.calls).toEqual([[23]]);
    expect(core.get16(0xf360)).toBe(foreign ? 0 : 20);
    const state = core.saveStateBytes(1);
    core.loadStateBytes(state);
    expect(core.get8(0xf412) & 0x20).toBe(0x20);
    pull(core, 0x3e);
    expect(report.mock.calls).toEqual([[23]]);
  });
});
