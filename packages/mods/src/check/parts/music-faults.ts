/* @layer packages @kind logic */
import { msuTrackName } from '@rotp/game-data';
import { unzip } from '@rotp/roms';
import type { FindingProblem, MusicFault } from '../mod-finding.type';
import { PLAY_MODES, SOUND_MARKS } from './music-faults.constants';

interface MusicPack { tracks: { trackNum: number; layers?: { files?: string[]; mode?: { kind?: unknown } }[] }[] }

const MANIFEST = 'pack.json';

const isSound = (name: string, bytes: Uint8Array): boolean => SOUND_MARKS[name.slice(name.lastIndexOf('.') + 1).toLowerCase()]?.(bytes) ?? true;

const musicFaults = async (bytes: Uint8Array): Promise<FindingProblem[]> => {
  const files = new Map((await unzip(bytes)).map((entry) => [entry.name, entry.bytes]));
  const { tracks } = JSON.parse(new TextDecoder().decode(files.get(MANIFEST))) as MusicPack;
  const layers = tracks.flatMap((track) => track.layers ?? []);
  const named = new Set(layers.flatMap((layer) => layer.files ?? []));
  const fault = (what: MusicFault) => (detail: unknown): FindingProblem => ({ kind: 'music-fault', what, detail: String(detail) });
  return [
    ...tracks.map(({ trackNum }) => trackNum).filter((number) => msuTrackName(number) === null).map(fault('track')),
    ...layers.map(({ mode }) => mode?.kind).filter((kind) => !PLAY_MODES.has(kind)).map(fault('mode')),
    ...[...named].filter((name) => !files.has(name)).map(fault('file')),
    ...[...files].filter(([name, one]) => !isSound(name, one)).map(([name]) => name).map(fault('sound')),
  ];
};

export { musicFaults };
