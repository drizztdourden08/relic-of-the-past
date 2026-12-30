/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { RoomState } from './live-scene.type';

const roomScenes = ({ before, scene }: Pick<RoomState, 'before' | 'scene'>): LightScene[] => [before?.scene, scene].flatMap((one) => one ?? []);

export { roomScenes };
