/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';
import { META_FIELDS } from '../NamesPackPage.constants';
import { metaIssueOf } from './meta-issue-of';

const isPackBlocked = (pack: NamePack): boolean => META_FIELDS.some((field) => metaIssueOf(pack, field) !== null);

export { isPackBlocked };
