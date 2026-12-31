/* @layer renderer-hud @kind logic */
import { createContext } from 'react';
import type { LetterArt } from '../PauseText.type';

const LetterArtContext = createContext<LetterArt>('font');

export { LetterArtContext };
