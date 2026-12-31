/* @layer renderer-other @kind logic */
import { memoryOfRules } from './memory-of-rules';
import { rulesNow } from './rules-now';
import type { WantedRules } from './rules.type';
import { sameRules } from './same-rules';
import { startRules } from './start-rules';

const syncRules = async (wanted: readonly WantedRules[]): Promise<void> => {
  const { running } = rulesNow;
  if (!sameRules(running?.wanted ?? [], wanted)) {
    await startRules(wanted, memoryOfRules);
    return;
  }
  if (running === null) return;
  running.order.forEach(({ modId, box }) => {
    const now = wanted.find(({ id }) => id === modId);
    const before = running.wanted.find(({ id }) => id === modId);
    if (now !== undefined && now.settings !== before?.settings) box.change(now.settings);
  });
  rulesNow.running = { ...running, wanted };
};

export { syncRules };
