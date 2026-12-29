/* @layer electron-main @kind logic */
import { nativeImage, protocol } from 'electron';
import { getUserDataPath, servedFilePathOf } from '@drizztdourden08/brock-electron/main';
import { NOT_FOUND, PNG_HEADERS } from './missing-sprite.constants';
import { outlineOf } from './outline-of';

const answerMissingSprite = ({ url }: Request): Response => {
  const path = servedFilePathOf(getUserDataPath('sprites'), url);
  const picture = path === null ? null : nativeImage.createFromPath(path);
  if (picture === null || picture.isEmpty()) return new Response(null, { status: NOT_FOUND });
  const { width, height } = picture.getSize();
  const outline = nativeImage.createFromBitmap(outlineOf(picture.toBitmap(), width, height), { width, height });
  return new Response(new Uint8Array(outline.toPNG()), { headers: PNG_HEADERS });
};

const registerMissingSpriteProtocol = (): void => {
  protocol.handle('app-sprite-missing', answerMissingSprite);
};

export { registerMissingSpriteProtocol };
