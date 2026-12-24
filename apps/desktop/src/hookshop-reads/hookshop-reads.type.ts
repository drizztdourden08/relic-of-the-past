/* @layer renderer-lib @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

type HookshopFailure = { ok: false; error: Text; signedOut: boolean };

type HookshopRead<T> = { ok: true; data: T } | HookshopFailure;

export type { HookshopFailure, HookshopRead };
