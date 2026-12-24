/* @layer test @kind test */
import { describe, expect, it } from 'vitest';
import { layoutHud, placedById, layoutById, validateLayout } from '@rotp/hud';
import type { HudLayout, HudNode } from '@rotp/hud';

const VIEW = { w: 398, h: 224 };
const SCOPE = {
  life_max: 160, life_current: 96, magic_max: 128, magic_current: 64, half_magic: 1,
  armor: 1, arrow_current: 12, arrow_max: 30, bomb_current: 7, bomb_max: 10,
  key_current: 3, rupee_current: 245, rupee_max: 999, silver_arrows: 1, slot_count: 8,
};

const near = (value: number): number => expect.closeTo(value, 5) as number;

describe('the shipped HUD keeps its corners and its button shapes', { tags: ['critical'] }, () => {
  const placed = layoutHud(layoutById('default') as HudLayout, VIEW, { scope: SCOPE, hearts: 20 });
  const rect = (id: string) => placedById(placed, id)?.rect;

  it('puts the screen at exactly the view and the three bands at their corners', () => {
    expect(rect('screen')).toEqual({ x: 0, y: 0, w: 398, h: 224 });
    expect(rect('vitals')).toEqual({ x: 8, y: 6, w: 70, h: 21 });
    expect(rect('counts')).toEqual({ x: 8, y: near(208.8), w: near(105), h: near(11.2) });
    expect(rect('buttons')).toEqual({ x: 337, y: 6, w: 55, h: 47 });
  });

  it('keeps the face cluster a diamond, letter over item over plate, not a flattened row', () => {
    expect(rect('face-group')).toEqual({ x: 359, y: 20, w: 33, h: 33 });
    expect(rect('slot-1')).toEqual({ x: 369, y: 20, w: 13, h: 13 });
    expect(rect('slot-2')).toEqual({ x: 359, y: 30, w: 13, h: 13 });
    expect(rect('slot-3')).toEqual({ x: 379, y: 30, w: 13, h: 13 });
    expect(rect('slot-4')).toEqual({ x: 369, y: 40, w: 13, h: 13 });
    expect(rect('slot-4-item')).toEqual({ x: 372.5, y: 43.5, w: 8, h: 8 });
    expect(rect('slot-4-cap')).toEqual({ x: 369, y: 40, w: 6, h: 6 });
    const ids = placed.map((node) => node.id);
    expect(ids.indexOf('slot-4-item')).toBeGreaterThan(ids.indexOf('slot-4-plate'));
    expect(ids.indexOf('slot-4-cap')).toBeGreaterThan(ids.indexOf('slot-4-item'));
  });

  it('keeps the d-pad cross centred in its satellites, in a layout that draws one', () => {
    const cornered = layoutHud(layoutById('bottom-right') as HudLayout, VIEW, { scope: SCOPE, hearts: 20 });
    expect(placedById(cornered, 'dpad-group')?.rect).toEqual({ x: 338, y: 144, w: 52, h: 52 });
    expect(placedById(cornered, 'dpad-glyph')?.rect).toEqual({ x: 354, y: 160, w: 20, h: 20 });
  });
});

describe('the countdown (§62) joins every built-in without moving a pixel', { tags: ['critical'] }, () => {
  const VIEWS = [VIEW, { w: 256, h: 224 }, { w: 399, h: 224 }, { w: 512, h: 448 }];
  const COUNTING = { ...SCOPE, countdown_active: 1, countdown_seconds: 18, countdown_frames: 40 };
  const without = (doc: HudLayout): HudLayout =>
    ({ ...doc, screen: { ...doc.screen, children: doc.screen.children.filter((c) => c.id !== 'countdown') } });

  it.each(['default', 'compact', 'bottom-right'])('%s: every other node is where it was, counting or not', (id) => {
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

  it.each(['default', 'compact', 'bottom-right'])('%s: the pie sits where HudView draws it, and only while counting', (id) => {
    const doc = layoutById(id) as HudLayout;
    expect(placedById(layoutHud(doc, VIEW, { scope: COUNTING }), 'countdown')?.rect)
      .toEqual({ x: 177, y: 168, w: 44, h: 44 });
    expect(placedById(layoutHud(doc, { w: 512, h: 448 }, { scope: COUNTING }), 'countdown')?.rect)
      .toEqual({ x: 234, y: 392, w: 44, h: 44 });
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
