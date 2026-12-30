/* @layer test @kind test */
import { describe, expect, it } from 'vitest';
import { layoutHud, placedById, layoutById, validateLayout } from '@rotp/hud';
import type { HudLayout, HudNode, Rect } from '@rotp/hud';

const VIEW = { w: 398, h: 224 };
const SCOPE = {
  life_max: 160, life_current: 96, magic_max: 128, magic_current: 64, half_magic: 1,
  armor: 1, arrow_current: 12, arrow_max: 30, bomb_current: 7, bomb_max: 10,
  key_current: 3, rupee_current: 245, rupee_max: 999, silver_arrows: 1, slot_count: 8, button_size: 100,
};

const near = (value: number): number => expect.closeTo(value, 5) as number;

const BLOCK = { scale: 0.68, wide: 49, top: 10, right: 8.2 };

const inBlock = (x: number, y: number, w: number, h: number): Rect => ({
  x: near(VIEW.w - BLOCK.right - BLOCK.wide * BLOCK.scale + x * BLOCK.scale), y: near(BLOCK.top + y * BLOCK.scale),
  w: near(w * BLOCK.scale), h: near(h * BLOCK.scale),
});

describe('the shipped HUD keeps its corners and its button shapes', { tags: ['critical'] }, () => {
  const placed = layoutHud(layoutById('default') as HudLayout, VIEW, { scope: { ...SCOPE, slot_4_filled: 1 }, hearts: 20 });
  const rect = (id: string) => placedById(placed, id)?.rect;

  it('puts the screen at exactly the view and the three bands at their corners', () => {
    expect(rect('screen')).toEqual({ x: 0, y: 0, w: 398, h: 224 });
    expect(rect('vitals')).toEqual({ x: 8, y: 6, w: near(71.111), h: near(21.889) });
    expect(rect('counts')).toEqual({ x: 8, y: near(208.8), w: near(95.788), h: near(11.2) });
    expect(rect('buttons')).toEqual(inBlock(0, 0, 49, 105.5));
  });

  it('keeps the magic bar as wide as ten hearts', () => {
    expect(rect('magic')?.w).toBeCloseTo(rect('hearts')?.w ?? 0, 5);
  });

  it('keeps the face cluster a diamond, with the item on its button, not a flattened row', () => {
    expect(rect('controls.face')).toEqual(inBlock(4, 0, 45, 45));
    expect(rect('control#1')).toEqual(inBlock(18.5, 0, 16, 16));
    expect(rect('control#2')).toEqual(inBlock(4, 14.5, 16, 16));
    expect(rect('control#3')).toEqual(inBlock(33, 14.5, 16, 16));
    expect(rect('control#4')).toEqual(inBlock(18.5, 29, 16, 16));
    expect(rect('control-item#4')).toEqual(inBlock(19.389, 39.489, 14.222, 14.222));
    expect(rect('control-letter#4')).toEqual(inBlock(15.83333, 26.33333, 21.33333, 21.33333));
    const ids = placed.map((node) => node.id);
    expect(ids.indexOf('control-item#4')).toBeGreaterThan(ids.indexOf('control-letter#4'));
  });

  it('puts the d-pad cross under the middle of the face buttons, which stay where they are', () => {
    expect(rect('controls.dpad')).toEqual(inBlock(2, 56.5, 49, 49));
    expect(rect('control#5')).toEqual(inBlock(18.5, 56.5, 16, 16));
    expect(rect('control#8')).toEqual(inBlock(18.5, 89.5, 16, 16));
  });
});

describe('the countdown (§62) joins every built-in without moving a pixel', { tags: ['critical'] }, () => {
  const VIEWS = [VIEW, { w: 256, h: 224 }, { w: 399, h: 224 }, { w: 512, h: 448 }];
  const COUNTING = { ...SCOPE, countdown_active: 1, countdown_seconds: 18, countdown_frames: 40 };
  const without = (doc: HudLayout): HudLayout =>
    ({ ...doc, screen: { ...doc.screen, children: doc.screen.children.filter((c) => c.id !== 'countdown') } });

  it.each(['default', 'compact'])('%s: every other node is where it was, counting or not', (id) => {
    const doc = layoutById(id) as HudLayout;
    for (const view of VIEWS) {
      for (const scope of [SCOPE, COUNTING]) {
        const before = layoutHud(without(doc), view, { scope, hearts: 20 });
        const after = layoutHud(doc, view, { scope, hearts: 20 }).filter((node) => node.id !== 'countdown');
        expect(after.map((n) => [n.id, n.rect, n.scale, n.opacity, n.dimmed]))
          .toEqual(before.map((n) => [n.id, n.rect, n.scale, n.opacity, n.dimmed]));
      }
    }
  });

  it.each(['default', 'compact'])('%s: the pie sits where HudView draws it, and only while counting', (id) => {
    const doc = layoutById(id) as HudLayout;
    expect(placedById(layoutHud(doc, VIEW, { scope: COUNTING }), 'countdown')?.rect)
      .toEqual({ x: near(177), y: 168, w: 44, h: 44 });
    expect(placedById(layoutHud(doc, { w: 512, h: 448 }, { scope: COUNTING }), 'countdown')?.rect)
      .toEqual({ x: near(234), y: 392, w: 44, h: 44 });
    expect(placedById(layoutHud(doc, VIEW, { scope: SCOPE }), 'countdown')).toBeUndefined();
  });
});

describe('overlap is explicit, and only auto-flow avoids it', { tags: ['critical'] }, () => {
  const box = (id: string, place: unknown, extra: Partial<HudNode> = {}): HudNode => ({
    kind: 'container', id, direction: 'row', children: [], place, size: { w: { px: 20 }, h: { px: 20 } }, ...extra,
  } as HudNode);

  const gridDoc = (children: HudNode[]): HudLayout => ({
    id: 'g',
    name: 'g',
    builtIn: false,
    screen: {
      kind: 'container', id: 'screen', layout: 'grid', columns: ['auto', 'fill', 'auto'],
      rows: ['auto', 'fill', 'auto'], justifyItems: 'start', alignItems: 'start', children,
    },
  });

  it('lets two children of the SCREEN share a cell, the way two regions could share a corner', () => {
    const doc = gridDoc([
      box('a', { column: 1, row: 1 }),
      box('b', { column: 1, row: 1 }, { margin: { left: 4, top: 4 } }),
    ]);
    const placed = layoutHud(doc, VIEW, {});
    expect(placedById(placed, 'a')?.rect).toMatchObject({ x: 0, y: 0 });
    expect(placedById(placed, 'b')?.rect).toMatchObject({ x: 4, y: 4 });
  });

  it('still makes auto-flow skip a cell an explicit placement claimed', () => {
    const doc = gridDoc([box('claimed', { column: 1, row: 1 }), box('auto', undefined)]);
    const placed = layoutHud(doc, VIEW, {});
    expect(placedById(placed, 'auto')?.rect.x).toBe(20);
  });

  it('paints co-placed children in `order`, then document order', () => {
    const at = { column: 1, row: 1 };
    const doc = gridDoc([box('first', at), box('second', at, { order: -1 })]);
    const ids = layoutHud(doc, VIEW, {}).map((node) => node.id);
    expect(ids.indexOf('second')).toBeLessThan(ids.indexOf('first'));
  });
});

describe('the screen keeps the lock that is about its rectangle, and loses the one that was not', { tags: ['critical'] }, () => {
  const screenWith = (extra: Record<string, unknown>) => validateLayout({
    id: 't',
    name: 't',
    builtIn: false,
    screen: {
      kind: 'container', id: 'screen', layout: 'grid', columns: ['auto'], children: [], ...extra,
    },
  });

  it('still refuses a size, a margin and a scale on the screen', () => {
    expect(screenWith({ size: { w: { px: 100 } } }).doc).toBeNull();
    expect(screenWith({ margin: { top: 4 } }).doc).toBeNull();
    expect(screenWith({ scale: 2 }).doc).toBeNull();
  });

  it('accepts the screen naming its own engine, columns and rows (§42 over §38.4)', () => {
    expect(screenWith({ columns: ['auto', 'fill', { px: 40 }], rows: [{ pct: 50 }, 'fill'] }).errors).toEqual([]);
    expect(validateLayout({
      id: 't', name: 't', builtIn: false,
      screen: { kind: 'container', id: 'screen', direction: 'column', children: [] },
    }).errors).toEqual([]);
  });
});
