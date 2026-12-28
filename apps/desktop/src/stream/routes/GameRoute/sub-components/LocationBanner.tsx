/* @layer renderer-app @kind component */
import { SCREEN_DISMISS_MS } from '@app/hooks/hooks.constants';
import { HudBox } from '@app/primitives/HudBox';
import { NotificationBanner } from '@app/views/LocationNotification/sub-components/NotificationBanner';
import type { LocationBannerProps } from '../GameRoute.type';

const LocationBanner = ({ text }: LocationBannerProps) => (
  <HudBox className="location-notification-container">
    {text !== null && <NotificationBanner key={text} title={text} dismissMs={SCREEN_DISMISS_MS} variant="screen" />}
  </HudBox>
);

export { LocationBanner };
