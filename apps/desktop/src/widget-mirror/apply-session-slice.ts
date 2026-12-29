/* @layer renderer-app @kind logic */
import { useSessionStore } from '@drizztdourden08/brock-randomizer/renderer';
import { setForeignOwners } from '@app/game/randomizer-client/session-store/set-foreign-owners';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { standInSession } from './stand-in-session';
import type { SessionSlice } from './widget-mirror.type';

const applySessionSlice = ({ kind, status, placement, foreignOwners, streamer }: SessionSlice): void => {
  useHudSettingsStore.getState().setHudSettings({ streamer });
  const store = useSessionStore.getState();
  store.setSession(kind === null ? null : standInSession(kind, status), placement);
  store.setStatus(status);
  setForeignOwners(foreignOwners);
};

export { applySessionSlice };
