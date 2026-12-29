/* @layer renderer-stores @kind types */
import type { ShadowCastingProject } from '@rotp/game-core';

interface LightStudioStore {
  project: ShadowCastingProject | null;
  saved: ShadowCastingProject | null;
  past: ShadowCastingProject[];
  future: ShadowCastingProject[];
  openStep: string | null;
  mood: string | null;
  load: (project: ShadowCastingProject) => void;
  change: (next: ShadowCastingProject, step?: string) => void;
  endStep: () => void;
  undo: () => void;
  redo: () => void;
  keep: () => void;
  discard: () => void;
  setMood: (mood: string | null) => void;
}

export type { LightStudioStore };
