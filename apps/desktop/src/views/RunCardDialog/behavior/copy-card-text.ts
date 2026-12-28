/* @layer renderer-components @kind logic */
import { runCardText } from '@rotp/design';
import type { RunCardContent } from '@rotp/design';

const copyCardText = (card: RunCardContent): Promise<boolean> =>
  navigator.clipboard.writeText(runCardText(card)).then(() => true, () => false);

export { copyCardText };
