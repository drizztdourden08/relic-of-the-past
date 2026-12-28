/* @layer renderer-lib @kind types */
import type { SpriteReplacement } from '@rotp/hub-contracts';
import type { SpriteRefusal } from '@rotp/packs';

type StoredReplacement = { replacement: SpriteReplacement; sheet: Uint8Array | null };

type NamedRefusal = SpriteRefusal & { name: string };

export type { NamedRefusal, StoredReplacement };
