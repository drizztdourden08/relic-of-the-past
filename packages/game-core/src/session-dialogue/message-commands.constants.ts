/* @layer bridge-wasm @kind constants */
import type { SpeechStyle } from '../receipt-text/receipt-line.type';

const ROW_COMMANDS: readonly string[] = ['', '[2]', '[3]'];
const SCROLL_COMMAND = '[Scroll]';
const WAIT_COMMAND = '[Waitkey]';
const CHOOSE_COMMAND = '[Choose]';
const CHOOSE_ROW_COMMAND = '[Choose3]';
const STYLE_COMMANDS: Readonly<Record<SpeechStyle, string>> = {
  maiden: '[Speed 02][Position 01][Window 02]',
  telepathy: '[Window 02][Speed 03]',
  tile: '[Window 02]',
  fortune: '[Position 01]',
};

export { ROW_COMMANDS, SCROLL_COMMAND, WAIT_COMMAND, CHOOSE_COMMAND, CHOOSE_ROW_COMMAND, STYLE_COMMANDS };
