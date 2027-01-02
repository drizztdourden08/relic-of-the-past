/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import { getPlatform, toast, useText } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { filesOfFolder } from '@app/mods/pack/files-of-folder';
import { filesOfMod } from '@app/mods/pack/files-of-mod';
import type { PickedMod } from '@app/mods/pack/picked-mod.type';
import { savePacked } from '@app/mods/pack/save-packed';
import { writtenAbout } from '@app/mods/pack/written-about';
import { reasonText } from '@app/mods/text/reason-text';
import { EMPTY_FORM, PICTURE_ENDINGS } from '../ModPack.constants';
import type { PackForm } from '../ModPack.type';
import { usePackResult } from './usePackResult';

const useModPack = () => {
  const text = useText();
  const [picked, setPicked] = useState<PickedMod | null>(null);
  const [form, setForm] = useState<PackForm>(EMPTY_FORM);
  const [problem, setProblem] = useState<string | null>(null);
  const result = usePackResult(picked, form);

  const failed = useCallback((error: unknown) => {
    setProblem(text(msg('mods-pack:failed', { reason: text(reasonText(error)) })));
  }, [text]);

  const take = useCallback(async (reading: Promise<PickedMod | null>) => {
    setProblem(null);
    try {
      const next = await reading;
      if (next === null) {
        setProblem(text(msg('mods-pack:too-much')));
        return;
      }
      const { picture, ...about } = writtenAbout(next.files);
      setPicked(next);
      setForm({ ...about, pictureName: picture });
    } catch (error) {
      failed(error);
    }
  }, [failed, text]);

  const takeMod = useCallback((id: string) => void take(filesOfMod(id)), [take]);
  const takeFolder = useCallback((files: File[]) => void take(filesOfFolder(files)), [take]);
  const change = useCallback((part: Partial<PackForm>) => setForm((now) => ({ ...now, ...part })), []);

  const takePicture = useCallback(() => {
    void getPlatform().filePicker.pickFile({ extensions: PICTURE_ENDINGS }).then((file) => {
      if (file === null) return;
      const ending = file.name.split('.').at(-1)?.toLowerCase() ?? '';
      change({ pictureName: file.name, picture: { file: `picture.${ending}`, bytes: file.bytes } });
    }).catch(failed);
  }, [change, failed]);

  const packed = result?.packed ?? null;
  const save = useCallback(() => {
    if (packed === null) return;
    void savePacked(packed).then((name) => { if (name !== null) toast(msg('mods-pack:saved', { name })); }).catch(failed);
  }, [failed, packed]);

  return { chosen: picked?.name ?? '', form, result, problem, change, takeMod, takeFolder, takePicture, save };
};

export { useModPack };
