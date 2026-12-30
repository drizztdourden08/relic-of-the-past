/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const GERMAN_GIVERS: GiverTexts = {
  uncle: [
    ['Uhh... Ich wollte dich nicht hineinziehen... Du solltest doch im Haus bleiben...'],
    ['Nimm das und hör zu: {item}.', '{item}. Nimm es und hör zu.'],
    ['Im Schwert kannst du Kraft sammeln: den Schlag halten und dann loslassen.'],
    ['Du schaffst es! Rette die Prinzessin... Zelda ist deine... ...'],
  ],
  zoraGreets: {
    ask: ['Wah ha ha! Was willst du, Kleiner? Möchtest du mich etwas fragen?'],
    prompt: ['Was willst du?'],
    yes: 'Was verkaufst du?',
    no: 'Nur mal schauen',
  },
  zoraPrice: {
    ask: ['Wah ha ha! Umsonst gibt es nichts. Das kostet {price} Rubine: {item}.', 'Für {price} Rubine: {item}.'],
    prompt: ['Was machst du?'],
    yes: '{price} Rubine zahlen',
    no: 'Doch nicht',
  },
  zoraFree: {
    ask: ['Wah ha ha! Heute verlange ich nichts dafür: {item}.', 'Das ist umsonst: {item}.'],
    prompt: ['Was machst du?'],
    yes: 'Annehmen',
    no: 'Doch nicht',
  },
  zoraSells: [
    ['Wah ha ha! Bitte sehr: {item}. Dazu bekommst du noch etwas gratis.', 'Bitte sehr: {item}.'],
    ['Du darfst die magischen Wasserwege nutzen. Sie verbinden Seen und Flüsse.'],
    ['Siehst du einen Strudel, tauch hinein. Wer weiß, wo du auftauchst!'],
  ],
  sickKid: [
    ['Ich darf nicht raus, weil ich krank bin... Hust, hust...'],
    ['Die Leute sagen, das kommt von der bösen Luft vom Berg... Schnief...'],
    ['Das ist für dich: {item}. Im Bett brauche ich es nicht.', 'Für dich: {item}.'],
  ],
  oldMan: [
    ['Die vermissten Mädchen leben noch. Ich glaube, ein Held wird sie retten...'],
    ['Uhh... Ich rede zu viel. Danke, dass du so nett zu einem alten Mann warst.'],
    ['Uhh... Das wollte ich dir geben: {item}.', 'Für dich: {item}.'],
  ],
  stumpy: [['Dann gebe ich dir das hier: {item}. Viel Glück!', 'Für dich: {item}.']],
  mazeStart: [['Willkommen im Labyrinth. Finde in {seconds} Sekunden zum Ziel, dann bekommst du das hier: {item}.', 'In {seconds} Sekunden zum Ziel, dann gehört es dir: {item}.'], ['Die Zeit läuft. Los!']],
  mazeRace: [['Geschafft! Glückwunsch! Das hier gehört jetzt dir: {item}!', 'Geschafft! Für dich: {item}!']],
  merchantOffers: {
    ask: ['Nur herbei! Heute für lächerliche {price} Rubine: {item}!', 'Für {price} Rubine: {item}!'],
    prompt: ['Interesse?'],
    yes: 'Ich nehme es',
    no: 'Brauche ich nicht',
  },
  merchantFree: {
    ask: ['Nur herbei! Das hier kostet nichts: {item}!', 'Das ist umsonst: {item}!'],
    prompt: ['Interesse?'],
    yes: 'Ich nehme es',
    no: 'Brauche ich nicht',
  },
  merchantSoldOut: [['Alles ausverkauft. Komm später wieder, ja?']],
  smithsWelcome: {
    ask: ['He, du! Willkommen! Was können wir für dich tun?'],
    prompt: ['Was können wir tun?'],
    yes: 'Macht etwas für mich',
    no: 'Ich schaue nur vorbei',
  },
  smithsAlone: [['Kommt mein Partner zurück, können wir wieder arbeiten. Allein kann ich nichts tun.']],
  smithsTogether: [
    ['Oh! Was für ein Glückstag! Du hast meinen Partner gefunden! Wir sind so froh...'],
    ['Komm wieder vorbei! Dann machen wir etwas für dich!'],
  ],
  smithsOffer: {
    ask: ['Das machen wir für dich: {item}. Sonderpreis! Nur 10 Rubine!', 'Für 10 Rubine: {item}!'],
    prompt: ['Abgemacht?'],
    yes: '10 Rubine zahlen',
    no: 'Moment mal',
  },
  smithsAskAgain: { ask: ['Bist du sicher?'], prompt: ['Bist du sicher?'], yes: 'Ja', no: 'Lieber nicht' },
  smithsDone: [['Die Arbeit ist fertig: {item}! Hier, nimm!', 'Fertig: {item}!']],
  generousGuy: [['Nimm das, aber sag es keinem: {item}. Das bleibt unter uns, ja?', 'Nimm das: {item}. Das bleibt unter uns!']],
  capeSign: [['Wer den Umhang trägt, bekommt das von mir: {item}.', 'Für den Träger des Umhangs: {item}.']],
  tablet: [['Halte das Master-Schwert hoch und du bekommst das: {item}.', 'Halte das Master-Schwert hoch: {item}.']],
  bombShop: [['Frische Ware auf der Theke! Bitte kaufen Sie, mein Herr!']],
  bombShopWithSuperBomb: [
    ['Frische Ware auf der Theke! Bitte kaufen Sie, mein Herr!'],
    ['Neu im Angebot ist auch eine Superbombe für nur 100 Rubine! Bitte kaufen!'],
  ],
};

export { GERMAN_GIVERS };
