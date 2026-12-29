/* @layer package @kind logic */
import { MAX_TEXT } from '../wire.constants';

const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= MAX_TEXT;

export { isText };
