/* @layer renderer-components @kind logic */
import type { HudWordsReader, MeasureContext } from '@rotp/hud';
import type { EditorSampleState } from './sample-state.type';

const measureOf = ({ hearts, filledSlots, dataScope }: EditorSampleState, words: HudWordsReader): MeasureContext =>
  ({ hearts, filledSlots, scope: dataScope, words });

export { measureOf };
