/* @layer renderer-other @kind logic */
import type { RuleFault } from '@rotp/mod-rules';
import { log } from '@app/log-bus';
import { noteStop } from '../run/note-stop';
import { stopMod } from '../run/stop-mod';

const stopRules = ({ modId, why, text }: RuleFault): void => {
  log.app(`[${modId}] The rules were stopped: ${text}`, 'error');
  stopMod(modId);
  noteStop(modId, why === 'steps' ? { kind: 'too-slow' } : { kind: 'fault', detail: text });
};

export { stopRules };
