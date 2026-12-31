/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/brock-react';
import { getModule } from '@rotp/game-core';

const hearOfLostRooms = (): void => {
  const module = getModule();
  if (module !== null) module.onModRoomGone = () => { toast(msg('mods:room-gone')); };
};

export { hearOfLostRooms };
