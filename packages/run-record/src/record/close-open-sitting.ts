/* @layer shared-run @kind logic */
import type { RunSitting } from './run-record.type';

const closeOpenSitting = (sittings: readonly RunSitting[], at: number): RunSitting[] =>
  sittings.map((sitting) => (sitting.to === null ? { ...sitting, to: Math.max(sitting.from, at) } : sitting));

export { closeOpenSitting };
