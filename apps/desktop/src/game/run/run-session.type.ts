/* @layer bridge-wasm @kind types */
import type { RunSlot } from '@rotp/run-record';

interface RunSession {
  on: boolean;
  lastFrames: number;
  lastTick: number;
  queue: Promise<void>;
  saveTimer: ReturnType<typeof setInterval> | null;
  quitWritten: boolean;
}

interface FileEntry {
  slot: RunSlot;
  hash: number;
}

export type { FileEntry, RunSession };
