/* @layer shared-game @kind constants */
import type { RegionId } from '@rotp/game-data';

const OUTDOORS: readonly RegionId[] = [
  'region-034', 'region-035', 'region-036', 'region-037', 'region-038', 'region-040',
  'region-041', 'region-042', 'region-043', 'region-044', 'region-046',
];

const CAVES: readonly RegionId[] = [
  'region-134', 'region-135', 'region-136', 'region-137', 'region-138', 'region-139', 'region-140', 'region-141', 'region-142',
  'region-143', 'region-144', 'region-145', 'region-146', 'region-147', 'region-148', 'region-149', 'region-150', 'region-151',
];

const PALACES: readonly RegionId[] = [
  'region-180', 'region-181', 'region-182', 'region-183', 'region-184', 'region-185',
  'region-186', 'region-187', 'region-188',
  'region-189', 'region-190', 'region-191', 'region-192', 'region-193', 'region-194',
  'region-220', 'region-221', 'region-222', 'region-223', 'region-224', 'region-225', 'region-226', 'region-227',
];

const PEARLLESS_GROUND: ReadonlySet<RegionId> = new Set<RegionId>([...OUTDOORS, ...CAVES, ...PALACES]);

export { PEARLLESS_GROUND };
