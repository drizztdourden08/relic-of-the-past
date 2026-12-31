/* @layer packages @kind constants */
import { RULE_HOOKS } from '@rotp/mod-rules';

const UNKNOWN_MARK = 'unknown rules: ';

const NAMES_GUARD = `{const own=defineRules;globalThis.defineRules=(given)=>{const known=${JSON.stringify([...RULE_HOOKS, 'sprites'])};`
  + `const strange=given===null||typeof given!=='object'?[]:Object.keys(given).filter((name)=>!known.includes(name));`
  + `if(strange.length>0)throw new Error(${JSON.stringify(UNKNOWN_MARK)}+strange.join(' '));own(given)}}`;

export { NAMES_GUARD, UNKNOWN_MARK };
