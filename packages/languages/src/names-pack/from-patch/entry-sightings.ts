/* @layer shared-storage @kind logic */
import type { DialogueEntry } from '../../messages';
import { BASE_FORM } from '../../messages/names';
import { MAX_NAME_GLYPHS } from '../names-pack.constants';
import { entryPattern } from './entry-pattern';
import { flatText } from './flat-text';
import type { NameSighting } from './from-patch.type';

const entrySightings = (base: DialogueEntry, patched: DialogueEntry): NameSighting[] | null => {
  const built = entryPattern(base.tokens);
  if (!built) return [];
  const found = built.pattern.exec(flatText(patched.tokens));
  if (!found) return null;

  const sightings: NameSighting[] = [];
  built.refs.forEach((ref, at) => {
    const text = (found[at + 1] ?? '').trim();
    if (ref.casing !== undefined || text === '' || text.length > MAX_NAME_GLYPHS) return;
    sightings.push({ key: ref.key, form: ref.form ?? BASE_FORM, text });
  });
  return sightings;
};

export { entrySightings };
