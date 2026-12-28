/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const FRENCH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Grâce à toi, j\'échappe aux griffes des monstres. Merci.'],
    ['Ganon ne pouvait pas briser seul le sceau des sages. Il s\'est servi du sorcier Agahnim.'],
    ['Avec nos pouvoirs, il a fendu le sceau, puis il nous a enfermées dans ces cristaux.'],
    ['Mais Ganon n\'avait pas prévu que tu irais si loin. Continue et garde courage. Vite, je t\'en prie.'],
  ],
  maidenTower: [
    ['Merci d\'être venu si loin pour me sauver. Je le savais: tu es le Héros de la légende.'],
    ['Ganon attend dans sa tour. Il veut franchir la porte entre les deux mondes.'],
    ['S\'il entre dans le Monde de la Lumière, nul ne l\'arrêtera. Dans ce monde, tu peux encore le trouver.'],
    ['Fais ce que la barrière demande et va ici: {tower}. Nous la briserons avec nos pouvoirs.'],
  ],
  sageTest: [
    ['Bien. Pour te mettre à l\'épreuve, peux-tu m\'apporter ceci: {pendant}? Cherche ici: {dungeon}.'],
    ['Si tu le rapportes, je t\'en dirai plus sur la légende et je te donnerai quelque chose.'],
    ['Maintenant, mets-toi en route.'],
  ],
  sageTestAnywhere: [
    ['Bien. Pour te mettre à l\'épreuve, peux-tu trouver ceci et me l\'apporter: {pendant}?'],
    ['Alors je t\'en dirai plus sur la légende et je te donnerai quelque chose.'],
  ],
  sageTestPalace: [
    ['Bien. Pour te mettre à l\'épreuve, peux-tu vaincre le mal qui règne ici: {dungeon}?'],
    ['Alors je t\'en dirai plus sur la légende et je te donnerai quelque chose.'],
  ],
  sageThanks: [
    ['Oh. Tu as vaincu le mal qui régnait ici: {dungeon}. Je vais t\'en dire plus sur la légende.'],
    ['Jadis, les Chevaliers d\'Hyrule protégeaient la famille royale et gardaient les Pendentifs.'],
    ['La plupart sont tombés pendant la grande guerre. Un Héros doit naître parmi leurs descendants.'],
    ['Je vois. Je te crois. Va chercher les Pendentifs. Et emporte ceci avec toi.'],
  ],
  sageDarkWorld: [
    ['C\'est moi, Sahasrahla. Je te parle à travers le vide par télépathie.'],
    ['Ce lieu était la Terre d\'Or, mais une force maléfique en a fait le Monde des Ténèbres.'],
    ['Pour sauver le Monde de la Lumière, reprends le Pouvoir d\'Or et délivre les sept jeunes filles.'],
    ['Elles sont dans des donjons pleins de monstres et de pièges. Cherche-les dans les deux mondes.'],
    ['Je ne peux compter que sur toi. Exauce le voeu d\'un vieil homme, je t\'en prie.'],
  ],
  sagePearl: [
    ['Mais je te sens sans défense. Avant d\'aller plus loin, trouve ceci: {item}.'],
    ['Cet objet te protège de la magie du Monde des Ténèbres et te garde ton apparence.'],
  ],
  sageCave: [['Un objet est caché ici: {place}. Va le chercher.']],
  tileTreasure: [
    ['C\'est moi, Sahasrahla. Quand tu touches ces dalles, je peux te parler par télépathie.'],
    ['Voici un indice: ce palais cache des trésors. Cherche-les tous.'],
  ],
  tilePearl: [
    ['C\'est moi, Sahasrahla l\'ancien. As-tu ceci: {item}? Sinon, cherche encore.'],
    ['Cet objet garde ton apparence dans le Monde des Ténèbres. Ne l\'oublie pas.'],
  ],
  tileZelda: [['M\'entends-tu? C\'est moi, Zelda. Je sais que tu fais de ton mieux, mais fais vite...']],
};

export { FRENCH_GUIDES };
