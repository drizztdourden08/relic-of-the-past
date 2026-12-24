/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { BASE_FORM, MENU_FORM } from '@rotp/languages';
import type { NameFieldHint } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText, nameProblemText } from '../../behavior/names';
import type { NamePresence } from '../../behavior/names';
import { baseHelpHint } from './base-help-hint';
import { presenceText } from './presence-text';
import type { NamesView } from './names-pane.type';

const useNameHints = (name: NamesView['name'], preview: NamesView['preview'], presence: NamePresence) => {
  const t = useT();
  const { base, written, strangers, menu, menuWritten, menuFit, problemOf, baseHelp } = name;

  const baseHint = useMemo<NameFieldHint | null>(() => {
    if (baseHelp !== null) return baseHelpHint(t, baseHelp);
    const problem = problemOf(BASE_FORM);
    if (problem !== null) return { tone: 'danger', text: nameProblemText(t, problem) };
    if (strangers.length > 0) return { tone: 'danger', text: fitStatusText(t, 'bad-glyph', strangers.join(' ')) };
    const place = presence === 'unlinked' ? null : presenceText(t, presence);
    if (place !== null) return { tone: 'warning', text: place };
    return written === base ? null : { tone: 'info', text: t('language-editor:fit.closest', { text: written }) };
  }, [baseHelp, problemOf, strangers, presence, written, base, t]);
  const menuHint = useMemo<NameFieldHint | null>(() => {
    const problem = problemOf(MENU_FORM);
    if (problem !== null) return { tone: 'danger', text: nameProblemText(t, problem) };
    if (menuFit === null || menuWritten === null) return null;
    if (menuFit.status === 'fits' && menuWritten !== menu) {
      return { tone: 'info', text: t('language-editor:fit.closest', { text: menuWritten }) };
    }
    return { tone: FIT_TONES[menuFit.status], text: fitStatusText(t, menuFit.status, menuFit.detail ?? null) };
  }, [problemOf, menuFit, menuWritten, menu, t]);
  const forms = useMemo(() => name.forms.map((form) => {
    const problem = problemOf(form.id);
    return problem === null ? form : { ...form, problem: nameProblemText(t, problem) };
  }), [name.forms, problemOf, t]);
  const line = useMemo(() => (preview.line === null ? null : {
    blocks: preview.line.blocks,
    title: t('language-editor:names.line', { id: preview.line.entryId }),
    tone: FIT_TONES[preview.line.status],
    status: fitStatusText(t, preview.line.status, preview.line.detail),
  }), [preview.line, t]);

  return { baseHint, menuHint, forms, line };
};

export { useNameHints };
