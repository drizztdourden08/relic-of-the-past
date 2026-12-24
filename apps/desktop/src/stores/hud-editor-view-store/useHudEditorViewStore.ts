/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { HudEditorViewStore } from './hud-editor-view-store.type';
import { EDITOR_STEPS, OPEN_SECTIONS } from './hud-editor-view-store.constants';
import { sameEcho } from './same-echo';
import { toggledIn } from './toggled-in';

const useHudEditorViewStore = create<HudEditorViewStore>()((set) => ({
  gridOverlayEnabled: false,
  snappingEnabled: false,
  collapsedNodeIds: new Set(),
  hiddenNodeIds: new Set(),
  lockedNodeIds: new Set(),
  openSections: new Set(OPEN_SECTIONS),
  gridEcho: null,
  flexEcho: null,
  editorStep: EDITOR_STEPS[0] ?? 1,
  toggleGridOverlay: () => set((s) => ({ gridOverlayEnabled: !s.gridOverlayEnabled })),
  toggleSnapping: () => set((s) => ({ snappingEnabled: !s.snappingEnabled })),
  toggleNodeCollapsed: (id) => set((s) => ({ collapsedNodeIds: toggledIn(s.collapsedNodeIds, id) })),
  toggleNodeHidden: (id) => set((s) => ({ hiddenNodeIds: toggledIn(s.hiddenNodeIds, id) })),
  toggleNodeLocked: (id) => set((s) => ({ lockedNodeIds: toggledIn(s.lockedNodeIds, id) })),
  toggleSection: (key) => set((s) => ({ openSections: toggledIn(s.openSections, key) })),
  expandNodeIds: (ids) => set((s) => {
    if (ids.every((id) => !s.collapsedNodeIds.has(id))) return s;
    const next = new Set(s.collapsedNodeIds);
    ids.forEach((id) => next.delete(id));
    return { collapsedNodeIds: next };
  }),
  collapseNodeIds: (ids) => set((s) => {
    if (ids.every((id) => s.collapsedNodeIds.has(id))) return s;
    const next = new Set(s.collapsedNodeIds);
    ids.forEach((id) => next.add(id));
    return { collapsedNodeIds: next };
  }),
  setGridEcho: (echo) => set((s) => (sameEcho.grid(s.gridEcho, echo) ? s : { gridEcho: echo })),
  setFlexEcho: (echo) => set((s) => (sameEcho.flex(s.flexEcho, echo) ? s : { flexEcho: echo })),
  setEditorStep: (step) => set({ editorStep: EDITOR_STEPS.includes(step) ? step : 1 }),
}));

export { useHudEditorViewStore };
