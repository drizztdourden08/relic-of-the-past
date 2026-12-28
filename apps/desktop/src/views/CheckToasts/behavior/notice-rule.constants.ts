/* @layer renderer-components @kind constants */
const NAMED_TOKENS: readonly string[] = ['item', 'player', 'other'];

const NAME_MARK = '\u0001';

const PLACEHOLDER = /(\{\w+\})/;

const CAPTURE_OF_NUMBER = '\\d+';

const CAPTURE_OF_TEXT = '.+';

const COUNT = 'count';

const STATUS = 'status';

export { CAPTURE_OF_NUMBER, CAPTURE_OF_TEXT, COUNT, NAME_MARK, NAMED_TOKENS, PLACEHOLDER, STATUS };
