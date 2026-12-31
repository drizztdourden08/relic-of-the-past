/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import type { BuildRecord } from './program-build.type';

const buildRecordOf = (canvas: HTMLCanvasElement): BuildRecord | null => buildQueue.records.get(canvas) ?? null;

export { buildRecordOf };
