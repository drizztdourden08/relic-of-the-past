/* @layer shared-game @kind data */
import type { NamePack } from '../../names-pack/names-pack.type';
import { PRESET_AUTHOR, PRESET_FRENCH, PRESET_GERMAN, PRESET_VERSION } from './name-presets.constants';

const LATER_GAME_NAMES: NamePack = {
  format: 1,
  id: 'builtin-later-names',
  title: 'Names from later games',
  author: PRESET_AUTHOR,
  version: PRESET_VERSION,
  description: 'French and German names that later games in the series use, taken from Wikipedia and from guides to '
    + 'those games. French and German keep their articles in the text, so a few lines need a small edit. '
    + 'Names only, no dialogue.',
  source: 'French: https://fr.wikipedia.org/wiki/Master_Sword , '
    + 'https://fr.wikipedia.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past , '
    + "https://fr.wikipedia.org/wiki/The_Legend_of_Zelda:_Link's_Awakening . "
    + "German: https://de.wikipedia.org/wiki/The_Legend_of_Zelda:_Link's_Awakening , "
    + 'https://www.giga.de/tipp/zelda-links-awakening-alle-lieder-fuer-die-ocarina-fundorte-und-verwendung/ , '
    + 'https://zeldachronicles.de/spiele/oot/items.php',
  languages: [PRESET_FRENCH, PRESET_GERMAN],
  declares: [],
  values: {
    fr: {
      'master-sword': {
        base: "l'Epée de Légende",
        grammar: { gender: 'f', elides: true },
        forms: {
          def: "l'Epée de Légende",
          indef: 'une Epée de Légende',
          de: "de l'Epée de Légende",
          a: "à l'Epée de Légende",
        },
      },
      flute: { base: 'Ocarina', grammar: { gender: 'm', elides: true } },
    },
    de: {
      flute: { base: 'Okarina', grammar: { gender: 'f' } },
      'pegasus-boots': { base: 'Pegasusstiefel', grammar: { number: 'pl' } },
      'master-sword': { base: 'Masterschwert', grammar: { gender: 'n' } },
    },
  },
};

export { LATER_GAME_NAMES };
