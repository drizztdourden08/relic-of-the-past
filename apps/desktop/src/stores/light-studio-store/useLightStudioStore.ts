/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { HISTORY_STEPS } from './light-studio-store.constants';
import type { LightStudioStore } from './light-studio-store.type';

const useLightStudioStore = create<LightStudioStore>((set) => ({
  project: null,
  saved: null,
  past: [],
  future: [],
  openStep: null,
  mood: null,
  load: (project) => set({ project, saved: project, past: [], future: [], openStep: null }),
  change: (next, step) => set(({ project, past, openStep }) => {
    if (!project || next === project) return {};
    const isSameStep = step !== undefined && step === openStep;
    return { project: next, past: isSameStep ? past : [...past.slice(-HISTORY_STEPS), project], future: [], openStep: step ?? null };
  }),
  endStep: () => set({ openStep: null }),
  undo: () => set(({ project, past, future }) => {
    const before = past.at(-1);
    return before && project ? { project: before, past: past.slice(0, -1), future: [...future, project], openStep: null } : {};
  }),
  redo: () => set(({ project, past, future }) => {
    const after = future.at(-1);
    return after && project ? { project: after, past: [...past, project], future: future.slice(0, -1), openStep: null } : {};
  }),
  keep: () => set(({ project }) => ({ saved: project, openStep: null })),
  discard: () => set(({ saved }) => ({ project: saved, past: [], future: [], openStep: null })),
  setMood: (mood) => set({ mood }),
}));

export { useLightStudioStore };
