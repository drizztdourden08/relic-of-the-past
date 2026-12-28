/* @layer bridge-wasm @kind constants */
import type { RecordKind } from '@app/game/record-text/record-text.type';
import type { ReceiptLanguage } from '@rotp/randomizer';

const ENGLISH = 'en';

const JAPANESE = 'ja';

const NAME_NAMESPACES: ReadonlySet<string> = new Set(['record-items', 'record-checks', 'record-places', 'randomizer-rotp']);

const PACK_NAME_KINDS: readonly RecordKind[] = ['item', 'check', 'place'];

const LATIN_LANGUAGES: readonly ReceiptLanguage[] = ['fr', 'de', 'it', 'es', 'pt', 'pl', 'nl', 'sv'];

export { ENGLISH, JAPANESE, LATIN_LANGUAGES, NAME_NAMESPACES, PACK_NAME_KINDS };
