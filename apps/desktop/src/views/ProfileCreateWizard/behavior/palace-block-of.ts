/* @layer renderer-components @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { PALACE_BLOCKS } from '../ProfileCreateWizard.constants';
import type { PalaceFacts } from '../ProfileCreateWizard.type';

const palaceBlockOf = ({ hasSupplement, experimental, preset }: PalaceFacts): Message | null => {
  if (!hasSupplement) return PALACE_BLOCKS.noRom;
  if (!experimental) return PALACE_BLOCKS.noExperimental;
  if (preset === 'vanilla') return PALACE_BLOCKS.vanilla;
  return null;
};

export { palaceBlockOf };
