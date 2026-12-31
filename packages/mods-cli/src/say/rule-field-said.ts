/* @layer packages @kind logic */
import type { ProblemOf, Said } from './said.type';

const linesSaid = (detail: string): Said => (detail === 'rules, people, items'
  ? { wrong: 'Nothing can say the lines.', write: '"people" or "items" with a file that "says" one, or "rules": "rules.js" with game.say(key). Or take "lines" out.' }
  : { wrong: 'The lines have no English.', write: '"en" into "lines", and the file lines/en.json.' });

const ruleFieldSaid = ({ field, detail }: ProblemOf<'bad-field'>): Said => {
  if (field === 'access') return { wrong: '"rules" and the access "game.rules" belong together, and one of them is missing.', write: 'both: "rules": "rules.js" and "access": [{ "kind": "game.rules", "hooks": ["frame"] }]. Or neither.' };
  if (field === 'lines') return linesSaid(detail);
  if (field === 'level') return { wrong: 'A mod of the level "content" has no app, rules, access, pages or actions.', write: '"level": "boxed", or take those fields out.' };
  if (field === 'adds.values') return { wrong: `The HUD has a value "${detail}" already.`, write: 'another name, such as one that begins with my_' };
  if (field.endsWith('.opens') && detail === '') return { wrong: 'A command without "opens" needs an "app" script that answers it.', write: '"opens": "<id of a page>", or "app": "app.js" with app.actions.on(id, run).' };
  if (field.endsWith('.opens')) return { wrong: `There is no page "${detail}" under adds.pages.`, write: 'the id of a page of this mod.' };
  if (field.endsWith('.initial')) return { wrong: `The first value ${detail} does not fit the control.`, write: 'true or false for a switch, a number from min to max for a range, the value of an option for a choice.' };
  if (/^adds\.(?:settings|pages|actions)$/.test(field)) return { wrong: `"${detail}" stands twice in ${field}.`, write: 'another name for one of them.' };
  return { wrong: `${field}: ${detail}`, write: 'see rotp-mod guide mod-json' };
};

export { ruleFieldSaid };
