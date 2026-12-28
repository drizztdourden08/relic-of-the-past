/* @layer electron-main @kind logic */
import { nativeImage } from 'electron';
import type { WebContents } from 'electron';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { assertSafeName } from '@drizztdourden08/brock-core/storage';
import { captureFrame, getUserDataPath } from '@drizztdourden08/brock-electron/main';
import type { PlayViewRequest, PlayViewShot } from '@app/ipc';

const capturePlayView = async (contents: WebContents, request: PlayViewRequest): Promise<PlayViewShot> => {
  const { name, rect, viewportWidth, width, height } = request;
  const fileName = `${assertSafeName(name, 'screenshot name')}.png`;
  const whole = nativeImage.createFromBuffer(await captureFrame(contents));
  const scale = whole.getSize().width / viewportWidth;
  const picture = whole.crop({
    x: Math.round(rect.x * scale),
    y: Math.round(rect.y * scale),
    width: Math.round(rect.width * scale),
    height: Math.round(rect.height * scale),
  });
  if (picture.isEmpty()) throw new Error('the window capture holds no game picture');
  const png = picture.resize({ width, height, quality: 'good' }).toPNG();
  const dir = getUserDataPath('screenshots');
  await mkdir(dir, { recursive: true });
  const path = join(dir, fileName);
  await writeFile(path, png);
  return { path, data: png.toString('base64') };
};

export { capturePlayView };
