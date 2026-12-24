/* @layer shared-storage @kind logic */
import { ADDRESS_RE, MARKUP_RE, PLAIN_LINK_RE } from './unsafe-text.constants';

const isUnsafeProse = (text: string): boolean => MARKUP_RE.test(text) || ADDRESS_RE.test(text.replace(PLAIN_LINK_RE, ' '));

export { isUnsafeProse };
