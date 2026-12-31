/* @layer packages @kind constants */
const ICON_SETS = 'apps/desktop/node_modules/@drizztdourden08/tessera/src/primitives/icon-sets';
const ICON_RE = /^ {2}'?([a-z][a-z0-9-]*)'?:/gm;
const WANTED_MESSAGE_RE = /^(?:issue|variable)\./;

export { ICON_RE, ICON_SETS, WANTED_MESSAGE_RE };
