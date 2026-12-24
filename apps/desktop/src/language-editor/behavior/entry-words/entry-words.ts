/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { EntryWords } from '@rotp/design/packs';
import { factWords } from './fact-words';
import { issueText } from './issue-text';

const entryWords = (t: I18n['t']): EntryWords => ({
  unknownSource: t('language-editor:row.unknown-source'),
  unsaved: t('language-editor:row.unsaved'),
  noWords: t('language-editor:row.no-words'),
  close: (line) => t('language-editor:row.close', { line }),
  modes: {
    read: t('language-editor:mode.read'),
    edit: t('language-editor:mode.edit'),
    preview: t('language-editor:mode.preview'),
  },
  triggers: {
    talk: t('language-editor:trigger.talk'),
    sign: t('language-editor:trigger.sign'),
    telepathy: t('language-editor:trigger.telepathy'),
    'item-get': t('language-editor:trigger.item-get'),
    menu: t('language-editor:trigger.menu'),
    cutscene: t('language-editor:trigger.cutscene'),
    system: t('language-editor:trigger.system'),
    'choice-cursor': t('language-editor:trigger.choice-cursor'),
    unknown: '',
  },
  size: (blocks, lines) => t('language-editor:row.size', { blocks, lines }),
  options: (count) => t('language-editor:row.options', { count }),
  option: ({ option, entry, when }) => {
    const words = t('language-editor:row.option', { option, line: `#${entry}` });
    return when.length > 0 ? `${words} (${when})` : words;
  },
  fit: {
    fits: t('language-editor:fit.fits'),
    tight: t('language-editor:fit.tight'),
    over: (row, px) => t('language-editor:fit.row-over', { row, px }),
    widest: (px, of, row) => t('language-editor:fit.widest', { px, max: of, row }),
  },
  shortIssue: (issue) => issueText(t, issue),
  issue: (issue) => issueText(t, issue),
  facts: factWords(t),
});

export { entryWords };
