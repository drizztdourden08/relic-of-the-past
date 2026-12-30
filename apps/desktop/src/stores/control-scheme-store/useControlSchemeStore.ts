/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { hasOneItem, setSchemeAssignments, withOneItem } from '@rotp/input-mapping';
import type { Assignments, ControlSchemeStore } from './control-scheme-store.type';
import { persistAssignments } from './persist-assignments';

const allowed = (wanted: Assignments, before: Assignments): Assignments => (hasOneItem() ? withOneItem(wanted, before) : wanted);

const commit = (set: (patch: Partial<ControlSchemeStore>) => void, assignments: Assignments): void => {
  set({ assignments });
  setSchemeAssignments({ assignments });
  persistAssignments(assignments);
};

const useControlSchemeStore = create<ControlSchemeStore>()((set, get) => ({
  scheme: 'classic',
  bindings: null,
  assignments: {},
  setAssignment: (slot, assignment) => commit(set, allowed({ ...get().assignments, [slot]: assignment }, get().assignments)),
  setAssignments: (assignments) => commit(set, allowed({ ...assignments }, get().assignments)),
  _sync: (next) => set(next),
}));

export { useControlSchemeStore };
