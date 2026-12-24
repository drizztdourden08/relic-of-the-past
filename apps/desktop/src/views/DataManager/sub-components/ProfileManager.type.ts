/* @layer renderer-components @kind types */
import type { CreateProfileOptions, CreateProfileResult } from '@app/profiles/types';
import type { RomGap } from '../behavior/rom-gap-of.type';

interface ProfileManagerProps {
  profiles: Profile[];
  romStatuses: RomDisplayInfo[];
  romGap: RomGap | null;
  createFirst: boolean;
  onOpenRoms: () => void;
  onSelectProfile: (profile: Profile) => void;
  onCreateProfile: (opts: CreateProfileOptions) => Promise<CreateProfileResult>;
  onDeleteProfile: (id: string) => void;
  onRefresh: () => void;
  loadingProfile?: string | null;
}

export type { ProfileManagerProps };
