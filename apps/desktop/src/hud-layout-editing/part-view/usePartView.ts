/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useEscapeStack } from '@drizztdourden08/tessera/primitives';
import { SCREEN_KEY, partNameOfKey, partRootKey } from '../layout-roots';
import { partOf } from '../part-edits';
import { findPath } from './find-path';
import { leadsTo } from './leads-to';
import { partScene } from './part-scene';
import { renamedVisits } from './renamed-visits';
import { withVisit } from './with-visit';
import type { HudLayout } from '@rotp/hud';
import type { CurrentRoot } from '../layout-roots';
import type { NodeEdits } from '../node-edits.type';
import type { PartUsePlace } from '../part-edits';
import type { Jump } from '../useJump';
import type { PartView, PartVisit } from './part-view.type';

interface PartViewInput {
  layout: HudLayout;
  root: CurrentRoot;
  edits: Pick<NodeEdits, 'selectedId'>;
  jump: Jump;
}

const NO_VISITS: readonly PartVisit[] = [];

const usePartView = ({ layout, root, edits: { selectedId }, jump }: PartViewInput): PartView => {
  const [held, setHeld] = useState(NO_VISITS);
  const visits = held.at(-1)?.key === root.key ? held : NO_VISITS;
  const visit = visits.at(-1);
  const name = partNameOfKey(root.key);
  const part = name === null ? null : partOf(layout.parts, name);

  const path = useMemo(() => {
    if (name === null) return [];
    const wanted = visit?.path ?? [];
    return leadsTo({ layout, name, path: wanted }) ? wanted : findPath(layout, name);
  }, [layout, name, visit]);
  const scene = useMemo(
    () => (name !== null && part ? partScene({ layout, name, path }, part) : null),
    [layout, name, part, path],
  );

  const open = useCallback((next: string, use?: PartUsePlace) => {
    const key = partRootKey(next);
    if (key === root.key) return;
    const back = { rootKey: root.picked, selectedId };
    setHeld(withVisit(visits, { key, path: use ? [...path, use] : [], back }));
    jump(key);
  }, [jump, path, root.key, root.picked, selectedId, visits]);

  const back = useCallback(() => {
    setHeld(visits.slice(0, -1));
    jump(visit?.back.rootKey ?? SCREEN_KEY, visit?.back.selectedId ?? undefined);
  }, [jump, visit, visits]);

  const follow = useCallback((from: string, to: string) => {
    setHeld(renamedVisits(visits, from, to));
    if (from === name) jump(partRootKey(to), selectedId ?? undefined);
  }, [jump, name, selectedId, visits]);

  const stageKey = scene?.key;
  const jumpFromStage = useCallback<Jump>((screen, element) => {
    jump(screen === stageKey ? root.key : screen, element);
  }, [jump, root.key, stageKey]);

  useEscapeStack({ active: scene !== null, level: 'screen', onEscape: back });

  const stage = useMemo(() => (scene
    ? { layout: scene.layout, root: { ...root, key: scene.key, doc: { ...scene.layout, screen: scene.frame } } }
    : { layout, root }), [layout, root, scene]);
  const opened = useMemo(() => (scene && name !== null && part
    ? { name, part, place: scene.place, given: scene.given, insideList: scene.insideList }
    : null), [name, part, scene]);

  return { opened, stage, backTo: visit ? partNameOfKey(visit.back.rootKey) : null, open, back, jumpFromStage, follow };
};

export { usePartView };
