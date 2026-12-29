/* @layer shared-input @kind constants */
import type { DpadArm } from '../types/glyph-pack';
import { GENERIC_PACK_ID } from './built-in-packs';

const DPAD_ARMS: readonly DpadArm[] = ['DPAD_UP', 'DPAD_DOWN', 'DPAD_LEFT', 'DPAD_RIGHT'];

const SAME_CROSS: Readonly<Partial<Record<string, string>>> = { [GENERIC_PACK_ID]: 'xbox' };

export { DPAD_ARMS, SAME_CROSS };
