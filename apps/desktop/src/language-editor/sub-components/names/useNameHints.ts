/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { NameFieldHint } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText } from '../../behavior/names';
import type { NamePresence } from '../../behavior/names';
import { presenceText } from './presence-text';
import type { NameEditorPaneProps } from './names-pane.type';

const useNameHints = (
  name: NameEditorPaneProps['name'], preview: NameEditorPaneProps['preview'], presence: NamePresence,
) => {
  const t = useT();
  const { base, written, strangers, menu, menuWritten, menuFit } = name;

  const baseHint = useMemo<NameFieldHint | null>(() => {
    if (strangers.length > 0) return { tone: 'danger', text: fitStatusText(t, 'bad-glyph', strangers.join(' ')) };
    const place = presenceText(t, presence);
    if (place !== null) return { tone: 'warning', text: place };
    return written === base ? null : { tone: 'info', text: t('language-editor:fit.closest', { text: written }) };
  }, [strangers, presence, written, base, t]);
  const menuHint = useMemo<NameFieldHint | null>(() => {
    if (menuFit === null || menuWritten === null) return null;
    if (menuFit.status === 'fits' && menuWritten !== menu) {
      return { tone: 'info', text: t('language-editor:fit.closest', { text: menuWritten }) };
    }
    return { tone: FIT_TONES[menuFit.status], text: fitStatusText(t, menuFit.status, menuFit.detail ?? null) };
  }, [menuFit, menuWritten, menu, t]);
  const line = useMemo(() => (preview.line === null ? null : {
    blocks: preview.line.blocks,
    title: t('language-editor:names.line', { id: preview.line.entryId }),
    tone: FIT_TONES[preview.line.status],
    status: fitStatusText(t, preview.line.status, preview.line.detail),
  }), [preview.line, t]);

  return { baseHint, menuHint, line };
};

export { useNameHints };
