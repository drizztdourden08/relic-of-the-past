/* @layer bridge-wasm @kind logic */
import type { RunClockEvent } from '@rotp/game-core';
import { isRunSlot } from '@rotp/run-record';
import { applyToRun } from './apply-to-run';
import { onFileEntered } from './on-file-entered';
import { onFinished } from './on-finished';
import { onNewFile } from './on-new-file';
import { onSaved } from './on-saved';
import { onStory } from './on-story';

const runClockJob = (event: RunClockEvent, at: number): void | Promise<void> => {
  switch (event.kind) {
    case 'file-entered': return isRunSlot(event.slot) ? onFileEntered({ slot: event.slot, hash: event.hash }, at) : undefined;
    case 'new-file': return isRunSlot(event.slot) ? onNewFile(event.slot, at) : undefined;
    case 'save-quit': return applyToRun({ kind: 'save-quit' });
    case 'death': return applyToRun({ kind: 'death' });
    case 'finished': return onFinished(at);
    case 'story': return onStory(event.code, at);
    case 'saved': return onSaved(event.hash);
  }
};

export { runClockJob };
