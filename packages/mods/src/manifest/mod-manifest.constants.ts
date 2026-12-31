/* @layer packages @kind constants */
const MOD_FORMAT = 'rotp-mod';
const MOD_FORMAT_VERSION = 1;
const MOD_API_VERSION = '0.1';
const MOD_MANIFEST_FILE = 'mod.json';

const MOD_ID_RE = /^[a-z][a-z0-9-]{2,39}$/;
const MOD_KEY_RE = /^[a-z][A-Za-z0-9-]{0,39}$/;
const MOD_VERSION_RE = /^\d+\.\d+\.\d+$/;
const MOD_LANGUAGE_RE = /^[a-z]{2}$/;
const MOD_PACK_RE = {
  sprites: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.rspr$/,
  music: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.msul$/,
  names: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.rnames$/,
  hud: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.rhud$/,
  language: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.rlang$/,
  character: /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.rsp$/,
} as const;
const MOD_FILE_RE = /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.js$/;

const MOD_PICTURE_RE = /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:png|jpg|webp)$/;

const MOD_TEXT_LIMITS = { short: 60, long: 400, value: 120, changes: 2_000 } as const;
const MOD_LIST_LIMITS = { settings: 60, pages: 20, actions: 30, options: 20, access: 10, content: 20, needs: 10, hud: 10, values: 40, hosts: 10, rooms: 24, people: 28, items: 32 } as const;

const MOD_LEVELS = ['content', 'boxed'] as const;
const MOD_PLACES = ['page', 'window'] as const;
const MOD_ACTION_PLACES = ['menu', 'title-bar'] as const;
const MOD_HUD_FILE_RE = /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.json$/;
const MOD_VALUE_RE = /^[a-z][a-z0-9_]{0,30}$/;
const MOD_HUD_SPOTS = ['top-left', 'top', 'top-right', 'left', 'right', 'bottom-left', 'bottom', 'bottom-right'] as const;
const MOD_HOST_RE = /^(?:\*\.)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;
const MOD_COLOUR_RE = /^#[0-9a-f]{6}$/;
const MOD_ICON_RE = /^[a-z][a-z0-9-]{0,39}$/;

export {
  MOD_ACTION_PLACES, MOD_API_VERSION, MOD_COLOUR_RE, MOD_FILE_RE, MOD_FORMAT, MOD_FORMAT_VERSION, MOD_HOST_RE, MOD_HUD_FILE_RE, MOD_HUD_SPOTS, MOD_ICON_RE, MOD_ID_RE, MOD_KEY_RE, MOD_LANGUAGE_RE, MOD_LEVELS, MOD_LIST_LIMITS,
  MOD_MANIFEST_FILE, MOD_PACK_RE, MOD_PICTURE_RE, MOD_PLACES, MOD_TEXT_LIMITS, MOD_VALUE_RE, MOD_VERSION_RE,
};
