/* @layer renderer-app @kind logic */
import { openSearchTarget } from '@drizztdourden08/brock-react';
import { textOf } from '@app/shell/text-bridge';
import { searchIndex } from '../../.brock/search';
import { CONTROLS_PAGE } from './open-setting.constants';

const openControls = (): void => {
  const page = searchIndex.find(({ target }) => CONTROLS_PAGE.test(target?.route ?? ''));
  if (page?.target) openSearchTarget(page.target, textOf(page.label));
};

export { openControls };
