/* @layer renderer-widgets @kind logic */
import type { ModernBindings } from '@rotp/game-data';
import { withRoleButtons } from '@rotp/input-mapping';
import type { DisplayMapping } from '@app/input-display';

const menuBindings = ({ assignments, others }: DisplayMapping, bindings: ModernBindings, roleButtons: boolean): ModernBindings => {
  if (!roleButtons) return bindings;
  const { core } = withRoleButtons({ bindings, scheme: { assignments }, others }).bindings;
  return { ...bindings, core };
};

export { menuBindings };
