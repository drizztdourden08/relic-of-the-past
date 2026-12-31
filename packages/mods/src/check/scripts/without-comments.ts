/* @layer packages @kind logic */
const PARTS_RE = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/g;

const withoutComments = (code: string): string =>
  code.replace(PARTS_RE, (part) => (part.startsWith('/') ? part.replace(/[^\n]/g, ' ') : part));

export { withoutComments };
