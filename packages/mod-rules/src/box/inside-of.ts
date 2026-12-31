/* @layer packages @kind logic */
import type { Engine } from '../engine/engine.type';
import { INSIDE } from './inside.constants';
import type { BoxInside } from './rules-box.type';

const insideOf = (engine: Engine): BoxInside => {
  const inside = engine.evaluate(INSIDE, 'app');
  const part = (name: string): number => engine.property(inside, name);
  const run = part('run');
  return {
    gameAt: engine.bytesAt(part('game')),
    exchangeAt: engine.bytesAt(part('exchange')),
    run: () => { engine.free(engine.call(run)); },
    read: (name) => {
      const value = engine.call(part(name));
      const text = engine.text(value);
      engine.free(value);
      return text;
    },
    give: (name, text) => {
      const value = engine.string(text);
      engine.free(engine.call(part(name), [value]));
      engine.free(value);
    },
  };
};

export { insideOf };
