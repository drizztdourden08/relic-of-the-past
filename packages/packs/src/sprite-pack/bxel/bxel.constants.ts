/* @layer shared-storage @kind constants */
const BXEL_FILE_EXTENSION = '.bxanim';

const BXEL_MIMETYPE = 'application/vnd.bxel.animation+zip';

const BXEL_FORMAT_VERSION = 4;

const BXEL_ENTRIES = { mimetype: 'mimetype', manifest: 'manifest.json', document: 'animation.json', cels: 'cels/' } as const;

const BXEL_ID_ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz';

const BXEL_ID_PREFIX = {
  animation: 'anm', frame: 'afr', pose: 'tag', sprite: 'spr', spriteFrame: 'frm', palette: 'bnk', swatch: 'sw', layer: 'lay', cel: 'cel',
} as const;

const BXEL_NAME_RE = /^[A-Za-z0-9 _-]{1,64}$/;

const BXEL_LINK_FORMAT = 'rotp-bxel-link';

const BXEL_LINK_VERSION = 1;

const BXEL_LINK_FILE = 'rotp-link.json';

export {
  BXEL_ENTRIES, BXEL_FILE_EXTENSION, BXEL_FORMAT_VERSION, BXEL_ID_ALPHABET, BXEL_ID_PREFIX, BXEL_LINK_FILE, BXEL_LINK_FORMAT,
  BXEL_LINK_VERSION, BXEL_MIMETYPE, BXEL_NAME_RE,
};
