/* @layer shared-storage @kind constants */
import type { LanguageFamily } from '../messages/names';

const NAMES_PACK_FORMAT = 1;
const RNAMES_EXTENSION = 'rnames';

const PACK_FAMILIES: readonly LanguageFamily[] = ['en', 'de', 'fr', 'ja'];

const KEY_RE = /^[a-z0-9][a-z0-9-]*$/;

const MAX_NAMES = 2000;
const MAX_NAME_GLYPHS = 64;
const MAX_FORMS = 16;
const MAX_TITLE_GLYPHS = 80;
const MAX_DESCRIPTION_GLYPHS = 2000;

const NAME_CATEGORIES: readonly string[] = ['character', 'item', 'place', 'creature', 'term', 'custom'];

export {
  KEY_RE, MAX_DESCRIPTION_GLYPHS, MAX_FORMS, MAX_NAMES, MAX_NAME_GLYPHS, MAX_TITLE_GLYPHS, NAMES_PACK_FORMAT,
  NAME_CATEGORIES, PACK_FAMILIES, RNAMES_EXTENSION,
};
