/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { useNavigationStore } from '@drizztdourden08/brock-react';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { HudSessionBox, useHudDrawing, useHudViewport } from '../../../HudLayoutView';
import { useFilesEngine } from '../../behavior/useFilesEngine';
import { useFilesPointer } from '../../behavior/useFilesPointer';
import type { FilesSessionProps } from '../../FileSelectView.type';

const FilesSession = ({ files, view, open, fade, glyphPack }: FilesSessionProps) => {
  const { containerRef, scale, view: size, isMeasured } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, glyphPack);
  const engine = useFilesEngine({ files, view, size, ctx });
  const { placed, focus, numbers } = engine;
  const isCovered = useNavigationStore((s) => s.active !== null);
  const { reacts, handlers } = useFilesPointer({ ...engine, files, scale, open });
  const dataScope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);
  const drawing = useMemo(() => ({ focus, veil: files.veil }), [files.veil, focus]);

  return (
    <HudSessionBox ref={containerRef} touchable={open} reacts={reacts} fade={fade} handlers={handlers}>
      <HudNodeRenderer nodes={isMeasured ? placed : []} {...art} dataScope={dataScope} menu={drawing} clockOverrideMs={isCovered ? 0 : null} />
    </HudSessionBox>
  );
};

export { FilesSession };
