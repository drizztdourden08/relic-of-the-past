/* @layer renderer-components @kind logic */
import type { HudWordsReader, MeasureContext } from '@rotp/hud';
import type { EditorSampleState } from './sample-state.type';

const measureOf = (
  { hearts, filledSlots, controls, dataScope }: EditorSampleState, words: HudWordsReader,
): MeasureContext => ({ hearts, filledSlots, controls, scope: dataScope, words });

export { measureOf };
