/* @layer electron-main @kind logic */
import { randomBytes } from 'crypto';
import { KEY_BYTES } from './host.constants';

const newNetworkKey = (): string => randomBytes(KEY_BYTES).toString('base64url');

export { newNetworkKey };
