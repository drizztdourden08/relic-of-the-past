/* @layer shared-hud @kind logic */
import { entryAt } from '../../engine/menu-pass';
import { idsWithin } from '../../engine/menu-pass/ids-within';
import { OFF } from '../layout/focusables-of.constants';
import { ADDRESS_MARK } from '../moment/moment.constants';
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
  return element.type === 'glyph' && element.press ? { kind: 'press', on: element.tap ?? element.press } : null;
};

const mapButton = ({ node, id }: PlacedNode): HudTouchTarget | null => {
  const slot = Number(id.split(ADDRESS_MARK).at(-1));
  const takesItem = node.focus?.presses?.some(({ act }) => act.do === 'assign') ?? false;
  return takesItem && slot > 0 ? { kind: 'slot', slot } : null;
};

const roundIds =(placed: readonly PlacedNode[]): ReadonlySet<string> => new Set(placed.flatMap(({ node }) => (
  node.kind === 'container' && node.scroll?.startsWith('round') ? [...idsWithin(node)] : []
)));

const touchAreas = (menu: HudMenu, placed: readonly PlacedNode[]): TouchArea[] => {
  const round = roundIds(placed);
  const targetOf = (one: PlacedNode): HudTouchTarget | null => {
    const { node, id } = one;
    if (node.focus && node.focus.when !== OFF) return { kind: 'node', at: id, moves: round.has(id) };
    return listTarget(menu, id) ?? mapButton(one) ?? elementTarget(one);
  };
  return placed.flatMap((one) => {
    const target = targetOf(one);
    return target ? [{ rect: one.rect, target }] : [];
  });
};

export { touchAreas };
