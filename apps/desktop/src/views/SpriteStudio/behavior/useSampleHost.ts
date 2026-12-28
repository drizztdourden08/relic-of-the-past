/* @layer renderer-hooks @kind logic */
import { useMemo, useRef, useState } from 'react';
import { allSpriteTargets } from '@rotp/game-data';
import type { BxelReturn } from '@rotp/packs';
import type { SpriteStudioHost, StudioPack } from '../SpriteStudio.type';
import { packagePack } from './package-pack';
import { SAMPLE_AUTHOR, SAMPLE_BUILDINGS, SAMPLE_LICENSE } from './sample-host.constants';
import { samplePacks } from './sample-packs';
import { useSampleBxel } from './useSampleBxel';

type SampleHostOptions = Pick<SpriteStudioHost, 'loadGameArt'> & { bxelReturn?: (targetId: string) => BxelReturn | null };

const NO_ART: SampleHostOptions = { loadGameArt: () => Promise.resolve(null) };

const done = (): Promise<void> => Promise.resolve();

const useSampleHost = ({ loadGameArt, bxelReturn }: SampleHostOptions = NO_ART): SpriteStudioHost => {
  const bxel = useSampleBxel(bxelReturn);
  const [packs, setPacks] = useState<StudioPack[]>(() => samplePacks(allSpriteTargets()));
  const made = useRef(0);

  return useMemo((): SpriteStudioHost => {
    const nextId = (): string => {
      made.current += 1;
      return `pack-sample-${made.current}`;
    };
    const change = (packId: string, patch: Partial<StudioPack>) => {
      setPacks((known) => known.map((pack) => (pack.id === packId ? { ...pack, ...patch } : pack)));
      return done();
    };
    return {
      packs,
      buildings: SAMPLE_BUILDINGS,
      loadGameArt,
      createPack: (name) => {
        const id = nextId();
        const fresh: StudioPack = {
          id, name, author: SAMPLE_AUTHOR, version: '1.0.0', license: SAMPLE_LICENSE, description: '',
          origin: 'mine', on: false, edited: true, mayRepackage: true, replacements: [], roomPatches: [],
        };
        setPacks((known) => [...known, fresh]);
        return Promise.resolve(id);
      },
      savePack: (pack) => change(pack.id, pack),
      removePack: (packId) => {
        setPacks((known) => known.filter((pack) => pack.id !== packId));
        return done();
      },
      reorderPacks: (packIds) => {
        setPacks((known) => packIds.flatMap((id) => known.filter((pack) => pack.id === id)));
        return done();
      },
      setPackOn: (packId, on) => change(packId, { on }),
      exportPack: done,
      makePackage: (request) => {
        setPacks((known) => [...known, packagePack(nextId(), request, known)]);
        return done();
      },
      useInGame: (packId) => change(packId, { on: true }),
      bxel,
    };
  }, [bxel, loadGameArt, packs]);
};

export { useSampleHost };
