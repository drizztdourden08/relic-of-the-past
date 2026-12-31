/* @layer packages @kind constants */
const QUOTED_RE = /(['"`])((?:(?!\1)[^\n\\])*)\1/g;
const GAP_RE = /\$\{[^}]*\}/;

export { GAP_RE, QUOTED_RE };
