/* @layer renderer-app @kind logic */
import type { FoundMod } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { boxLook } from './box-look';
import type { BoxBoot } from './box.type';

const bootOf = ({ id, texts }: FoundMod, kind: BoxBoot['kind'], code: string): BoxBoot => {
  const { language, values } = useModsStore.getState();
  return { kind, code, look: boxLook(), texts: { ...texts.en, ...texts[language] }, settings: values[id] ?? {} };
};

export { bootOf };
