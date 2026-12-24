/* @layer renderer-components @kind types */
import type { GlyphReader, NameEntry, NameValue } from '@rotp/languages';
import type { NameDrafts } from './name-drafts.type';

type NameWriterParams = {
  entry: NameEntry | null;
  reader: GlyphReader | null;
  drafts: NameDrafts;
  store: (next: (from: NameValue) => NameValue) => void;
};

export type { NameWriterParams };
