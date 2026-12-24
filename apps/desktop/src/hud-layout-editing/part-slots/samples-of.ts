/* @layer renderer-components @kind logic */
import { starterInput } from '../part-edits';
import type { GivenInputs, HudPart } from '@rotp/hud';

const samplesOf = ({ inputs = {} }: HudPart, given: GivenInputs): GivenInputs =>
  new Map(Object.entries(inputs).map(([name, { kind, default: standard }]) => [
    name, given.get(name) ?? standard ?? starterInput(kind),
  ]));

export { samplesOf };
