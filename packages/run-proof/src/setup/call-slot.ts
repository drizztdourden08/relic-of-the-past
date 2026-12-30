/* @layer shared-run @kind logic */
import type { ProofCall } from '../log/proof-log.type';

const callSlot = ({ name, args }: Pick<ProofCall, 'name' | 'args'>): string => (args.length > 1 || name === 'writeFile' ? `${name} ${String(args[0])}` : name);

export { callSlot };
