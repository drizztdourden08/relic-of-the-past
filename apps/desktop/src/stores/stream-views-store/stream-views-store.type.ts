/* @layer renderer-app @kind types */
import type { RouteId, RouteSettings, ServerStatus, StreamViewsSettings } from '@rotp/stream-views';

interface StreamViewsState {
  settings: StreamViewsSettings;
  status: ServerStatus;
  enabled: boolean;
  toggle: () => void;
  change: (patch: Partial<StreamViewsSettings>) => void;
  changeRoute: (id: RouteId, patch: Partial<RouteSettings>) => void;
  newKey: () => void;
  retry: () => void;
}

interface StreamViewsLink {
  takeSettings: (settings: StreamViewsSettings) => void;
  takeStatus: (status: ServerStatus) => void;
}

export type { StreamViewsLink, StreamViewsState };
