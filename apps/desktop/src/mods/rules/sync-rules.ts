/* @layer renderer-app @kind logic */
import { liveProof } from '@app/game/race-proof/live-proof';
import { memoryOfRules } from './memory-of-rules';
import { rulesNow } from './rules-now';
import type { WantedRules } from './rules.type';
import { sameRules } from './same-rules';
import { startRules } from './start-rules';

const syncRules = async (wanted: readonly WantedRules[]): Promise<void> => {
  const { running } = rulesNow;
  if (running !== null && liveProof.current !== null) return;
  if (!sameRules(running?.wanted ?? [], wanted)) {
    await startRules(wanted, memoryOfRules);
    return;
  }
  if (running === null) return;
  wanted.filter(({ settings }, at) => settings !== running.wanted[at]?.settings).forEach(({ id, settings }) => { running.dispatcher.change(id, settings); });
  rulesNow.running = { ...running, wanted };
};

export { syncRules };
