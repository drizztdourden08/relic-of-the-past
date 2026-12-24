/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { HudNode } from '@rotp/hud';
import { framedNodeOf } from '../layout-roots';
import { embeddedOf, nodeById } from '../node-edits';
import { draftId } from './draft-id';
import { hiddenPage } from './hidden-page';
import { hiddenPartAt } from './hidden-part-at';
import type { HiddenPart, HiddenPartInput, PartSpot } from './hidden-part.type';

const drawsItself = (node: HudNode | null): boolean => node !== null && embeddedOf(node).length === 0;

const spotToName = ({ doc, screen, selectedId, placed, trouble, kept }: HiddenPartInput): PartSpot | null => {
  if (trouble?.code === 'hidden') return { screen: trouble.screen, element: trouble.element };
  const last = kept.at(-1) ?? null;
  if (trouble || selectedId === null || !drawsItself(nodeById(doc, selectedId))) return last;
  if (placed.some(({ id }) => draftId(id) === selectedId)) {
    return kept.find(({ element }) => element === selectedId) ?? last;
  }
  return { screen, element: selectedId };
};

const useHiddenPart = (input: HiddenPartInput): HiddenPart | null => {
  const { layout, doc, screen, selectedId, placed, trouble, numbers, kept, probe } = input;

  return useMemo(() => {
    const spot = spotToName({ layout, doc, screen, selectedId, placed, trouble, numbers, kept, probe });
    const scope = { ...numbers, ...probe.numbers };
    const part = spot && hiddenPartAt({ layout, spot, kept, probe, scope });
    return part ?? (trouble ? null : hiddenPage(layout, screen, framedNodeOf(doc.screen).id, probe.numbers));
  }, [doc, kept, layout, numbers, placed, probe, screen, selectedId, trouble]);
};

export { useHiddenPart };
