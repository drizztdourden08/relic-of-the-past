/* @layer renderer-hud @kind hook */
import { useState } from 'react';
import { shallow } from 'zustand/shallow';

const useSteady = <T extends object>(value: T): T => {
  const [kept, keep] = useState(value), isSame = shallow(kept, value);
  if (!isSame) keep(value);
  return isSame ? kept : value;
};

export { useSteady };
