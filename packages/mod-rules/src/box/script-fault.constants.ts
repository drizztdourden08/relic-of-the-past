/* @layer packages @kind constants */
const READING = { steps: 2_000_000_000, memoryBytes: 256 * 1024 * 1024 } as const;
const SYNTAX_FAULT = 'SyntaxError';

export { READING, SYNTAX_FAULT };
