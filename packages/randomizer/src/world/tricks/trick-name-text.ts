/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const trickNameText = (trick: string): Text => msg(`tricks:${trick}.name`);

export { trickNameText };
