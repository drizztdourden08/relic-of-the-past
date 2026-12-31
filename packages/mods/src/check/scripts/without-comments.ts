/* @layer packages @kind logic */
import { PARTS_RE } from './without-comments.constants';

const withoutComments = (code: string): string =>
  code.replace(PARTS_RE, (part) => (part.startsWith('/') ? part.replace(/[^\n]/g, ' ') : part));

export { withoutComments };
