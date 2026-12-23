/* @layer shared-game @kind types */
import type { LanguageSet } from '../types';

type NamedParts = { texts: string[]; screens: LanguageSet['screens'] };

export type { NamedParts };
