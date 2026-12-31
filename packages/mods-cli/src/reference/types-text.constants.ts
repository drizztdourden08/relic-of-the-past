/* @layer packages @kind constants */
const TYPES_HEAD = `// The types of the calls a mod can use. Made from the tool "rotp-mod", do not change it by hand.
// An editor that reads jsconfig.json shows them while you write. They are not packed into the mod.
`;

const RULES_TAIL = `/** Call it once at the top of rules.js. */
declare function defineRules(rules: ModRules): void;
`;

export { RULES_TAIL, TYPES_HEAD };
