/* @layer shared-game @kind types */
import type { Token } from '../types';

type RefToken = Extract<Token, { t: 'ref' }>;

export type { RefToken };
