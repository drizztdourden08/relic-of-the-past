/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { extractPalacePictures, loadGbaAlttpRomFromBuffer } from '@rotp/asset-extraction/buffer';
import { defineStep } from './define-step';

const palacePicturesStep = defineStep<'palace-pictures'>((_input, { romBytes }, report) => {
  report.line(msg('data-manager:jobs.line.extractSprites'));
  return extractPalacePictures(loadGbaAlttpRomFromBuffer(Buffer.from(romBytes)));
});

export { palacePicturesStep };
