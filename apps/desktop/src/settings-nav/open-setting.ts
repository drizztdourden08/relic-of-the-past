/* @layer renderer-app @kind logic */
import { nav, openSearchTarget } from '@drizztdourden08/brock-react';
import type { SearchTarget } from '@drizztdourden08/brock-react';
import { BUNDLE_FIXES } from '@rotp/features';
import { searchIndex } from '../../.brock/search';
import { HOME_HUB } from '@app/views/GameSession/GameSession.constants';
import { textOf } from '@app/shell/text-bridge';
import { BUG_FIX_PAGE } from './open-setting.constants';

const bugFixTarget = (key: string): SearchTarget | null => {
  const page = searchIndex.find((candidate) => BUG_FIX_PAGE.test(candidate.target?.route ?? ''));
  return page?.target ? { ...page.target, anchor: key } : null;
};

const openSetting = (key: string): void => {
  const entry = searchIndex.find((candidate) => candidate.target?.anchor === key);
  const fix = BUNDLE_FIXES.find((candidate) => candidate.id === key);
  const target = entry?.target ?? (fix ? bugFixTarget(key) : null);
  if (target) openSearchTarget(target, textOf(entry?.label ?? fix?.label ?? key));
  else nav.home(HOME_HUB);
};

export { openSetting };
