/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { NamePack } from '@rotp/languages';
import { metaIssueOf } from '../../../behavior/meta-issue-of';
import { META_LIMITS } from '../../../NamesPackPage.constants';
import type { MetaField } from '../../../NamesPackPage.type';

const useMetaProblem = () => {
  const t = useT();
  return useCallback((pack: NamePack, field: MetaField): string | null => {
    const issue = metaIssueOf(pack, field);
    if (issue === null) return null;
    if (issue === 'empty') return t('language-names:page.title-empty');
    return t('language-names:page.too-long', { max: META_LIMITS[field] });
  }, [t]);
};

export { useMetaProblem };
