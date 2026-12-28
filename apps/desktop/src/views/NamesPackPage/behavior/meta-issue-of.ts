/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';
import { META_LIMITS } from '../NamesPackPage.constants';
import type { MetaField, MetaIssue } from '../NamesPackPage.type';

const metaIssueOf = (pack: NamePack, field: MetaField): MetaIssue | null => {
  if (field === 'title' && pack.title.trim() === '') return 'empty';
  return pack[field].length > META_LIMITS[field] ? 'too-long' : null;
};

export { metaIssueOf };
