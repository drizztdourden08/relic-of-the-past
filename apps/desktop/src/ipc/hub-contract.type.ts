/* @layer shared-types @kind types */
import type { Identity, SiteUser } from '@rotp/hub-contracts';

type HubMe = {
  user: SiteUser;
  identities: Identity[];
  deviceLabel: string;
};

type HubLookup = {
  me: HubMe | null;
  notice: string | null;
};

interface HubInvokeContract {
  'hub:signOut': () => Promise<void>;
  'hub:me': () => Promise<HubLookup>;
}

export type { HubInvokeContract, HubLookup, HubMe };
