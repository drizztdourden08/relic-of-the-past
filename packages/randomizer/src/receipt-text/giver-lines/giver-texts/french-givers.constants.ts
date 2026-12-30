/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const FRENCH_GIVERS: GiverTexts = {
  uncle: [
    ['Ahh... Je ne voulais pas te mêler à ça... Je t\'avais dit de rester à la maison...'],
    ['Prends ceci et écoute: {item}.', '{item}. Prends et écoute.'],
    ['L\'épée peut concentrer ta force: retiens ton coup, puis relâche.'],
    ['Tu peux y arriver! Sauve la Princesse... Zelda est ta... ...'],
  ],
  zoraGreets: {
    ask: ['Ouah ha ha! Que veux-tu, petit homme? As-tu quelque chose à me demander?'],
    prompt: ['Que veux-tu?'],
    yes: 'Que vends-tu?',
    no: 'Je passais par là',
  },
  zoraPrice: {
    ask: ['Ouah ha ha! Ici, rien n\'est gratuit. Pour {price} Rubis: {item}.', 'Pour {price} Rubis: {item}.'],
    prompt: ['Que fais-tu?'],
    yes: 'Payer {price} Rubis',
    no: 'Renoncer',
  },
  zoraFree: {
    ask: ['Ouah ha ha! Aujourd\'hui, je ne demande rien: {item}.', 'Gratuit: {item}.'],
    prompt: ['Que fais-tu?'],
    yes: 'Le prendre',
    no: 'Renoncer',
  },
  zoraSells: [
    ['Ouah ha ha! Voilà pour toi: {item}. Et tu as un bonus gratuit avec.', 'Voilà pour toi: {item}.'],
    ['Tu peux prendre les voies magiques de l\'eau. Elles relient lacs et rivières.'],
    ['Si tu vois un tourbillon, plonge. Qui sait où tu vas ressortir!'],
  ],
  sickKid: [
    ['Je ne peux pas sortir, je suis malade... Kof kof...'],
    ['On dit que ce rhume vient du mauvais air de la montagne... Snif snif...'],
    ['Voici pour toi: {item}. Au lit, je ne m\'en sers pas.', 'C\'est pour toi: {item}.'],
  ],
  oldMan: [
    ['Les jeunes filles disparues sont en vie. Un Héros viendra les sauver, j\'y crois...'],
    ['Euh... Je parle trop. Merci de ta bonté envers un vieil homme.'],
    ['Euh... Je voulais te donner ceci: {item}.', 'C\'est pour toi: {item}.'],
  ],
  stumpy: [['Alors je te donne ceci: {item}. Bonne chance!', 'C\'est pour toi: {item}.']],
  mazeStart: [['Bienvenue dans le labyrinthe. Trouve la sortie en {seconds} secondes et tu gagnes ceci: {item}.', 'La sortie en {seconds} secondes, et c\'est à toi: {item}.'], ['Le temps commence maintenant. Vas-y!']],
  mazeRace: [['Tu es qualifié! Bravo! Voici ta récompense: {item}!', 'Bravo! C\'est à toi: {item}!']],
  merchantOffers: {
    ask: ['Approchez! En vente au tout petit prix de {price} Rubis: {item}!', 'Pour {price} Rubis: {item}!'],
    prompt: ['Ça t\'intéresse?'],
    yes: 'Je le prends',
    no: 'Pas besoin',
  },
  merchantFree: {
    ask: ['Approchez! Celui-ci ne coûte rien: {item}!', 'Gratuit: {item}!'],
    prompt: ['Ça t\'intéresse?'],
    yes: 'Je le prends',
    no: 'Pas besoin',
  },
  merchantSoldOut: [['J\'ai tout vendu. Reviens plus tard, d\'accord?']],
  smithsWelcome: {
    ask: ['Hé, toi! Bienvenue! Demande-nous ce que tu veux!'],
    prompt: ['Que veux-tu?'],
    yes: 'Forgez-moi quelque chose',
    no: 'Je ne fais que passer',
  },
  smithsAlone: [['Si mon ami perdu revient, on se remettra au travail. Seul, je ne peux rien pour toi.']],
  smithsTogether: [
    ['Oh! Quel beau jour! Tu as retrouvé mon ami! Nous sommes si heureux...'],
    ['Repasse nous voir! On te préparera quelque chose!'],
  ],
  smithsOffer: {
    ask: ['On te prépare ceci: {item}. Grosse remise! 10 Rubis seulement!', 'Pour 10 Rubis: {item}!'],
    prompt: ['Marché conclu?'],
    yes: 'Payer 10 Rubis',
    no: 'Un instant',
  },
  smithsAskAgain: { ask: ['C\'est sûr?'], prompt: ['C\'est sûr?'], yes: 'Oui', no: 'J\'ai changé d\'avis' },
  smithsDone: [['Le travail est fini: {item}! Tiens, prends!', 'C\'est fini: {item}!']],
  generousGuy: [['Prends ceci, mais ne le dis à personne: {item}. Ça reste entre nous!', 'Prends: {item}. Ça reste entre nous!']],
  capeSign: [['À celui qui porte la Cape, je donnerai ceci: {item}.', 'Pour le porteur de la Cape: {item}.']],
  tablet: [['Lève l\'Épée de Légende et tu recevras ceci: {item}.', 'Lève l\'Épée de Légende: {item}.']],
  bombShop: [['Du nouveau sur le comptoir! Achetez, monsieur, s\'il vous plaît!']],
  bombShopWithSuperBomb: [
    ['Du nouveau sur le comptoir! Achetez, monsieur, s\'il vous plaît!'],
    ['J\'ai aussi une Super Bombe toute neuve à 100 Rubis! Achetez-la aussi!'],
  ],
};

export { FRENCH_GIVERS };
