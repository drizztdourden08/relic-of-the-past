/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { declareName } from './declare-name';

const CREATURE_NAMES: NameDeclaration[] = [
  declareName('armos-knights', 'creature', 'Armos Knights', { screens: ['screen-151'] }),
  declareName('lanmolas', 'creature', 'Lanmolas', { screens: ['screen-113'] }),
  declareName('moldorm', 'creature', 'Moldorm', { screens: ['screen-101'] }),
  declareName('helmasaur-king', 'creature', 'Helmasaur King', { screens: ['screen-373'] }),
  declareName('arrghus', 'creature', 'Arrghus', { screens: ['screen-319'] }),
  declareName('mothula', 'creature', 'Mothula', { screens: ['screen-342'] }),
  declareName('kholdstare', 'creature', 'Kholdstare', { screens: ['screen-450'] }),
  declareName('vitreous', 'creature', 'Vitreous', { screens: ['screen-399'] }),
  declareName('trinexx', 'creature', 'Trinexx', { screens: ['screen-416'] }),
];

export { CREATURE_NAMES };
