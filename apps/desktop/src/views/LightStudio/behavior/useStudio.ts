/* @layer renderer-hooks @kind hook */
import { useContext } from 'react';
import type { StudioModel } from './light-studio.type';
import { StudioContext } from './studio-context';

const useStudio = (): StudioModel => {
  const model = useContext(StudioContext);
  if (!model) throw new Error('The Light Studio has no area to show.');
  return model;
};

export { useStudio };
