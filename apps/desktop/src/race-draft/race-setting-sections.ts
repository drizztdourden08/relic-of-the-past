/* @layer renderer-lib @kind logic */
import type { SectionDef, SettingItemDef } from '@drizztdourden08/brock-react';
import { raceGroupOf } from '@rotp/features';
import type { RaceGroup } from '@rotp/run-record';
import bugFixes from '@app/screens/game/extras/bugfixes.settings';
import audio from '@app/screens/game/gameplay/audio.settings';
import gameplay from '@app/screens/game/gameplay/gameplay.settings';
import hud from '@app/screens/game/gameplay/hud.settings';
import camera from '@app/screens/game/video/camera.settings';
import graphics from '@app/screens/game/video/graphics.settings';
import improvements from '@app/screens/game/video/improvements.settings';
import picture from '@app/screens/game/video/picture.settings';
import { withOwnRows } from '@app/settings-controls/own-row-sections';
import { DRAWN_ELSEWHERE } from './race-setting-sections.constants';

const allSections = (): SectionDef[] => [picture, improvements, camera, graphics, gameplay, hud, audio, bugFixes].flatMap((page) => (typeof page === 'function' ? page() : page));

const itemsOf = (items: readonly SettingItemDef[] | undefined, group: RaceGroup): SettingItemDef[] =>
  (items ?? []).filter(({ key }) => key !== DRAWN_ELSEWHERE && raceGroupOf(key) === group);

const sectionOf = (section: SectionDef, group: RaceGroup): SectionDef => ({
  ...section,
  items: itemsOf(section.items, group),
  subsections: (section.subsections ?? []).map((sub) => ({ ...sub, items: itemsOf(sub.items, group) })).filter(({ items }) => items.length > 0),
});

const raceSettingSections = (group: RaceGroup): SectionDef[] =>
  withOwnRows(allSections().map((section) => sectionOf(section, group)).filter(({ items, subsections }) => (items?.length ?? 0) + (subsections?.length ?? 0) > 0));

export { raceSettingSections };
