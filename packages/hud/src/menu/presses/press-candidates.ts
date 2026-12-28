/* @layer shared-hud @kind logic */
import { ENTRY_NUMBERS, ITEM_PREFIX } from '../menu.constants';
import { LEAVE_PANEL } from '../panels/panels.constants';
import { withPrefix } from '../with-prefix';
import type { HudMenuScope } from '../menu-data.type';
import type { HudPage, HudPanel } from '../../types/hud-menu';
import type { MenuMoment, PressCandidate } from '../moment.type';

const stepLevel = (page: HudPage | undefined, depth: number): number => (
  page ? depth + (page.pages?.length ? 1 : 0) : 0
);

const nodeScope = ({ scope, located }: MenuMoment): HudMenuScope => ({
  numbers: {
    ...scope.numbers, ...(located?.entry ? ENTRY_NUMBERS : {}), ...located?.numbers, focused: 1,
  },
  texts: { ...scope.texts, ...withPrefix(located?.entry?.texts ?? {}, `${ITEM_PREFIX}.`) },
});

const pagePresses = ({ chain, scope }: MenuMoment): PressCandidate[] => chain
  .map((page, at) => (page.presses ?? []).map((press) => ({ press, level: stepLevel(page, at), scope })))
  .reverse()
  .flat();

const panelPresses = ({ presses = [] }: HudPanel, { scope }: MenuMoment): PressCandidate[] => (
  [...presses, LEAVE_PANEL].map((press) => ({ press, level: 0, scope }))
);

const pressCandidates = (moment: MenuMoment): PressCandidate[] => {
  const { menu, chain, located, scope, panel } = moment;
  const depth = (located?.level ?? 0) - 1;
  const own = located?.node.focus?.presses ?? [];
  const inner = own.length > 0 ? nodeScope(moment) : scope;
  const onNode = own.map((press) => ({ press, level: stepLevel(chain[depth], depth), scope: inner }));
  const around = panel ? panelPresses(panel, moment) : pagePresses(moment);
  return [...onNode, ...around, ...menu.presses.map((press) => ({ press, level: 0, scope }))];
};

export { pressCandidates };
