/* @layer shared-game @kind logic */
import { createI18n } from '@drizztdourden08/brock-core/i18n';
import { exportOptionTextHolder } from './export-option-text-holder';
import { optionTextHolder } from './option-text-holder';
import { EXPORT_LOCALE, EXPORT_NAMESPACES } from './set-export-option-messages.constants';
import type { OptionTextResolver } from './option-text.type';

/** A parameter can be a name that reads the screen's resolver, so that one answers in English while an export text is filled. */
const filledWith = (english: OptionTextResolver): OptionTextResolver => (text) => {
  const onScreen = optionTextHolder.resolve;
  optionTextHolder.resolve = english;
  try {
    return english(text);
  } finally {
    optionTextHolder.resolve = onScreen;
  }
};

const setExportOptionMessages = (english: Readonly<Record<string, string>>): void => {
  const layers = EXPORT_NAMESPACES.map((namespace) => ({ locale: EXPORT_LOCALE, namespace, messages: english }));
  exportOptionTextHolder.resolve = filledWith(createI18n({ base: EXPORT_LOCALE, layers }).text);
};

export { setExportOptionMessages };
