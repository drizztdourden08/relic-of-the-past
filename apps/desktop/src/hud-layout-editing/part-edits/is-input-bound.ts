/* @layer renderer-components @kind logic */
import { marksIn } from './marks-in';
import type { HudPart } from '@rotp/hud';

const isInputBound = (part: HudPart, input: string): boolean =>
  part.inputs?.[input]?.default === undefined && marksIn(part.node).includes(input);

export { isInputBound };
