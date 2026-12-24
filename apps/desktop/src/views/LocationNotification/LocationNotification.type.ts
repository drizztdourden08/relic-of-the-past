/* @layer renderer-hud @kind types */
import type { LayoutNoticeSkin } from '../../hooks/hooks.type';

interface LocationNotificationProps {
  height?: number;
}

interface NotificationBannerProps {
  title: string;
  subtitle?: string;
  dismissMs: number;
  variant: 'screen' | 'transition';
}

interface BannerEntry extends NotificationBannerProps {
  id: string;
}

interface LayoutBannersProps {
  skin: LayoutNoticeSkin;
  entries: readonly BannerEntry[];
}

export type { BannerEntry, LayoutBannersProps, LocationNotificationProps, NotificationBannerProps };
