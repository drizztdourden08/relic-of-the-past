/* @layer renderer-app @kind logic */
import type { FoundMod } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { HUD_TEXT_MAX } from './answer-app.constants';

const setHudValue = ({ id, manifest }: FoundMod, name: string, value: unknown): void => {
  const initial = manifest.adds.values[name];
  if (initial === undefined) throw new Error(`mod.json has no value "${name}" under adds.values.`);
  if (typeof value !== typeof initial || (typeof value === 'number' && !Number.isFinite(value))) throw new Error(`"${name}" takes a ${typeof initial}.`);
  const next = typeof value === 'string' ? value.slice(0, HUD_TEXT_MAX) : Number(value);
  const now = useModsStore.getState().hud[id];
  if (now === undefined || now[name] === next) return;
  useModsStore.setState(({ hud }) => ({ hud: { ...hud, [id]: { ...hud[id], [name]: next } } }));
};

export { setHudValue };
