/* @layer renderer-app @kind logic */
import { cancelServerDeliveries, clearForeignIcons, stopScoutedTexts } from '@rotp/randomizer';
import { clearCollectedChecks } from '@rotp/navigation';
import { setOnlineBits } from '@app/game/gate-word-5';
import { useLeftOpenStore } from '@app/stores/left-open-store';

const rotpApDisarm = (): void => {
  stopScoutedTexts();
  clearForeignIcons();
  cancelServerDeliveries();
  clearCollectedChecks();
  useLeftOpenStore.getState().setCheckIds([]);
  setOnlineBits(0);
};

export { rotpApDisarm };
