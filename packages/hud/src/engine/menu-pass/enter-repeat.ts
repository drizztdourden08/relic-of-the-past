/* @layer shared-hud @kind logic */
import { idsWithin } from './ids-within';
import type { HudNode } from '../../types/hud-node';
import type { MenuPass } from '../expand.type';

const enterRepeat = (pass: MenuPass, child: HudNode, key: string): MenuPass => {
  const suffix = `#${key}${pass.suffix}`;
  return { ...pass, suffix, repeats: [{ ids: idsWithin(child), suffix }, ...pass.repeats] };
};

export { enterRepeat };
