/* @layer shared-hud @kind logic */
import { entryAt } from '../../engine/menu-pass';
import { OFF } from '../layout/focusables-of.constants';
import type { PlacedNode } from '../../engine/engine.type';
import type { HudMenuPress } from '../../types/hud-interact';
import type { HudMenu, HudPage } from '../../types/hud-menu';
import type { HudContainer } from '../../types/hud-node';
import type { HudMenuTarget } from '../menu-state.type';
import type { HudTouchTarget, TouchArea } from './touch-target.type';

const pageRoots = (pages: readonly HudPage[]): HudContainer[] =>
  pages.flatMap(({ root, pages: inner = [] }) => [...(root ? [root] : []), ...pageRoots(inner)]);

const entryOf = ({ shell, pages, panels = [] }: HudMenu, id: string): HudMenuTarget | null => {
  if (!id.includes('#')) return null;
  const roots = [shell, ...pageRoots(pages), ...panels.map(({ root }) => root)];
  return roots.reduce<HudMenuTarget | null>((found, root) => found ?? entryAt(root, id), null);
};

const listTarget = (menu: HudMenu, id: string): HudTouchTarget | null => {
  const found = entryOf(menu, id);
  if (found?.list === 'pages') return { kind: 'page', to: found.entry };
  return found?.list === 'hints' && found.entry !== 'slot-any' ? { kind: 'press', on: found.entry as HudMenuPress } : null;
};

const elementTarget = ({ node }: PlacedNode): HudTouchTarget | null => {
  if (node.kind === 'container') return null;
  const { element } = node;
  if (element.type === 'slot' && typeof element.index === 'number') return { kind: 'slot', slot: element.index };
  return element.type === 'glyph' && element.press ? { kind: 'press', on: element.press } : null;
};

const targetOf = (menu: HudMenu, placed: PlacedNode): HudTouchTarget | null => {
  const { node, id } = placed;
  if (node.focus && node.focus.when !== OFF) return { kind: 'node', at: id };
  return listTarget(menu, id) ?? elementTarget(placed);
};

const touchAreas = (menu: HudMenu, placed: readonly PlacedNode[]): TouchArea[] => placed.flatMap((one) => {
  const target = targetOf(menu, one);
  return target ? [{ rect: one.rect, target }] : [];
});

export { touchAreas };
