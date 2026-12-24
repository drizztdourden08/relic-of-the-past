/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { tokenFromAttrs } from '../editor/attrs-to-token';
import { codeWordsOf } from '../sub-components/code-words';
import type { DialogueTokenAttrs } from './editor-contract';
import type { NameReader } from './editor-ui.type';
import { iconForCodeName, GLOSSARY_ICON } from './icon-for-token';
import type { AtomFacts } from './TokenAtom.type';

const codeNameOf = (attrs: DialogueTokenAttrs): string | null => {
  if (attrs.kind === 'break') return String(attrs.row);
  if (attrs.kind === 'var') return attrs.name === 'player-name' ? 'Name' : 'Number';
  if (attrs.kind === 'cmd') return attrs.name;
  return null;
};

const valueOf = (attrs: DialogueTokenAttrs): number | null => {
  if (attrs.kind === 'cmd') return attrs.param;
  if (attrs.kind === 'var') return attrs.slot;
  return null;
};

const refIdOf = (attrs: DialogueTokenAttrs): string => {
  const shape = [attrs.form, attrs.casing].filter((part) => part !== null && part !== '');
  return [attrs.key ?? '', ...shape].join(':');
};

const shownNameOf = (attrs: DialogueTokenAttrs, readNames: NameReader): string => {
  const token = tokenFromAttrs({ ...attrs });
  if (token === null) return refIdOf(attrs);
  const text = readNames([token]).map((part) => (part.t === 'text' ? part.v : '')).join('').trim();
  return text.length > 0 ? text : refIdOf(attrs);
};

const refFacts = (t: I18n['t'], attrs: DialogueTokenAttrs, readNames: NameReader): AtomFacts => {
  const label = shownNameOf(attrs, readNames);
  return {
    name: null,
    label,
    description: t('language-editor:atom.name', { label, id: refIdOf(attrs) }),
    icon: GLOSSARY_ICON,
    value: null,
  };
};

const atomFactsOf = (t: I18n['t'], attrs: DialogueTokenAttrs, readNames: NameReader): AtomFacts => {
  const name = codeNameOf(attrs);
  if (name === null) return refFacts(t, attrs, readNames);

  const { label, description } = codeWordsOf(t, name);
  return {
    name,
    label,
    description: description ? t('language-editor:atom.described', { label, description }) : label,
    icon: iconForCodeName(name),
    value: valueOf(attrs),
  };
};

export { atomFactsOf };
