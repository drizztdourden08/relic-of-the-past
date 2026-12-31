/* @layer renderer-app @kind logic */
import { isOnlineProfile } from '../is-online-profile';
import type { NotificationOption } from './notifications.type';

const isOptionShown = ({ online, reviewer }: NotificationOption, isReviewer: boolean): boolean =>
  (!online || isOnlineProfile()) && (reviewer !== true || isReviewer);

export { isOptionShown };
