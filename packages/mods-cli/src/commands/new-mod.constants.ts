/* @layer packages @kind constants */
const GIT_IGNORE = '*.rmod\nnode_modules/\n';

const JS_CONFIG = `${JSON.stringify({
  compilerOptions: { checkJs: true, strict: false, target: 'ES2023', module: 'ES2022', moduleDetection: 'force', lib: ['ES2023', 'DOM', 'DOM.Iterable'], types: [] },
  include: ['**/*.js', 'types/*.d.ts'],
}, null, 2)}\n`;

const PACK_PATH_RE = /^packs\/[^/]+\.[a-z]+\//;

export { GIT_IGNORE, JS_CONFIG, PACK_PATH_RE };
