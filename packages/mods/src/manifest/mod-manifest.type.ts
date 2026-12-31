/* @layer packages @kind types */
import type { z } from 'zod';
import type { modManifestSchema } from './mod-manifest-schema';

type ModManifest = z.infer<typeof modManifestSchema>;

type ModSetting = ModManifest['adds']['settings'][number];

type ModPage = ModManifest['adds']['pages'][number];

type ModAccess = ModManifest['access'][number];

type ModValue = ModSetting['initial'];

export type { ModAccess, ModManifest, ModPage, ModSetting, ModValue };
