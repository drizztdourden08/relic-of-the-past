/* @layer renderer-components @kind logic */
import { editPart } from './edit-part';
import { withInputs } from './with-inputs';
import type { HudPartInput } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { InputRef } from './part-edits.type';

const addInput = ({ part: name, input }: InputRef, added: HudPartInput): LayoutChange =>
  editPart(name, (part) => (
    part.inputs && Object.hasOwn(part.inputs, input) ? part : withInputs(part, { ...part.inputs, [input]: added })
  ));

export { addInput };
