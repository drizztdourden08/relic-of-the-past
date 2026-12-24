/* @layer bridge-wasm @kind logic */
import { appLocales } from '../../../../.brock/locales';
import { NAME_NAMESPACES } from './receipt-voice.constants';
import type { ReceiptLanguage, RecordNameOf } from '@rotp/randomizer';

const recordNamesOf = async (language: ReceiptLanguage): Promise<RecordNameOf> => {
  const layers = await appLocales.load(language);
  const messages: Record<string, unknown> = Object.fromEntries(layers
    .filter(({ kind, namespace }) => kind === 'app' && NAME_NAMESPACES.has(namespace))
    .flatMap((layer) => Object.entries(layer.messages)));
  return (key) => {
    const text = messages[`${key}.name`] ?? messages[key];
    return typeof text === 'string' ? text : undefined;
  };
};

export { recordNamesOf };
