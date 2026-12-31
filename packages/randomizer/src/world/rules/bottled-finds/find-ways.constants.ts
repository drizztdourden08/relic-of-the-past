/* @layer shared-game @kind constants */
import { ITEM } from '../../item-ids';
import { REGION } from '../../region-ids.constants';
import { all, has, helper } from '../rule-node-build';
import { hasPlainLightBushes } from './has-plain-light-bushes';
import type { BottledFindWay } from './bottled-finds.type';

const NET = has(ITEM.bugCatchingNet);

const FAIRY_WAYS: readonly BottledFindWay[] = [
  { region: 'region-102', needs: NET },
  { region: 'region-077', needs: NET },
  { region: 'region-078', needs: NET },
  { region: 'region-097', needs: NET },
];

const BEE_WAYS: readonly BottledFindWay[] = [
  { region: 'region-002', needs: NET, stands: hasPlainLightBushes },
  { region: 'region-002', needs: all(NET, has(ITEM.pegasusBoots)) },
  { region: REGION.coldBeeCave, needs: helper('canGetGoodBee'), most: 1 },
];

export { BEE_WAYS, FAIRY_WAYS };
