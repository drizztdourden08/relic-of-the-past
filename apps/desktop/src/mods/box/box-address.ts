/* @layer renderer-app @kind logic */
import { detectHost } from '@drizztdourden08/brock-core';
import { boxRounds } from './box-rounds';
import { MOD_BOX_SCHEME } from './box-scheme.constants';
import { BOX_PAGE } from './box.constants';

const boxAddress = (modId: string): string =>
  (detectHost() === 'electron' ? `${MOD_BOX_SCHEME}://${modId}-${boxRounds.of(modId)}/` : new URL(BOX_PAGE, window.location.href).href);

export { boxAddress };
