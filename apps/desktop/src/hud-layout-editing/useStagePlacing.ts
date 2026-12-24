/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { slotLookup } from './flex-slots';
import { solveLookup } from './grid-solve-lookup';
import { useHiddenPart, useShownParts, useStageProbe } from './hidden-part';
import { focusRoot } from './layout-roots';
import { measureOf } from './measure-of';
import { useMenuInput } from './menu-preview';
import { ownNodesOf } from './node-marks';
import { usePlacing } from './usePlacing';
import type { HudLayout } from '@rotp/hud';
import type { StageArgs } from './menu-preview';

interface StageFocus { doc: HudLayout; selectedId: string | null }

const useStagePlacing = (args: StageArgs, focus: StageFocus) => {
  const { layout, root, words } = args;
  const { doc: edited, selectedId } = focus;
  const input = useMenuInput(args);
  const probe = useStageProbe(args, input);
  const shown = useShownParts(layout, root.key, probe);
  const doc = useMemo(
    () => (shown.layout === layout ? root.doc : focusRoot(shown.layout, root.key)),
    [layout, root.doc, root.key, shown.layout],
  );
  const placing = usePlacing({ ...args, layout: shown.layout, root: { ...root, doc }, input });
  const { placed: { all }, sample, trouble } = placing;
  const hiddenPart = useHiddenPart({
    layout, doc: root.doc, screen: root.key, selectedId, placed: all, trouble, numbers: sample.dataScope,
    kept: shown.kept, probe,
  });

  const own = useMemo(() => ownNodesOf(edited, all), [all, edited]);
  const gridSolve = useMemo(() => solveLookup(all, measureOf(sample, words)), [all, sample, words]);
  const flexSlots = useMemo(() => slotLookup(all), [all]);

  return { ...placing, own, gridSolve, flexSlots, hiddenPart, shownParts: shown };
};

export { useStagePlacing };
