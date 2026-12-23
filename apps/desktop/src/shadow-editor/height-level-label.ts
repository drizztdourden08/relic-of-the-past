/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { HEIGHT_LEVEL_LABELS } from './height-level-label.constants';

const heightLevelLabel = (label: string): Text => HEIGHT_LEVEL_LABELS[label] ?? label;

export { heightLevelLabel };
