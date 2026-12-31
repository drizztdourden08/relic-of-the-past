/* @layer packages @kind constants */
import engineFile from 'quickjs-wasi/quickjs.wasm';

declare const ROTP_APP_VERSION: string;
declare const ROTP_HUD_MESSAGES: Readonly<Record<string, string>>;
declare const ROTP_ICON_NAMES: readonly string[];

const APP_VERSION = ROTP_APP_VERSION;
const HUD_MESSAGES = ROTP_HUD_MESSAGES;
const ICON_NAMES = ROTP_ICON_NAMES;
const ENGINE_FILE = engineFile;

export { APP_VERSION, ENGINE_FILE, HUD_MESSAGES, ICON_NAMES };
