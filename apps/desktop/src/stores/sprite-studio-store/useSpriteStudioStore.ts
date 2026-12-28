/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { SpriteStudioState } from './sprite-studio-store.type';
import { withoutWritten } from './without-written';

const useSpriteStudioStore = create<SpriteStudioState>((set) => ({
  loaded: [],
  drafts: {},
  edited: new Set(),
  order: [],

  draw: (pack) => set(({ drafts, edited }) => ({
    drafts: { ...drafts, [pack.id]: { pack, saved: false } },
    edited: new Set([...edited, pack.id]),
  })),

  markSaved: (draft) => set(({ drafts }) => {
    const { id } = draft.pack;
    return drafts[id] === draft ? { drafts: { ...drafts, [id]: { ...draft, saved: true } } } : {};
  }),

  settle: (loaded, written) => set(({ drafts }) => ({ loaded, drafts: withoutWritten(drafts, written) })),

  setEdited: (packId, edited) => set((state) => ({
    edited: new Set(edited ? [...state.edited, packId] : [...state.edited].filter((id) => id !== packId)),
  })),

  setOrder: (order) => set({ order }),

  forget: (packId) => set(({ loaded, drafts }) => ({
    loaded: loaded.filter(({ id }) => id !== packId),
    drafts: Object.fromEntries(Object.entries(drafts).filter(([id]) => id !== packId)),
  })),
}));

export { useSpriteStudioStore };
