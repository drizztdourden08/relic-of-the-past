/* @layer shared-game @kind logic */
import { getRegion } from '@rotp/game-data';
import type { RegionId } from '@rotp/game-data';
import { namedText } from '../options/named-text';

const regionNameText = (region: RegionId): string => namedText(`record-places:${region}.name`, getRegion(region).name);

export { regionNameText };
