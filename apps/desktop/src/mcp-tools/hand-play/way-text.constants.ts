/* @layer renderer-app @kind constants */
import type { WalkStop } from './hand-play.type';

const SHUT_OFF_STOPS: readonly WalkStop[] = ['nearest', 'no-path'];
const NAMED_WAYS = 3;

export { NAMED_WAYS, SHUT_OFF_STOPS };
