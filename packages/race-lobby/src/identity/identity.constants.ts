/* @layer packages @kind constants */
const SIGNED_TYPES: ReadonlySet<string> = new Set([
  'identity.proof', 'race.report', 'race.begin', 'race.cancel', 'race.end', 'race.late', 'member.remove',
]);

const SIGN_TEXT_MAX = 8192;

export { SIGNED_TYPES, SIGN_TEXT_MAX };
