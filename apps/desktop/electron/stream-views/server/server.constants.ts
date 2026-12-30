/* @layer electron-main @kind constants */
import { STREAM_ROUTES } from '@rotp/stream-views';

const SLICE_KINDS: ReadonlySet<string> = new Set(STREAM_ROUTES.flatMap(({ needs }) => needs));

const MS_PER_SECOND = 1000;

const MEGABIT = 1_000_000;

const MASK_BYTES = 4;

const FRAME_LIMITS = { final: 0x80, short: 126, medium: 65536 } as const;

const TARGET_BASE = 'http://stream.invalid';

const STYLE_TYPE = 'text/css';

const SCRIPT_TYPE = 'application/javascript';

const PLAIN_TYPE = 'text/plain; charset=utf-8';

const BINARY_TYPE = 'application/octet-stream';

const QUEUE_LIMIT_BYTES = 4 * 1024 * 1024;

const STUCK_LIMIT_BYTES = 6 * QUEUE_LIMIT_BYTES;

const CLIENT_FRAME_LIMIT_BYTES = 4096;

const WEBSOCKET_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const OPCODE = { text: 1, binary: 2, close: 8 } as const;

const STATUS_INTERVAL_MS = 1000;

const HOLD_STEP_MS = 8;

const PACK_LEVEL = 1;

const KEY_COOKIE = 'rotp-stream-key';

const PAGE_FILE = 'stream/index.html';

const SOUND_PAGE_FILE = 'stream-sound/index.html';

const STATIC_PREFIXES = ['/assets/', '/buttons/', '/hud-art/', '/stream/', '/stream-sound/'] as const;

const DEV_PAGE_PATH = '/stream/index.html';

const DEV_PAGE_BASE = '<base href="/stream/">';

const META_POLICY = /<meta\s+http-equiv="Content-Security-Policy"[^>]*>/;

const SAFE_RELATIVE_PATH = /^[\w-][\w.-]*(?:\/[\w-][\w.-]*)*$/;

const SPRITE_FILE = /^[\w-][\w.-]*\.png$/;

const COMMON_HEADERS = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'cross-origin-resource-policy': 'same-origin',
  'referrer-policy': 'no-referrer',
} as const;

const CONTENT_TYPES: ReadonlyMap<string, string> = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'],
  ['.wasm', 'application/wasm'],
]);

const LISTEN_REFUSALS: ReadonlyMap<string, 'port-in-use' | 'not-allowed' | 'address-gone'> = new Map([
  ['EADDRINUSE', 'port-in-use'],
  ['EACCES', 'not-allowed'],
  ['EADDRNOTAVAIL', 'address-gone'],
]);

export {
  BINARY_TYPE, CLIENT_FRAME_LIMIT_BYTES, COMMON_HEADERS, CONTENT_TYPES, DEV_PAGE_BASE, DEV_PAGE_PATH, FRAME_LIMITS, HOLD_STEP_MS, KEY_COOKIE,
  LISTEN_REFUSALS, MASK_BYTES, MEGABIT, META_POLICY, MS_PER_SECOND, OPCODE, PACK_LEVEL, PAGE_FILE, PLAIN_TYPE, QUEUE_LIMIT_BYTES, SAFE_RELATIVE_PATH,
  SCRIPT_TYPE, SLICE_KINDS, SOUND_PAGE_FILE, SPRITE_FILE, STATIC_PREFIXES, STATUS_INTERVAL_MS, STUCK_LIMIT_BYTES, STYLE_TYPE, TARGET_BASE,
  WEBSOCKET_GUID,
};
