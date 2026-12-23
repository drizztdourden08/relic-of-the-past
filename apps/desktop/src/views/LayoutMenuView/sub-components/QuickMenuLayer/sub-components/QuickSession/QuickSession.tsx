/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { HudNodeRenderer } from '../../../../../../compounds/HudNodeRenderer';
import { HudBox } from '../../../../../../primitives/HudBox';
import { useHudDrawing } from '../../../../../HudLayoutView/behavior/useHudDrawing';
import { useHudViewport } from '../../../../../HudLayoutView/behavior/useHudViewport';
import { useMenuFeed } from '../../../../behavior/useMenuFeed';
import { useQuickClock } from '../../behavior/useQuickClock';
import { useQuickDrawing } from '../../behavior/useQuickDrawing';
import { useQuickEngine } from '../../behavior/useQuickEngine';
import { useQuickPlaced } from '../../behavior/useQuickPlaced';
import type { QuickSessionProps } from '../../QuickMenuLayer.type';

const QuickSession = (props: QuickSessionProps) => {
  const { quick, relay } = props;

  useQuickClock(quick.game);
  const glyphPack = useHudLayoutStore((s) => s.layout.glyphPack);
  const { containerRef, scale, view } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, glyphPack);
  const { game, data } = useMenuFeed(art.dataScope);
  const { state, send } = useQuickEngine({ quick, relay, data, words: art.words }, game);
  const placed = useQuickPlaced(quick, state, { data, size: view, words: art.words, filledSlots: ctx.filledSlots });
  const drawing = useQuickDrawing({ quick, state, placed, send });
  const dataScope = useMemo(() => ({ ...art.dataScope, ...data.numbers }), [art.dataScope, data.numbers]);

  return (
    <HudBox ref={containerRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'auto' }}>
      <HudNodeRenderer nodes={placed} {...art} dataScope={dataScope} menu={drawing} />
    </HudBox>
  );
};

export { QuickSession };
