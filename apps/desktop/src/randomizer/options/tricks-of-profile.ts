/* @layer renderer-app @kind logic */
import { tricksOf } from '@rotp/randomizer';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const tricksOfProfile = (profile: { randomizer?: ProfileRandomizerConfig } | null | undefined): readonly string[] =>
  tricksOf(profile?.randomizer?.options.values ?? {}) ?? [];

export { tricksOfProfile };
