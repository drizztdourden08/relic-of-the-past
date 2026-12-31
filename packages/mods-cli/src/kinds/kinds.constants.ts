/* @layer packages @kind constants */
const KIND_TEXTS = import.meta.glob<string>('./files/*.md', { eager: true, query: '?raw', import: 'default' });

const KIND_ORDER = [
  'setting', 'page', 'window', 'command', 'rule', 'room', 'shop', 'person', 'enemy', 'item', 'tables', 'quest', 'hud-piece', 'online', 'colours', 'names', 'sprites', 'music', 'character', 'hud-layout', 'language',
] as const;

const PACK_FILE: Readonly<Record<string, string>> = {
  names: 'packs/names.rnames', sprites: 'packs/sprites.rspr', music: 'packs/music.msul',
  character: 'packs/character.rsp', 'hud-layout': 'packs/hud.rhud', language: 'packs/language.rlang',
};

const NEEDS_PACK: ReadonlySet<string> = new Set(['character', 'hud-layout', 'language']);

export { KIND_ORDER, KIND_TEXTS, NEEDS_PACK, PACK_FILE };
