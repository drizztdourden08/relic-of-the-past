/* @layer bridge-wasm @kind logic */
import { INFO } from './picture-now.constants';
import type { PictureNow, TrueCore } from './places.type';

const pictureNow = ({ call, bytes }: TrueCore): PictureNow => {
  const at = call('WasmFluidInfo'), memory = bytes(), words = new Int32Array(memory.buffer, memory.byteOffset + at, INFO.words);
  const word = (name: keyof typeof INFO): number => words[INFO[name]] ?? 0;
  return {
    parts: word('parts'), place: word('place'), rect: { x: word('x'), y: word('y'), width: word('width'), height: word('height') },
    viewX: word('viewX'), viewY: word('viewY'), frame: word('frame'), isBusy: word('busy') !== 0, isCovered: word('covered') !== 0, story: word('story'),
    shown: word('shown'), cloud: word('cloud'), flightAt: word('flightAt'), linkX: word('linkX'), linkY: word('linkY'),
  };
};

export { pictureNow };
