/* @layer package @kind logic */
import { HEAD_BYTES, HIDE_MARK, WIRE_VERSION } from './wire.constants';

const isHideMessage = (bytes: Uint8Array): boolean => bytes.length >= HEAD_BYTES && bytes[0] === HIDE_MARK && bytes[1] === WIRE_VERSION;

export { isHideMessage };
