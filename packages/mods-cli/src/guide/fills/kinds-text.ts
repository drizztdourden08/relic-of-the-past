/* @layer packages @kind logic */
import { kindOf } from '../../kinds/kind-of';
import { KIND_ORDER } from '../../kinds/kinds.constants';
import { tableText } from '../table-text';

const aboutKinds = (): string => tableText(['Kind', 'What it makes'], KIND_ORDER.map((name) => [`\`${name}\``, kindOf(name)?.about ?? '']));

const kindsText = (): string => KIND_ORDER.map((name) => `## Example ${name}\n\n${(kindOf(name)?.text ?? '').replace(/^```([a-z]+) (\S+)$/gm, (_, language: string, file: string) => `File \`${file}\`:\n\n\`\`\`${language}`)}`).join('\n\n');

export { aboutKinds, kindsText };
