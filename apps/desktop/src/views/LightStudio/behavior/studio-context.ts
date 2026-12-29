/* @layer renderer-hooks @kind logic */
import { createContext } from 'react';
import type { StudioModel } from './light-studio.type';

const StudioContext = createContext<StudioModel | null>(null);

export { StudioContext };
