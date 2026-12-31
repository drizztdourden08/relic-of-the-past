/* @layer bridge-wasm @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { ApNetworkPlayer } from '@drizztdourden08/brock-randomizer/archipelago';

const isOwnConnection = ({ slot, players = [] }: { slot: number; players?: readonly ApNetworkPlayer[] }): boolean => {
  const name = players.find((player) => player.slot === slot)?.name;
  return name !== undefined && name === useProfilesStore.getState().active?.randomizer?.slotName;
};

export { isOwnConnection };
