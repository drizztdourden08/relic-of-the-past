/* @layer bridge-wasm @kind constants */
import type { ReceiptLanguage } from '@rotp/randomizer';

const ENGLISH = 'en';

const JAPANESE = 'ja';

const NAME_NAMESPACES: ReadonlySet<string> = new Set(['record-items', 'record-checks', 'record-places', 'randomizer-rotp']);

const LATIN_LANGUAGES: readonly ReceiptLanguage[] = ['fr', 'de', 'it', 'es', 'pt', 'pl', 'nl', 'sv'];

export { ENGLISH, JAPANESE, LATIN_LANGUAGES, NAME_NAMESPACES };
