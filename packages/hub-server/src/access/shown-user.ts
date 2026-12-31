/* @layer hub-core @kind logic */
import type { HubUser, SiteUser } from '@rotp/hub-contracts';
import type { SiteConfig } from '../site-config.type';
import { siteUserOf } from './site-user';

const shownUserOf = (user: HubUser, site: SiteConfig): SiteUser => ({ ...siteUserOf(user, site), avatarUrl: null });

export { shownUserOf };
