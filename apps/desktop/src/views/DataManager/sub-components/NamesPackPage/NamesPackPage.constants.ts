/* @layer renderer-components @kind constants */
import { MAX_DESCRIPTION_GLYPHS, MAX_TITLE_GLYPHS } from '@rotp/languages';
import type { MetaField } from './NamesPackPage.type';

const TABLE_TAB = 'table';
const USE_TAB = 'use';

const META_FIELDS: readonly MetaField[] = ['title', 'author', 'version', 'description'];

const META_LIMITS: Record<MetaField, number> = {
  title: MAX_TITLE_GLYPHS,
  author: MAX_TITLE_GLYPHS,
  version: MAX_TITLE_GLYPHS,
  description: MAX_DESCRIPTION_GLYPHS,
};

export { META_FIELDS, META_LIMITS, TABLE_TAB, USE_TAB };
