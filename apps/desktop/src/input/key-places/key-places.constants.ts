/* @layer renderer-lib @kind constants */
import type { KeyRowDef } from './key-places.type';

const KEY_ROWS: readonly KeyRowDef[] = [
  { x: 0, y: 0, keys: 'Escape' },
  { x: 2, y: 0, keys: 'F1 F2 F3 F4' },
  { x: 6.5, y: 0, keys: 'F5 F6 F7 F8' },
  { x: 11, y: 0, keys: 'F9 F10 F11 F12' },
  { x: 15.25, y: 0, keys: 'PrintScreen ScrollLock Pause' },
  { x: 0, y: 1.5, keys: 'Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace:2' },
  { x: 0, y: 2.5, keys: 'Tab:1.5 KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash:1.5' },
  { x: 0, y: 3.5, keys: 'CapsLock:1.75 KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter:2.25' },
  { x: 0, y: 4.5, keys: 'ShiftLeft:2.25 KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight:2.75' },
  {
    x: 0, y: 5.5,
    keys: 'ControlLeft:1.25 MetaLeft:1.25 AltLeft:1.25 Space:6.25 AltRight:1.25 MetaRight:1.25 ContextMenu:1.25 ControlRight:1.25',
  },
  { x: 15.25, y: 1.5, keys: 'Insert Home PageUp' },
  { x: 15.25, y: 2.5, keys: 'Delete End PageDown' },
  { x: 16.25, y: 4.5, keys: 'ArrowUp' },
  { x: 15.25, y: 5.5, keys: 'ArrowLeft ArrowDown ArrowRight' },
  { x: 18.5, y: 1.5, keys: 'NumLock NumpadDivide NumpadMultiply NumpadSubtract' },
  { x: 18.5, y: 2.5, keys: 'Numpad7 Numpad8 Numpad9 NumpadAdd' },
  { x: 18.5, y: 3.5, keys: 'Numpad4 Numpad5 Numpad6' },
  { x: 18.5, y: 4.5, keys: 'Numpad1 Numpad2 Numpad3 NumpadEnter' },
  { x: 18.5, y: 5.5, keys: 'Numpad0:2 NumpadDecimal' },
];

const TALL_KEYS: ReadonlySet<string> = new Set(['NumpadAdd', 'NumpadEnter']);

const TARGETS: Readonly<Record<string, string>> = {
  Escape: 'esc', PrintScreen: 'printscreen', ScrollLock: 'scrolllock', Pause: 'pause',
  Backquote: '`', Minus: '-', Equal: '=', Backspace: 'backspace', Tab: 'tab', BracketLeft: '[', BracketRight: ']',
  Backslash: '\\', CapsLock: 'capslock', Semicolon: ';', Quote: '\'', Enter: 'enter', Comma: ',', Period: '.', Slash: '/',
  ShiftLeft: 'shift-left', ShiftRight: 'shift-right', ControlLeft: 'ctrl-left', ControlRight: 'ctrl-right',
  MetaLeft: 'win-left', MetaRight: 'win-right', AltLeft: 'alt-left', AltRight: 'alt-right', Space: 'space', ContextMenu: 'menu',
  Insert: 'insert', Home: 'home', PageUp: 'pageup', Delete: 'delete', End: 'end', PageDown: 'pagedown',
  ArrowUp: 'up', ArrowLeft: 'left', ArrowDown: 'down', ArrowRight: 'right',
  NumLock: 'numlock', NumpadDivide: 'numpad-divide', NumpadMultiply: 'numpad-times', NumpadSubtract: 'numpad-minus',
  NumpadAdd: 'numpad-plus', NumpadEnter: 'numpad-enter', NumpadDecimal: 'numpad-dot',
};

const CAPS: Readonly<Record<string, string>> = {
  'numpad-divide': '/', 'numpad-times': '*', 'numpad-minus': '-', 'numpad-plus': '+', 'numpad-dot': '.', 'numpad-enter': 'enter',
};

const NAMED_CODE = /^(?:Key|Digit)(.)$|^(F\d+)$/;

const NUMPAD_CODE = /^Numpad(\d)$/;

const SIDE_TARGET = /-(?:left|right)$/;

const NUMPAD_TARGET = /^numpad-/;

const NUMPAD_ZONE = /^Num/;

const GAP_ROOM = 0.5;

export { CAPS, GAP_ROOM, KEY_ROWS, NAMED_CODE, NUMPAD_CODE, NUMPAD_TARGET, NUMPAD_ZONE, SIDE_TARGET, TALL_KEYS, TARGETS };
