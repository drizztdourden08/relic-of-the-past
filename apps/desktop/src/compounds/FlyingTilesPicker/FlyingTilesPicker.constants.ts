/* @layer renderer-components @kind constants */
const CARD_MIN_WIDTH = 144;

const KEY_STEPS: Readonly<Record<string, number>> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const MARK_SLOTS: readonly number[] = [1, 2, 3];

export { CARD_MIN_WIDTH, KEY_STEPS, MARK_SLOTS };
