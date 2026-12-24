/* @layer renderer-components @kind hook */
import { nodeById } from '../node-edits';
import {
  duplicatePart, freeName, isPartUse, newPartUse, partNamesOf, removePart, unpackPart,
} from '../part-edits';
import { usePartNaming } from './usePartNaming';
import type { PartTools, PartToolsInput } from './part-tools.type';

const usePartTools = (input: PartToolsInput): PartTools => {
  const { layout, root, step, edits, view } = input;
  const { naming, ask } = usePartNaming(input);
  const { parts } = layout;

  const edit = (id: string): void => {
    const use = nodeById(root.doc, id);
    if (use && isPartUse(use)) view.open(use.element.name, { rootKey: root.key, useId: id });
  };

  return {
    naming,
    askMake: (id) => ask({ mode: 'make', id }),
    askRename: (name) => ask({ mode: 'rename', name }),
    unpack: (id) => {
      step(unpackPart({ rootKey: root.key, useId: id }));
      edits.select(id);
    },
    edit,
    place: (name) => edits.insert(newPartUse(parts, name)),
    duplicate: (name) => step(duplicatePart(name, freeName(name, partNamesOf(parts)))),
    remove: (name) => step(removePart(name)),
  };
};

export { usePartTools };
