/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const FRENCH_HINTS: HintTexts = {
  place: ['{place}. Trésor: {item}.', '{place}: {item}.'],
  giver: ['{place} a ceci: {item}.', '{place}: {item}.'],
  pair: [
    '{dungeon}, les deux coffres de l\'ouest: {first} et {second}.',
    '{dungeon}, à l\'ouest: {first}, {second}.',
  ],
  item: ['{item}. Cachette: {place}.', '{item}: {place}.'],
  owned: '{item} pour {player}',
  ownedAlone: 'un objet pour {player}',
  far: ['{item}. Lieu, chez {player}: {place}.', '{item}: {place}, chez {player}.'],
  farGiver: ['{place}, chez {player}, a ceci: {item}.', '{place}, chez {player}: {item}.'],
  farAlone: ['{item}. Cachette: chez {player}.'],
  hidden: {
    owned: '{item} pour un autre joueur',
    ownedAlone: 'un objet pour un autre joueur',
    far: ['{item}. Cachette chez un autre joueur: {place}.', '{item}: {place}, chez un autre joueur.'],
    farAlone: ['{item}. Cachette: chez un autre joueur.'],
  },
  sign: {
    on: ['Les dalles télépathiques ont parfois un indice pour toi.'],
    full: ['Chaque dalle télépathique a un indice pour toi.'],
  },
  fillers: [
    ['La pierre se tait aujourd\'hui. Même les pierres se reposent.'],
    ['Coupe assez d\'herbe et tu pourras ouvrir une boutique.'],
    ['Une poule n\'oublie jamais un visage. Passe ton chemin.'],
    ['Ce mur est plus vieux que le château, et en meilleur état.'],
    ['Tu as tout lu? Ouvrir un coffre aurait été plus rapide.'],
    ['Un héros s\'est entraîné ici. Les pots n\'ont pas survécu.'],
    ['Assieds-toi un peu. Le labyrinthe t\'attendra.'],
    ['Une carte aide surtout quand on la regarde.'],
    ['D\'anciens héros ont écrit leur nom ici. La pluie l\'a effacé.'],
    ['Si tu entends de l\'eau, tu auras bientôt les pieds mouillés.'],
  ],
};

export { FRENCH_HINTS };
