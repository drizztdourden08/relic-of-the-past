/* @layer renderer-app @kind logic */
import type { HudContainer, HudLayout } from '@rotp/hud';
import { alone } from './alone';
import { smallestHolder } from './smallest-holder';

const minimapScreen = ({ screen }: HudLayout): HudContainer | null => {
  const node = smallestHolder(screen, [
    (spec) => spec.type === 'map' && spec.view === 'around', (spec) => spec.type === 'text' && JSON.stringify(spec.value).includes('place_name'),
  ]);
  return node && alone(node);
};

export { minimapScreen };
