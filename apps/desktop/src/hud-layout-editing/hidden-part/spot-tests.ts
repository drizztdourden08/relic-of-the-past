/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import { layoutRootsOf } from '../layout-roots';
import { gateTests } from './gate-tests';
import type { GateTest, PartSpot } from './hidden-part.type';

const spotTests = (layout: HudLayout, { screen, element }: PartSpot): readonly GateTest[] => {
  const root = layoutRootsOf(layout).find(({ key }) => key === screen)?.node;
  return (root && gateTests(root, element)) ?? [];
};

export { spotTests };
