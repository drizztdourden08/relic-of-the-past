/* @layer bridge-wasm @kind types */
interface PlayClock {
  profileId: string;
  beforeMs: number | null;
  sinceMs: number;
  countedAt: number;
  timer: ReturnType<typeof setInterval> | undefined;
}

export type { PlayClock };
