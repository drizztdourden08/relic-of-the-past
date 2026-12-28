/* @layer store-site @kind constants */
import type { IconifyIcon } from '@iconify/react/offline';
import musicIcon from '@iconify-icons/lucide/music';
import characterIcon from '@iconify-icons/lucide/person-standing';
import languageIcon from '@iconify-icons/lucide/languages';
import namesIcon from '@iconify-icons/lucide/tags';
import hudIcon from '@iconify-icons/lucide/layout-dashboard';
import spritesIcon from '@iconify-icons/lucide/ghost';
import type { StoreKind } from '@rotp/hub-contracts';

const STORE_KINDS: readonly StoreKind[] = ['music', 'character', 'language', 'names', 'hud'];

const KIND_LABELS: Record<StoreKind, string> = {
  music: 'music',
  character: 'character',
  language: 'language',
  names: 'names',
  hud: 'HUD',
  sprites: 'sprites',
};

const KIND_PLURALS: Record<StoreKind, string> = {
  music: 'Music packs',
  character: 'Characters',
  language: 'Languages',
  names: 'Names packs',
  hud: 'HUDs',
  sprites: 'Sprite packs',
};

const KIND_SECTIONS: Record<StoreKind, string> = {
  music: 'music',
  character: 'characters',
  language: 'languages',
  names: 'names',
  hud: 'huds',
  sprites: 'sprites',
};

const KIND_ICONS: Record<StoreKind, IconifyIcon> = {
  music: musicIcon,
  character: characterIcon,
  language: languageIcon,
  names: namesIcon,
  hud: hudIcon,
  sprites: spritesIcon,
};

export { STORE_KINDS, KIND_LABELS, KIND_PLURALS, KIND_SECTIONS, KIND_ICONS };
