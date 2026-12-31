/* @layer packages @kind constants */
const SPACE_RE = /[ \t\r\n]*/y;
const STRING_RE = /"(?:[^"\\\p{Cc}]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"/uy;
const PLAIN_RE = /(?:-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)(?![\w.])/y;

export { PLAIN_RE, SPACE_RE, STRING_RE };
