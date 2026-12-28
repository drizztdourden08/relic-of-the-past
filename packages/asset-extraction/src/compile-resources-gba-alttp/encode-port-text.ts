/* @layer shared-asset-extraction @kind logic */
import { toPortDialogue } from '../sources/gba-alttp';
import type { GbaAlttpTextMessage, PortTextFormat } from '../sources/gba-alttp';

const encodePortText = (messages: readonly GbaAlttpTextMessage[], format: PortTextFormat): Buffer[] =>
  messages.map(message => toPortDialogue(message.bytes, format));

export { encodePortText };
