/* @layer shared-game @kind constants */
const BRACKET_RE = /\[[^\]]*\]/g;

const PARAM_RE = /^(\S+) (\d+)$/;

const REF_RE = /^@([a-z0-9][a-z0-9-]*)(?::([a-z0-9][a-z0-9-]*))?(?::(upper|title))?$/;

export { BRACKET_RE, PARAM_RE, REF_RE };
