/* @layer renderer-components @kind logic */
import type { HudPart, HudPartInput } from '@rotp/hud';

const withInputs = ({ node }: HudPart, inputs: Record<string, HudPartInput>): HudPart =>
  (Object.keys(inputs).length > 0 ? { inputs, node } : { node });

export { withInputs };
