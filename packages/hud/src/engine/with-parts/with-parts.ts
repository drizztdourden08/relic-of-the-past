/* @layer shared-hud @kind logic */
import { placeParts } from './place-parts';
import { MAX_PART_USES } from './with-parts.constants';
import type { HudLayout } from '../../types/hud-layout';

const withParts = (layout: HudLayout): HudLayout => {
  const { parts, ...plain } = layout;
  if (!parts) return layout;
  return placeParts(plain, { parts, open: [], budget: { uses: MAX_PART_USES } }) as HudLayout;
};

export { withParts };
