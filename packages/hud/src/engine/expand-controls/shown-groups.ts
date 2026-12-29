/* @layer shared-hud @kind logic */
import type { HudControlsGroup, HudControlsSpec } from '../../types/hud-controls';
import type { Scope } from '../engine.type';
import type { ControlCross, ControlGroups } from './expand-controls.type';

const shownGroups = (groups: ControlGroups, { hide = 'more', only }: HudControlsSpec, scope: Scope): ControlGroups => {
  const isWanted = (group: HudControlsGroup): boolean => !only || only.includes(group);
  const isFilled = (slot: number): boolean => (scope[`slot_${slot}_filled`] ?? 0) !== 0;
  const crossOf = (group: 'face' | 'dpad'): ControlCross => {
    const { frame, held } = groups[group];
    return { frame, held: isWanted(group) ? held.filter(({ slot }) => hide !== 'all' || isFilled(slot)) : [] };
  };
  const others = (slots: readonly number[]): number[] => (
    isWanted('more') ? slots.filter((slot) => hide === 'none' || isFilled(slot)) : []
  );
  return {
    top: { left: others(groups.top.left), right: others(groups.top.right) },
    face: crossOf('face'),
    dpad: crossOf('dpad'),
    more: others(groups.more),
  };
};

export { shownGroups };
