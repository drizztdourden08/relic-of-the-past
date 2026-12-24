/* @layer renderer-app @kind constants */
import { CONTACT_TILES } from './drop-contact.constants';

const AROUND: readonly number[] = Array.from({ length: 2 * CONTACT_TILES + 1 }, (_unused, index) => index - CONTACT_TILES);

export { AROUND };
