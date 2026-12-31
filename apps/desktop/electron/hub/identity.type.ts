/* @layer electron-main @kind types */
import type { Identity, Rights, SiteUser } from '@rotp/hub-contracts';

type MeResponse = { user: SiteUser; identities: Identity[]; rights: Rights; via: 'session' | 'device'; deviceId: string | null };

export type { MeResponse };
