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
  aginahBook: [
    ['Je suis Aginah. Quelque chose s\'éveille dans la Terre d\'Or.'],
    ['C\'est un présage du Grand Cataclysme annoncé par le peuple de sang hylien.'],
    ['La prophétie dit que le Héros se tiendra dans le désert avec ceci: {book}.'],
    ['Tu pourras lire la langue des Hyliens. Si tu ne l\'as pas, cherche encore.'],
  ],
  aginahPendants: [
    ['Tu as réuni les trois Pendentifs.'],
    ['Si tu es le Héros sage, courageux et fort, ce qui dort dans la forêt sera à toi.'],
  ],
  aginahTrials: [['Tes épreuves t\'ont rendu plus fort. Le sang du Héros doit couler dans tes veines...']],
  pedestalAwaits: [['Va aux Bois Perdus. Ce qui repose dans le piédestal attend le vrai Héros.']],
  pedestalStone: [
    ['À la veille du Cataclysme, le Héros gagne les symboles de vertu.'],
    ['Ce qui dort dans cette pierre, il le prendra, fidèle à la lignée des Chevaliers.'],
  ],
  lastPendant: [['C\'est le dernier des trois Pendentifs. Quelque chose t\'attend aux Bois Perdus.']],
  villageLegend: {
    ask: ['Les Hyliens ont caché bien des trésors dans ce pays. L\'un d\'eux dort dans la forêt...'],
    prompt: ['Tu comprends?'],
    yes: 'Oui',
    no: 'Pas du tout',
  },
  oldManPearl: [
    ['Le sorcier a trompé le Roi. Il essaie d\'ouvrir la voie vers le Monde des Ténèbres.'],
    ['Pour accomplir ta quête, il te faut ceci: {item}. Si tu ne l\'as pas, cherche encore.'],
    ['Tout ce que je peux faire, c\'est soulager ta fatigue... Reviens quand tu veux.'],
  ],
  bullyPearl: [
    ['Qu\'est-ce que tu veux? Tu as quelque chose à me dire, stupide lapin?'],
    ['Je suis venu chercher le Pouvoir d\'Or, et me voilà monstre, sans pouvoir rentrer.'],
    ['Si seulement j\'avais ceci: {item}. Je reprendrais ma forme. Allez, ouste.'],
  ],
  stumpyFlute: {
    ask: ['C\'est ici que je suis devenu cet arbre. Ma flûte est restée dans l\'autre monde...'],
    prompt: ['Tu chercheras ma flûte?'],
    yes: 'Oui',
    no: 'Pas question',
  },
  neighbourZora: [
    ['Salut. Désolé pour mon jardin en friche. Je vais te raconter une histoire.'],
    ['À la source de la rivière, il y a un lac plein de Zoras, mais il est dur à trouver.'],
    ['Zora y garde un trésor. Hé hé hé. J\'aimerais bien le voir.'],
  ],
  gossipSwamp: [
    ['Hé hé. Merci. En fait, c\'est la magie des monstres qui fait pleuvoir sur le marais.'],
    ['Là-bas, la marque au sol montre quelle magie peut arrêter la pluie.'],
  ],
  gossipSwampSecret: [
    ['Hé hé. Merci. En fait, c\'est la magie des monstres qui fait pleuvoir sur le marais.'],
    ['Là-bas, il y a une marque au sol, mais elle est effacée. À toi de trouver la bonne magie.'],
  ],
  gossipSwampOpen: [['Hé hé. Merci. La pluie a cessé sur le marais. On dit que les ruines y sont ouvertes.']],
  fortuneTower: [['Abracadabra. Le vrai Héros trouvera un trésor dans la tour de la montagne.']],
};

export { FRENCH_GUIDES };
