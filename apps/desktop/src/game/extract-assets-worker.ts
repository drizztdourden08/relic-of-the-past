/* @layer bridge-wasm @kind logic */
import { serveAssetSteps } from '@drizztdourden08/brock-port-kit/web-worker';
import {
  assetsStep, japaneseGraphicsStep, languageStep, menuTextStep, palacePicturesStep, patchedLanguageStep, spritesStep,
} from './extract-steps';

serveAssetSteps({
  assets: assetsStep,
  'japanese-graphics': japaneseGraphicsStep,
  language: languageStep,
  'menu-text': menuTextStep,
  'palace-pictures': palacePicturesStep,
  'patched-language': patchedLanguageStep,
  sprites: spritesStep,
});
