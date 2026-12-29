/* @layer shared-types @kind types */
import type { OptionValues, RouteId, SliceKind } from '../route/route.type';
import type { PublicScene } from '../scene/scene.type';
import type { StreamSlices } from '../slice/stream-slices.type';
import type { SoundReport } from '../status/status.type';

type FeedMessage = { [K in SliceKind]: { kind: K; slice: StreamSlices[K]; at: number } }[SliceKind];

interface FeedHold { hold: number | null }

interface Demand { kinds: readonly SliceKind[]; frames: boolean; sound: boolean; bare: boolean }

interface FeedAsset { asset: 'glyphs'; bytes: ArrayBuffer }

type FeedUpload = FeedMessage | FeedAsset | ArrayBuffer;

interface FeedSetup {
  setup: { route: RouteId | null; options: OptionValues; scene: PublicScene | null; fromNetwork: boolean; labels: { play: string } };
}

type FeedDownload = FeedMessage | FeedSetup | FeedHold;

interface PageReport { report: 'sound'; sound: SoundReport }

export type { Demand, FeedAsset, FeedDownload, FeedHold, FeedMessage, FeedSetup, FeedUpload, PageReport };
