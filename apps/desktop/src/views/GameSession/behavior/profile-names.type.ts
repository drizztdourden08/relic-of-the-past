/* @layer renderer-appshell @kind types */
import type { PackNames } from '@rotp/languages';

type ProfileNames = { buffer: ArrayBuffer; language: string | undefined; namePacks: PackNames[] };

type ProfileTextOptions = { vanillaSafe: boolean };

export type { ProfileNames, ProfileTextOptions };
