/* @layer renderer-hud @kind component */
import { FairyCursor } from './FairyCursor';
import { useMemo } from 'react';
import { useNavigationStore } from '@drizztdourden08/brock-react';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { HudSessionBox, useHudDrawing, useHudViewport } from '../../../HudLayoutView';
import { useFilesEngine } from '../../behavior/useFilesEngine';
import { useFilesPointer } from '../../behavior/useFilesPointer';
import { useFilesTaps } from '../../behavior/useFilesTaps';
import { useKeyGlyph } from '../../behavior/useKeyGlyph';
import { useNameKeys } from '../../behavior/useNameKeys';
import { useNamePad } from '../../behavior/useNamePad';
import { useNameTyping } from '../../behavior/useNameTyping';
import { useOfferShown } from '../../behavior/useOfferShown';
import { KEYBOARD_PAGE, LEAST_WIDE } from '../../FileSelectView.constants';
import type { FilesEngine, FilesSessionProps } from '../../FileSelectView.type';

const fairyNodes = (placed: FilesEngine['placed']) => {
  const fairy = placed.find(({ node }) => node.id === 'fairy-up');
  const nodes = fairy ? placed.filter(({ node }) => !['fairy-up', 'fairy-down', 'fairy-dust', 'fairy-glow'].includes(node.id)) : placed;
  return { fairy, nodes };
};

const FilesSession = ({ files, view, open, fade, glyphPack }: FilesSessionProps) => {
  const { containerRef, scale, view: size, isMeasured } = useHudViewport(LEAST_WIDE);
  const { ctx, art } = useHudDrawing(scale, glyphPack);
  const engine = useFilesEngine({ files, view, size, ctx });
  const { placed, focus, numbers } = engine;
  const { fairy, nodes } = useMemo(() => fairyNodes(placed), [placed]);
  const isFed = useFedCoreStore((s) => s.fed !== null);
  const isCovered = useNavigationStore((s) => s.active !== null);
  const acceptsInput = open && !isCovered && !isFed;
  const isTyping = acceptsInput && view.page === KEYBOARD_PAGE;
  const { onKey, onPress, onTyped } = useNameKeys({ view, engine });
  useNamePad(isTyping, onPress);
  useNameTyping(isTyping, onTyped);
  useOfferShown(view.frame.newGame, acceptsInput && isMeasured);
  const pressGlyph = useKeyGlyph(view.keyboard?.isTyped ?? false);
  const pointed = { ...engine, files, scale, open, onNameKey: onKey };
  const { reacts, handlers } = useFilesPointer(pointed);
  useFilesTaps(containerRef, pointed);
  const dataScope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);
  const drawing = useMemo(() => ({ focus, veil: files.veil, pressGlyph }), [files.veil, focus, pressGlyph]);

  return (
    <HudSessionBox ref={containerRef} touchable={open} reacts={reacts} fade={fade} handlers={handlers}>
      <HudNodeRenderer nodes={isMeasured ? nodes : []} {...art} dataScope={dataScope} menu={drawing} clockOverrideMs={isCovered ? 0 : null} />
      {fairy && <FairyCursor rect={fairy.rect} scale={scale} pictures={view.pictures} paused={isCovered} />}
    </HudSessionBox>
  );
};

export { FilesSession };
