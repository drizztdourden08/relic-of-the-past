/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { useLayoutNotices } from '../../hooks/useLayoutNotices';
import { useBannerEntries } from './behavior/useBannerEntries';
import { LayoutBanners } from './sub-components/LayoutBanners';
import { NotificationBanner } from './sub-components/NotificationBanner';
import type { LocationNotificationProps } from './LocationNotification.type';

const LocationNotification = ({ height = 0 }: LocationNotificationProps) => {
  const entries = useBannerEntries();
  const skin = useLayoutNotices(height);
  if (skin) return <LayoutBanners skin={skin} entries={entries} />;

  return (
    <HudBox className="location-notification-container">
      {entries.map(({ id, ...banner }) => <NotificationBanner key={id} {...banner} />)}
    </HudBox>
  );
};

export { LocationNotification };
