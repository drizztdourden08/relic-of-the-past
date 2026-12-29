/* @layer electron-main @kind logic */
import { MessageChannelMain } from 'electron';
import { FEED_PORT_CHANNEL, stoppedStatus } from '@rotp/stream-views';
import type { StreamViewsSettings } from '@rotp/stream-views';
import { createServerRunner } from './create-server-runner';
import { SPRITE_FOLDER } from './host.constants';
import type { FeedRequest, HostDeps, StreamViewsHost } from './host.type';
import { newNetworkKey } from './new-network-key';
import { readStreamSettings } from './read-stream-settings';
import { serverConfigOf } from './server-config-of';
import { writeStreamSettings } from './write-stream-settings';

const createStreamViewsHost = (deps: HostDeps): StreamViewsHost => {
  const { settingsFile, onSettings } = deps;
  const runner = createServerRunner(deps);
  const state: { settings: StreamViewsSettings | null; spriteFolder: string | null } = { settings: null, spriteFolder: null };

  const apply = (settings: StreamViewsSettings): StreamViewsSettings => {
    state.settings = settings;
    if (settings.enabled) runner.ensure().configure(serverConfigOf(settings, deps, state.spriteFolder));
    else runner.halt(stoppedStatus());
    onSettings(settings);
    return settings;
  };

  const getSettings = async (): Promise<StreamViewsSettings> => state.settings ?? readStreamSettings(settingsFile);

  const saveSettings = async (raw: unknown): Promise<StreamViewsSettings> => apply(await writeStreamSettings(settingsFile, raw));

  const connectFeed = ({ sender, spriteFolder }: FeedRequest): boolean => {
    const child = runner.child();
    const { settings } = state;
    if (!child || !settings) return false;
    const folder = spriteFolder !== null && SPRITE_FOLDER.test(spriteFolder) ? spriteFolder : null;
    if (folder !== state.spriteFolder) {
      state.spriteFolder = folder;
      child.configure(serverConfigOf(settings, deps, folder));
    }
    const { port1, port2 } = new MessageChannelMain();
    child.feed(port1);
    sender.postMessage(FEED_PORT_CHANNEL, null, [port2]);
    return true;
  };

  return {
    start: async () => void apply(await readStreamSettings(settingsFile)),
    getSettings,
    saveSettings,
    newKey: async () => saveSettings({ ...(await getSettings()), networkKey: newNetworkKey() }),
    status: runner.status,
    connectFeed,
    stop: () => runner.halt(stoppedStatus()),
  };
};

export { createStreamViewsHost };
