/* @layer renderer-app @kind hook */
import { create } from 'zustand';
import { hostApi } from '@drizztdourden08/brock-react';
import { normalizeSettings, stoppedStatus } from '@rotp/stream-views';
import type { ServerStatus, StreamViewsSettings } from '@rotp/stream-views';
import { linkStreamViews } from './link-stream-views';
import type { StreamViewsState } from './stream-views-store.type';

const useStreamViewsStore = create<StreamViewsState>()((set, get) => {
  const takeSettings = (settings: StreamViewsSettings): void => set({ settings, enabled: settings.enabled });

  const takeStatus = (status: ServerStatus): void => set({ status });

  const save = async (settings: StreamViewsSettings): Promise<void> => {
    takeSettings(settings);
    const saved = await hostApi()?.streamViews.saveSettings(settings);
    if (saved) takeSettings(saved);
  };

  const change = (patch: Partial<StreamViewsSettings>): void => void save({ ...get().settings, ...patch });

  linkStreamViews({ takeSettings, takeStatus });

  return {
    settings: normalizeSettings(null),
    status: stoppedStatus(),
    enabled: false,
    toggle: () => change({ enabled: !get().enabled }),
    change,
    changeRoute: (id, patch) => {
      const { routes } = get().settings;
      change({ routes: { ...routes, [id]: { ...routes[id], ...patch } } });
    },
    newKey: () => void hostApi()?.streamViews.newKey().then(takeSettings),
    retry: () => void save({ ...get().settings, enabled: false }).then(() => save({ ...get().settings, enabled: true })),
  };
});

export { useStreamViewsStore };
