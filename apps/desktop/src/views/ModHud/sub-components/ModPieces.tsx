/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { layoutHud, piecesDocument } from '@rotp/hud';
import { HudNodeRenderer } from '@app/compounds/HudNodeRenderer';
import { useHudDrawing } from '@app/views/HudLayoutView/behavior/useHudDrawing';
import type { ModPiecesProps } from '../ModHud.type';
import { splitValues } from '../behavior/split-values';

const ModPieces = (props: ModPiecesProps) => {
  const { pieces, values, viewport: { scale, view } } = props;
  const { ctx, art } = useHudDrawing(scale);
  const { numbers, texts } = useMemo(() => splitValues(values), [values]);
  const doc = useMemo(() => piecesDocument(pieces), [pieces]);
  const scope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);
  const words = useMemo(() => ({ ...art.words, texts: { ...art.words.texts, ...texts } }), [art.words, texts]);
  const nodes = useMemo(() => layoutHud(doc, view, { ...ctx, scope, words }), [ctx, doc, scope, view, words]);
  return <HudNodeRenderer nodes={nodes} {...art} dataScope={scope} words={words} />;
};

export { ModPieces };
