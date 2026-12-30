/* @layer bridge-wasm @kind logic */
import type { AddedLamp, RoomSettings } from '../../shadow-casting-types';

const addedIn = ({ showsAdded, added }: RoomSettings, index: number): AddedLamp[] => (showsAdded ? added.filter(({ room }) => parseInt(room, 16) === index) : []);

export { addedIn };
