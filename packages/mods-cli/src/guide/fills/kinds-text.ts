/* @layer packages @kind logic */
import { kindOf } from '../../kinds/kind-of';
import { KIND_ORDER } from '../../kinds/kinds.constants';

const kindsText = (): string => KIND_ORDER.map((name) => `## Example ${name}\n\n${(kindOf(name)?.text ?? '').replace(/^```([a-z]+) (\S+)$/gm, (_, language: string, file: string) => `File \`${file}\`:\n\n\`\`\`${language}`)}`).join('\n\n');

export { kindsText };
