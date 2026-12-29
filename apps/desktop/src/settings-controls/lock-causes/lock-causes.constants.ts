/* @layer renderer-app @kind constants */
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import type { GameSettings } from '@rotp/features';
import { developerLockProvider } from './developer-lock-provider';
import { hostLockProvider } from './host-lock-provider';
import { japaneseGraphicsLockProvider } from './japanese-graphics-lock-provider';
import { languageGraphicsLockProvider } from './language-graphics-lock-provider';
import { raceLockProvider } from './race-lock-provider';
import { trickLockProvider } from './trick-lock-provider';
import { vanillaSafeLockProvider } from './vanilla-safe-lock-provider';

const LOCK_CAUSE_PROVIDERS: readonly LockCauseProvider<GameSettings>[] = [
  raceLockProvider,
  trickLockProvider,
  hostLockProvider,
  developerLockProvider,
  vanillaSafeLockProvider,
  japaneseGraphicsLockProvider,
  languageGraphicsLockProvider,
];

export { LOCK_CAUSE_PROVIDERS };
