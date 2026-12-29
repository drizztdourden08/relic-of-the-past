/* @layer bridge-wasm @kind types */
import type { Channel, Pose } from '@rotp/play-together';

type Audience = readonly string[] | 'everybody';

interface HideLinkEvents {
  opened: () => void;
  message: (from: string, bytes: Uint8Array) => void;
  pose: (from: string, pose: Pose) => void;
  joined: (player: string) => void;
  left: (player: string) => void;
}

interface HideLink {
  send: (bytes: Uint8Array<ArrayBuffer>, to?: string) => void;
  listen: (events: HideLinkEvents | null) => void;
  showPoseTo: (audience: () => Audience) => void;
}

interface SplitLink {
  together: Channel;
  hide: HideLink;
}

export type { Audience, HideLink, HideLinkEvents, SplitLink };
