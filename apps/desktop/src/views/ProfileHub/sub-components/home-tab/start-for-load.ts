/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { checkLoadable } from '@rotp/game-core';
import { nav } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { ensureGameRunning } from './ensure-game-running';
import { TOAST_DURATION_MS } from './home-tab.constants';

const refusalOf = (buffer: ArrayBuffer | null, t: I18n['t']): string | null => {
  if (!buffer) return t('profiles:home.load.unreadable');
  const verdict = checkLoadable(buffer);
  if (verdict.ok) return null;
  if (verdict.reason === 'not-a-state') return t('profiles:home.load.stale', { reason: t('profiles:home.load.reason.not-a-state') });
  const reason = verdict.stamp
    ? t('profiles:home.load.reason.other-format', { app: verdict.stamp.app })
    : t('profiles:home.load.reason.unknown-format');
  return t('profiles:home.load.stale', { reason });
};

const startForLoad = async (buffer: ArrayBuffer | null, isGameRunning: boolean, onStartGame: () => void, t: I18n['t']): Promise<boolean> => {
  const refusal = refusalOf(buffer, t);
  if (refusal === null) {
    const ready = await ensureGameRunning(isGameRunning, onStartGame);
    if (ready) nav.close();
    return ready;
  }
  toast({ message: refusal, variant: 'danger', duration: TOAST_DURATION_MS });
  return false;
};

export { startForLoad };
