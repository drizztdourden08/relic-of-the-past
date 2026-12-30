/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactNode } from 'react';
import type { ControlContext } from '../settings-controls.type';
import { OriginalPictureRow } from './OriginalPictureRow';
import { SwipeKeyRow } from './SwipeKeyRow';

const renderOriginalPictureControl = (key: string, ctx: ControlContext): ReactNode | null => {
  if (key === 'pictureSwipe') return createElement(OriginalPictureRow, ctx);
  return key === 'pictureSwipeKey' ? createElement(SwipeKeyRow, ctx) : null;
};

export { renderOriginalPictureControl };
