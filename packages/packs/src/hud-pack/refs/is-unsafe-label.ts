/* @layer shared-storage @kind logic */
import { ADDRESS_RE, HOST_RE, MARKUP_RE } from './unsafe-text.constants';

const isUnsafeLabel = (text: string): boolean => [MARKUP_RE, ADDRESS_RE, HOST_RE].some((pattern) => pattern.test(text));

export { isUnsafeLabel };
