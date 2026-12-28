/* @layer shared-types @kind types */
import type { AUDIO_FORMAT, BINARY_KIND, FRAME_FORMAT } from './binary-header.constants';

type BinaryKind = (typeof BINARY_KIND)[keyof typeof BINARY_KIND];

type PictureKind = Exclude<BinaryKind, typeof BINARY_KIND.audio>;

type FrameFormat = (typeof FRAME_FORMAT)[keyof typeof FRAME_FORMAT];

type AudioFormat = (typeof AUDIO_FORMAT)[keyof typeof AUDIO_FORMAT];

interface FrameHeader { kind: PictureKind; format: FrameFormat; sequence: number; width: number; height: number; time: number }

interface AudioHeader { format: AudioFormat; sequence: number; sampleRate: number; sampleFrames: number; position: number }

export type { AudioFormat, AudioHeader, BinaryKind, FrameFormat, FrameHeader, PictureKind };
