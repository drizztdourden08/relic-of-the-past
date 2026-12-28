/* @layer renderer-components @kind constants */
import { MAX_DESCRIPTION_GLYPHS, MAX_TITLE_GLYPHS } from '@rotp/languages';
import type { MetaField } from './NamesPackPage.type';
import type { KeptPack, OpenPack, PackCellDrafts, PackReaders } from './behavior/pack-cells.type';

const TABLE_TAB = 'table';
const USE_TAB = 'use';
const LABEL_CELL = ':label';
const PACK_JOURNAL_PREFIX = 'language-studio:unsaved-pack:';

const NO_CELL_DRAFTS: PackCellDrafts = {};
const NO_READERS: PackReaders = {};
const NOTHING_KEPT: KeptPack = { pack: null, drafts: NO_CELL_DRAFTS };
const NO_OPEN_PACK: OpenPack = { saved: null, pack: null, drafts: NO_CELL_DRAFTS };

const META_FIELDS: readonly MetaField[] = ['title', 'author', 'version', 'description'];

const META_LIMITS: Record<MetaField, number> = {
  title: MAX_TITLE_GLYPHS,
  author: MAX_TITLE_GLYPHS,
  version: MAX_TITLE_GLYPHS,
  description: MAX_DESCRIPTION_GLYPHS,
};

export {
  LABEL_CELL, META_FIELDS, META_LIMITS, NO_CELL_DRAFTS, NO_OPEN_PACK, NO_READERS, NOTHING_KEPT, PACK_JOURNAL_PREFIX,
  TABLE_TAB, USE_TAB,
};
