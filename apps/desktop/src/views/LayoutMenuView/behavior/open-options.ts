/* @layer renderer-hud @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import { OPTIONS_PAGE } from '../LayoutMenuView.constants';

const openOptions = (to = OPTIONS_PAGE): void => {
  const known = nav.routes().some(({ route }) => route === to);
  nav.open(known ? to : OPTIONS_PAGE);
};

export { openOptions };
