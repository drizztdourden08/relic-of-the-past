/* @layer renderer-components @kind constants */
import type { ContentKind } from '@rotp/mods';

const OFFER_NAMES: Readonly<Partial<Record<ContentKind, 'hud' | 'language' | 'character'>>> = { hud: 'hud', language: 'language', character: 'character' };

export { OFFER_NAMES };
