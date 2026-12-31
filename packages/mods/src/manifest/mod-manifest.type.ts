/* @layer packages @kind types */
import type { z } from 'zod';
import type { modManifestSchema } from './mod-manifest-schema';

type ModManifest = z.infer<typeof modManifestSchema>;

type ModSetting = ModManifest['adds']['settings'][number];

type ModPage = ModManifest['adds']['pages'][number];

type ModAccess = ModManifest['access'][number];

type ModAction = ModManifest['adds']['actions'][number];

type ModColours = ModManifest['adds']['colours'];

type ModContentFile = ModManifest['adds']['content'][number];

type ModNeed = ModManifest['needs'][number];

type ModHudValues = ModManifest['adds']['values'];

type ModValue = ModSetting['initial'];

export type { ModAccess, ModAction, ModColours, ModContentFile, ModHudValues, ModManifest, ModNeed, ModPage, ModSetting, ModValue };
