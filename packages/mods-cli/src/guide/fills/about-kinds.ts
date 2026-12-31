/* @layer packages @kind logic */
import { kindOf } from '../../kinds/kind-of';
import { KIND_ORDER } from '../../kinds/kinds.constants';
import { tableText } from '../table-text';

const aboutKinds = (): string => tableText(['Kind', 'What it makes'], KIND_ORDER.map((name) => [`\`${name}\``, kindOf(name)?.about ?? '']));

export { aboutKinds };
