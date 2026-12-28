/* @layer electron-main @kind constants */
const LOOPBACK_ADDRESS = '127.0.0.1';

const KEY_BYTES = 16;

const SPRITE_FOLDER = /^(?!\.)[^\\/:*?"<>|\0]+$/;

const SETTINGS_PATH = ['config', 'stream-views.json'] as const;

export { KEY_BYTES, LOOPBACK_ADDRESS, SETTINGS_PATH, SPRITE_FOLDER };
