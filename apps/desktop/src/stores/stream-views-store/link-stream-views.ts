/* @layer renderer-app @kind logic */
import { hostApi } from '@drizztdourden08/brock-react';
import type { StreamViewsLink } from './stream-views-store.type';

const linkStreamViews = ({ takeSettings, takeStatus }: StreamViewsLink): void => {
  const api = hostApi()?.streamViews;
  if (!api) return;
  api.onSettingsChanged(takeSettings);
  api.onStatusChanged(takeStatus);
  void api.getSettings().then(takeSettings);
  void api.status().then(takeStatus);
};

export { linkStreamViews };
