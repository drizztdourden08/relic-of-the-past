/* @layer renderer-widgets @kind logic */
import type { ModernBindings } from '@rotp/game-data';
import { menuUse } from '@rotp/input-mapping';
import type { DisplayMapping } from '@app/input-display';

const menuBindings = ({ assignments, others }: DisplayMapping, bindings: ModernBindings, roleButtons: boolean): ModernBindings => {
  const { core } = menuUse({ bindings, scheme: { assignments }, others }, roleButtons).bindings;
  return { ...bindings, core };
};

export { menuBindings };
