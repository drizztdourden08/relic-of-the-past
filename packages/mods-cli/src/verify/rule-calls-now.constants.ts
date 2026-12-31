/* @layer packages @kind constants */
const PROBE = `defineRules({ frame: (context) => {
  const names = Object.keys(context).flatMap((name) => ['game', 'ram'].includes(name) ? Object.keys(context[name]).map((inner) => name + '.' + inner) : [name]);
  context.tell('names', names);
} });`;

export { PROBE };
