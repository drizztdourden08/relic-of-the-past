/* @layer shared-types @kind types */
import type { ServerStatus, StreamViewsSettings } from '@rotp/stream-views';

interface FeedConnectArgs { spriteFolder: string | null }

interface StreamViewsInvokeContract {
  'streamViews:getSettings': () => Promise<StreamViewsSettings>;
  'streamViews:saveSettings': (settings: StreamViewsSettings) => Promise<StreamViewsSettings>;
  'streamViews:newKey': () => Promise<StreamViewsSettings>;
  'streamViews:status': () => Promise<ServerStatus>;
  'streamViews:connectFeed': (args: FeedConnectArgs) => Promise<boolean>;
}

interface StreamViewsEventContract {
  'streamViews:statusChanged': (status: ServerStatus) => void;
  'streamViews:settingsChanged': (settings: StreamViewsSettings) => void;
}

interface StreamViewsApi {
  getSettings: StreamViewsInvokeContract['streamViews:getSettings'];
  saveSettings: StreamViewsInvokeContract['streamViews:saveSettings'];
  newKey: StreamViewsInvokeContract['streamViews:newKey'];
  status: StreamViewsInvokeContract['streamViews:status'];
  connectFeed: StreamViewsInvokeContract['streamViews:connectFeed'];
  onStatusChanged: (callback: StreamViewsEventContract['streamViews:statusChanged']) => () => void;
  onSettingsChanged: (callback: StreamViewsEventContract['streamViews:settingsChanged']) => () => void;
}

export type { FeedConnectArgs, StreamViewsApi, StreamViewsEventContract, StreamViewsInvokeContract };
