/* @layer bridge-wasm @kind types */
type AcquiredRecord = Partial<Record<string, readonly string[]>>;

interface AcquiredState {
  profileId: string | null;
  record: AcquiredRecord | null;
  opened: boolean;
  settle: boolean;
  mushroom: boolean;
  unfollow: (() => void) | null;
}

interface AcquiredSight { owned: readonly string[]; settle: boolean }

export type { AcquiredRecord, AcquiredSight, AcquiredState };
