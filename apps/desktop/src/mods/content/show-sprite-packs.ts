/* @layer renderer-app @kind logic */
import { settings } from '@drizztdourden08/brock-react';

const showSpritePacks = async (): Promise<void> => { await settings.set('spriteReplacement', true); };

export { showSpritePacks };
