/* @layer renderer-components @kind hook */
import { useMemo, useRef } from 'react';
import type { Extensions } from '@tiptap/core';
import { useT } from '@drizztdourden08/brock-react';
import type { LanguageConfig } from '@rotp/asset-extraction';
import { charAdvance } from '../char-advance';
import { dialogueExtensions } from '../editor-contract';
import type { GlyphFont } from '../editor-ui.type';
import { glyphNamesOf } from '../glyph-names';
import { lineEndMarkersFor } from '../line-end-markers';
import { withTokenNodeView } from '../with-token-node-view';

const useEditorExtensions = (cfg: LanguageConfig, font: GlyphFont): Extensions => {
  const t = useT();
  const glyphNames = useMemo(() => glyphNamesOf(cfg), [cfg]);
  const fontRef = useRef<GlyphFont>(font);
  fontRef.current = font;

  const glyphKey = useMemo(() => [...glyphNames].join('\u0000'), [glyphNames]);
  const fontReady = font.sheet !== null && font.metrics !== null;
  return useMemo(
    () => [
      ...withTokenNodeView(dialogueExtensions({ placeholder: t('language-editor:editor.placeholder') }), glyphNames, fontRef),
      charAdvance(fontRef),
      lineEndMarkersFor(t),
    ],
    [glyphKey, fontReady, t],
  );
};

export { useEditorExtensions };
