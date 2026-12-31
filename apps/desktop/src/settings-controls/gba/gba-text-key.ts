/* @layer renderer-app @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const gbaTextKey = (name: string): MessageKey => `gba:${name}` as MessageKey;

export { gbaTextKey };
