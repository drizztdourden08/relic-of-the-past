/* @layer shared-run @kind constants */
import type { RunEventHandlers } from './run-event.type';
import { addBuild } from './add-build';
import { addCount } from './add-count';
import { addFrames } from './add-frames';
import { addMark } from './add-mark';
import { closeRun } from './close-run';
import { enterFile } from './enter-file';
import { finishRun } from './finish-run';
import { giveUpRun } from './give-up-run';
import { loadState } from './load-state';
import { newFile } from './new-file';
import { resumeRun } from './resume-run';
import { saveGame } from './save-game';
import { takeSplit } from './take-split';

const RUN_EVENT_HANDLERS: RunEventHandlers = {
  'file-entered': enterFile,
  resumed: resumeRun,
  closed: closeRun,
  'state-loaded': loadState,
  'game-saved': saveGame,
  split: takeSplit,
  mark: addMark,
  build: addBuild,
  finished: finishRun,
  'given-up': giveUpRun,
  'new-file': newFile,
  frames: addFrames,
  death: addCount,
  'save-quit': addCount,
  reset: addCount,
  'state-saved': addCount,
};

export { RUN_EVENT_HANDLERS };
