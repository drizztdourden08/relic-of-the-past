/* @layer renderer-components @kind logic */
import { gateTruthy } from '@rotp/hud';
import type { GateTest, SampleValues } from './hidden-part.type';

const passesTests = (tests: readonly GateTest[], scope: SampleValues): boolean =>
  tests.every(({ expr, wants }) => gateTruthy(expr, scope) === wants);

export { passesTests };
