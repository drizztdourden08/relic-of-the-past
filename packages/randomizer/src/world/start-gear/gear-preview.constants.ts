/* @layer shared-game @kind constants */
import { PROGRESSIVE_FAMILIES } from '../progressive/progressive-families.constants';
import type { ProgressiveFamilyId } from '../progressive/progressive.type';

const LEVEL_KINDS: ReadonlySet<string> = new Set<ProgressiveFamilyId>(PROGRESSIVE_FAMILIES.map(({ id }) => id));

export { LEVEL_KINDS };
