/* @layer renderer-app @kind logic */
import { CUT_MARK, NO_BREAK_SPACE, TAB_NAME_MAX } from './tab-name.constants';

const cut = (name: string): string =>
  (name.length <= TAB_NAME_MAX ? name : `${name.slice(0, TAB_NAME_MAX - CUT_MARK.length).trimEnd()}${CUT_MARK}`);

const tabName = (name: string): string => cut(name).replaceAll(' ', NO_BREAK_SPACE);

export { tabName };
