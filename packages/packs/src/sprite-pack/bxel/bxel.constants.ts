/* @layer shared-storage @kind constants */
const BXEL_FILE_EXTENSION = '.bxanim';

const BXEL_MIMETYPE = 'application/vnd.bxel.animation+zip';

const BXEL_FORMAT_VERSION = 4;

const BXEL_ENTRIES = { mimetype: 'mimetype', manifest: 'manifest.json', document: 'animation.json', cels: 'cels/' } as const;

const BXEL_WRITER = { app: 'Relic of the Past', version: '1.0.0' } as const;

const BXEL_ID_ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz';

const BXEL_ID_LENGTH = 12;

const BXEL_ID_PREFIX = {
  animation: 'anm', frame: 'afr', pose: 'tag', sprite: 'spr', spriteFrame: 'frm', palette: 'bnk', swatch: 'sw', layer: 'lay', cel: 'cel',
} as const;

const BXEL_NAME_MAX = 64;

const BXEL_PALETTE_CAP = 256;

const BXEL_SHEET = { pose: 'sheet', label: 'All tiles' } as const;

const BXEL_STILL_FRAMES = 12;

const BXEL_LIMITS = { fileBytes: 32 * 1024 * 1024, entries: 5000 } as const;

const FRAME_MS = 1000 / 60;

const UNLOCKED = { pixels: false, transparency: false, position: false };

const CORNER = { x2: 0, y2: 0 };

const NO_COLOR = '#000000';

const UNKNOWN_SLOT = -1;

const HEX = 16;

const CRC_DIGITS = 8;

export {
  BXEL_ENTRIES, BXEL_FILE_EXTENSION, BXEL_FORMAT_VERSION, BXEL_ID_ALPHABET, BXEL_ID_LENGTH, BXEL_ID_PREFIX, BXEL_LIMITS,
  BXEL_MIMETYPE, BXEL_NAME_MAX, BXEL_PALETTE_CAP, BXEL_SHEET, BXEL_STILL_FRAMES, BXEL_WRITER, CORNER, CRC_DIGITS, FRAME_MS,
  HEX, NO_COLOR, UNKNOWN_SLOT, UNLOCKED,
};
