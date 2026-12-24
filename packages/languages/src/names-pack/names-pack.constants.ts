/* @layer shared-storage @kind constants */
import { STORE_LIMITS } from '@rotp/hub-contracts';
import type { LanguageFamily } from '../messages/names';

const NAMES_PACK_FORMAT = 1;
const RNAMES_EXTENSION = 'rnames';

const FAMILIES: readonly LanguageFamily[] = ['en', 'de', 'fr', 'ja'];

const KEY_RE = /^[a-z0-9][a-z0-9-]*$/;

const MAX_NAMES_FILE_BYTES = STORE_LIMITS.packBytes.names;
const MAX_NAMES_JSON_BYTES = STORE_LIMITS.manifestBytes;
const MAX_NAME_LENGTH = 64;
const MAX_FORMS = 16;
const MAX_TITLE_GLYPHS = 80;
const MAX_DESCRIPTION_GLYPHS = 2000;

const NAME_CATEGORIES: readonly string[] = ['character', 'item', 'place', 'creature', 'term', 'custom'];

export {
  FAMILIES, KEY_RE, MAX_DESCRIPTION_GLYPHS, MAX_FORMS, MAX_NAMES_FILE_BYTES, MAX_NAMES_JSON_BYTES, MAX_NAME_LENGTH,
  MAX_TITLE_GLYPHS, NAMES_PACK_FORMAT, NAME_CATEGORIES, RNAMES_EXTENSION,
};
