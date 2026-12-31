/* @layer renderer-app @kind logic */
import { settings } from '@drizztdourden08/brock-react';

const showSpritePacks = (): void => { settings.set('spriteReplacement', true); };

export { showSpritePacks };
