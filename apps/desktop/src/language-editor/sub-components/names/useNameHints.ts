/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { NameFieldHint } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText } from '../../behavior/names';
import type { NameEditorPaneProps } from './names-pane.type';

const useNameHints = (name: NameEditorPaneProps['name'], preview: NameEditorPaneProps['preview']) => {
  const t = useT();
  const { strangers, menuFit } = name;

  const baseHint = useMemo<NameFieldHint | null>(() => (strangers.length === 0 ? null : {
    tone: 'danger',
    text: fitStatusText(t, 'bad-glyph', strangers.join(' ')),
  }), [strangers, t]);
  const menuHint = useMemo<NameFieldHint | null>(() => (menuFit === null ? null : {
    tone: FIT_TONES[menuFit.status],
    text: fitStatusText(t, menuFit.status, menuFit.detail ?? null),
  }), [menuFit, t]);
  const line = useMemo(() => (preview.line === null ? null : {
    blocks: preview.line.blocks,
    title: t('language-editor:names.line', { id: preview.line.entryId }),
    tone: FIT_TONES[preview.line.status],
    status: fitStatusText(t, preview.line.status, preview.line.detail),
  }), [preview.line, t]);

  return { baseHint, menuHint, line };
};

export { useNameHints };
