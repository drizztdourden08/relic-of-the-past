/* @layer shared-game @kind logic */
import { createI18n } from '@drizztdourden08/brock-core/i18n';
import { exportOptionTextHolder } from './export-option-text-holder';
import { optionTextHolder } from './option-text-holder';
import { EXPORT_LOCALE, EXPORT_NAMESPACES } from './set-export-option-messages.constants';
import type { MissingEvent } from '@drizztdourden08/brock-core/i18n';
import type { OptionTextResolver } from './option-text.type';

const refuseMissing = ({ key }: MissingEvent): never => {
  throw new Error(`Archipelago export: the text key "${key}" has no English text`);
};

const refuseMissingOption = (event: MissingEvent): void => {
  if (EXPORT_NAMESPACES.some((namespace) => event.key.startsWith(`${namespace}:`))) refuseMissing(event);
};

const withParameterNamesIn = (names: OptionTextResolver, english: OptionTextResolver): OptionTextResolver => (text) => {
  const onScreen = optionTextHolder.resolve;
  optionTextHolder.resolve = names;
  try {
    return english(text);
  } finally {
    optionTextHolder.resolve = onScreen;
  }
};

const setExportOptionMessages = (english: Readonly<Record<string, string>>): void => {
  const layers = EXPORT_NAMESPACES.map((namespace) => ({ locale: EXPORT_LOCALE, namespace, messages: english }));
  const resolverWith = (onMissing: (event: MissingEvent) => void): OptionTextResolver =>
    createI18n({ base: EXPORT_LOCALE, layers, onMissing }).text;
  exportOptionTextHolder.resolve = withParameterNamesIn(resolverWith(refuseMissingOption), resolverWith(refuseMissing));
};

export { setExportOptionMessages };
