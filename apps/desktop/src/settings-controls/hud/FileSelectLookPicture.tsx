/* @layer renderer-app @kind component */
import { hostsFileSelect } from '@rotp/features';
import { filesLayoutOf } from '@app/file-select';
import { publicAsset } from '@app/public-asset/public-asset';
import { Image } from '@drizztdourden08/tessera/primitives';
import { FilesThumb } from '@app/views/FileSelectView';
import { ORIGINAL_PICTURES, ORIGINAL_SIZE } from './file-select-looks.constants';
import type { FileSelectLookPictureProps } from './hud.type';

const FileSelectLookPicture = ({ look, layout, hudMode, hudStyle }: FileSelectLookPictureProps) => {
  const isDrawn = hostsFileSelect({ fileSelectLook: look, hudMode, hudStyle });
  const drawn = isDrawn ? filesLayoutOf(look, layout) : null;
  if (drawn) return <FilesThumb layout={drawn} />;
  return <Image src={publicAsset(ORIGINAL_PICTURES[look === 'original-ja' ? 'ja' : 'us'])} alt="" {...ORIGINAL_SIZE} />;
};

export { FileSelectLookPicture };
