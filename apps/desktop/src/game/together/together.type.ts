/* @layer bridge-wasm @kind types */
import type { Channel, RoomList, SharePresetId } from '@rotp/play-together';

interface RoomLink {
  channel: Channel;
  list: RoomList;
}

interface JoinChoice {
  name: string;
  share: SharePresetId;
}

interface PartnerFind {
  by: string;
  items: readonly number[];
}

export type { JoinChoice, PartnerFind, RoomLink };
