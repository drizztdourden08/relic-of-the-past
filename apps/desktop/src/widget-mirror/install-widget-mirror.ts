/* @layer renderer-app @kind logic */
import { widgetWindowId } from '@drizztdourden08/brock-react';
import { isMirroredWidget } from './is-mirrored-widget';
import { prepareWidgetWindow } from './prepare-widget-window';
import { shareGameWithWidgets } from './share-game-with-widgets';

const installWidgetMirror = (): void => {
  const id = widgetWindowId();
  if (id === null) shareGameWithWidgets();
  else if (isMirroredWidget(id)) prepareWidgetWindow();
};

export { installWidgetMirror };
