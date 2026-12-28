/* @layer renderer-components @kind constants */
const MIN_SHARED_LETTERS = 3;
const MIN_SHARED_PART = 0.4;
const LONGEST_TAIL = 20;
const WORD_EDGE = /[\s(/（）・：]/;
const UNSPACED_LETTER = /[\u3040-\u30ff\u4e00-\u9fff]/;

export { LONGEST_TAIL, MIN_SHARED_LETTERS, MIN_SHARED_PART, UNSPACED_LETTER, WORD_EDGE };
