/* @layer renderer-app @kind logic */
import { createElement } from 'react';
import type { ReactNode } from 'react';
import type { ControlContext } from '../settings-controls.type';
import { NotificationsRow } from './NotificationsRow';

const renderNotificationsControl = (key: string, ctx: ControlContext): ReactNode | null =>
  (key === 'notifications' ? createElement(NotificationsRow, ctx) : null);

export { renderNotificationsControl };
