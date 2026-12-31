/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { faintKindId } from './faint-kind-id';
import { ownKindId } from './own-kind-id';

const kindIdIn = (light: EntityLight, isDark: boolean): string | null => (isDark ? faintKindId(light) : null) ?? ownKindId(light);

export { kindIdIn };
