/* @layer renderer-components @kind logic */
import { INNER_MARK } from './menu-trouble.constants';
import type { MenuTrouble } from './menu-trouble.type';

const inTheDraft = (trouble: MenuTrouble): MenuTrouble => {
  const [element = trouble.element] = trouble.element.split(INNER_MARK, 1);
  return { ...trouble, element };
};

export { inTheDraft };
