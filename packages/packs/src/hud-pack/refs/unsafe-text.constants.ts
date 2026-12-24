/* @layer shared-storage @kind constants */
const MARKUP_RE = /<(?:[!/?]|[a-z][^\s<>/]*[\s/>])|&(?:#\d+|#x[\da-f]+|lt|gt);/i;

const STYLE_CODE_RE = /(?:url|image-set|image|src|cross-fade|expression)\(|@import/i;

const ADDRESS_RE = /:\/\/|\/\/[^\s/]|\\|\bwww\.|\b(?:javascript|vbscript|mailto):|\b(?:https?|ftp|blob|tel|intent):\S|\bfile:\/|\bdata:[a-z]*[/,;]/i;

const HOST_RE = /[a-z\d]\.(?:com|net|org|info|xyz|gg|ru)\b/i;

const PLAIN_LINK_RE = /https:\/\/[^\s<>"'\\]+/gi;

const FORMULA_KEYS: ReadonlySet<string> = new Set(['expr', 'when']);

export { ADDRESS_RE, FORMULA_KEYS, HOST_RE, MARKUP_RE, PLAIN_LINK_RE, STYLE_CODE_RE };
