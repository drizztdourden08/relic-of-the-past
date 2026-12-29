/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { rotpAutomationFlags } from '../automation/rotp-automation-flags';
import { openLocalLink } from '../together-link/open-local-link';
import { TOGETHER_FLAG } from '../together-link/together-link.constants';

const togetherLinkHandlers: HandlerGroup = {
  id: 'together-link',
  devOnly: true,
  register: () => {
    if (rotpAutomationFlags.flagValue(TOGETHER_FLAG) !== null) openLocalLink();
  },
};

export { togetherLinkHandlers };
