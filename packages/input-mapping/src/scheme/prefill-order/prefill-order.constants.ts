/* @layer shared-input @kind constants */
const FACE_ORDER: readonly string[] = ['NORTH', 'WEST', 'EAST', 'SOUTH'];

const DPAD_ORDER: readonly string[] = ['DPAD_UP', 'DPAD_LEFT', 'DPAD_RIGHT', 'DPAD_DOWN'];

const PREFILL_ORDER: readonly string[] = [...FACE_ORDER, ...DPAD_ORDER];

const TOUCH_PREFILL_ORDER: readonly string[] = [
  ...FACE_ORDER, 'LEFT_SHOULDER', 'RIGHT_SHOULDER', 'LEFT_TRIGGER', 'RIGHT_TRIGGER', ...DPAD_ORDER,
];

export { PREFILL_ORDER, TOUCH_PREFILL_ORDER };
