/* @layer bridge-wasm @kind logic */
import { clearExtraGlyphs, getModule, loadBakedLetters, readActiveDialogue, sessionPool } from '@rotp/game-core';
import { charsetOf } from './charset-of';
import { compose } from './compose';
import { heldLines } from './held-lines';
import { hasSessionEncoder } from './has-session-encoder';
import { sendModLines } from './send-mod-lines';

const composeModLines = (): void => {
  const { modLines, baseId } = sessionPool;
  const mod = getModule();
  if (mod === null || (modLines.length === 0 && !heldLines.any)) return;
  if (baseId !== null) {
    compose();
    return;
  }
  const dialogue = readActiveDialogue(mod);
  if (dialogue === null || !hasSessionEncoder(dialogue.code)) return;
  if (modLines.length === 0) {
    clearExtraGlyphs(mod);
    loadBakedLetters(mod);
  }
  sendModLines(mod, charsetOf(mod, dialogue, modLines), dialogue.code);
};

export { composeModLines };
