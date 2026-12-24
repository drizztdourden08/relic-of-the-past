/* @layer store-site @kind constants */
import { createElement } from 'react';
import { ENGLISH_PACK_WORDS, HookshopHighlight } from '@rotp/design/packs';
import { Barred } from '../../pages/Barred/Barred';

const SIGN_IN_ART_PIXEL_SIZE = 3;

const BARRED = createElement(Barred);

const SIGN_IN_ART = createElement(HookshopHighlight, { label: ENGLISH_PACK_WORDS.highlight, pixelSize: SIGN_IN_ART_PIXEL_SIZE });

export { BARRED, SIGN_IN_ART };
