/* @layer shared-types @kind types */
import type { SliceKind } from '../route/route.type';
import type { StreamSlices } from '../slice/stream-slices.type';

type FeedMessage = { [K in SliceKind]: { kind: K; slice: StreamSlices[K] } }[SliceKind];

interface Demand { kinds: readonly SliceKind[]; frames: boolean; sound: boolean }

interface FeedAsset { asset: 'glyphs'; bytes: ArrayBuffer }

type FeedUpload = FeedMessage | FeedAsset | ArrayBuffer;

export type { Demand, FeedAsset, FeedMessage, FeedUpload };
