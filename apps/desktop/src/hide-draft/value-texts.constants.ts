/* @layer renderer-app @kind constants */
import type { ValueKind } from './hide-draft.type';
import type { ValueText } from './value-texts.type';

const MINUTE = 60;

const wordOf: ValueText = (id, value, t) => t(`hide-and-seek:rule.${id}.${value}`);

const VALUE_TEXTS: Readonly<Record<ValueKind, ValueText>> = {
  word: wordOf,
  number: (_id, value) => value,
  size: (id, value, t) => (value === 'whole' ? wordOf(id, value, t) : value),
  time: (id, value, t) => {
    if (value === 'none') return wordOf(id, value, t);
    const seconds = Number(value);
    return seconds % MINUTE === 0 ? t('hide-and-seek:value.minutes', { count: seconds / MINUTE }) : t('hide-and-seek:value.seconds', { count: seconds });
  },
  count: (id, value, t) => {
    const [kind = value, count] = value.split('-');
    if (count !== undefined) return t(`hide-and-seek:rule.${id}.${kind}`, { count: Number(count) });
    return Number.isNaN(Number(value)) ? wordOf(id, value, t) : t(`hide-and-seek:rule.${id}.count`, { count: Number(value) });
  },
};

export { VALUE_TEXTS };
