/* @layer bridge-wasm @kind types */
type WarmPhase = 'glue' | 'fetch' | 'compile' | 'ready' | 'error';

type WarmReport = (patch: { phase: WarmPhase; ratio: number | null }) => void;

type ByteProgress = (ratio: number) => void;

interface WarmupState {
  compiledModule: WebAssembly.Module | null;
  cachedBytes: ArrayBuffer | null;
  warmPromise: Promise<void> | null;
  gluePromise: Promise<void> | null;
}

export type { ByteProgress, WarmPhase, WarmReport, WarmupState };
