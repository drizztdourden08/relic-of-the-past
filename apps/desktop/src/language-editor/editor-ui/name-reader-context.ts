/* @layer renderer-components @kind logic */
import { createContext } from 'react';
import type { NameReader } from './editor-ui.type';

const NameReaderContext = createContext<NameReader>((tokens) => tokens);

export { NameReaderContext };
