/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const SWEDISH_GIVERS: GiverTexts = {
  uncle: [
    ['Uhh... Jag ville inte blanda in dig... Jag sa ju att du skulle stanna hemma...'],
    ['Ta det här och lyssna: {item}.', '{item}. Ta det och lyssna.'],
    ['Ett svärd kan samla kraft: håll kvar slaget och släpp det sedan.'],
    ['Du klarar det! Rädda Prinsessan... Zelda är din... ...'],
  ],
  zoraGreets: {
    ask: ['Wah ha ha! Vad vill du, lille man? Har du något att fråga mig?'],
    prompt: ['Vad vill du?'],
    yes: 'Vad säljer du?',
    no: 'Tittar bara in',
  },
  zoraPrice: {
    ask: ['Wah ha ha! Inget är gratis här. För {price} rupier: {item}.', 'För {price} rupier: {item}.'],
    prompt: ['Vad gör du?'],
    yes: 'Betala {price} rupier',
    no: 'Nej, det räcker',
  },
  zoraFree: {
    ask: ['Wah ha ha! I dag begär jag inget för detta: {item}.', 'Detta är gratis: {item}.'],
    prompt: ['Vad gör du?'],
    yes: 'Ta emot det',
    no: 'Nej, det räcker',
  },
  zoraSells: [
    ['Wah ha ha! Varsågod: {item}. Och du får något gratis på köpet.', 'Varsågod: {item}.'],
    ['Du får använda de magiska vattenvägarna. De binder ihop sjöar och floder.'],
    ['Ser du en virvel, så dyk i den. Vem vet var du kommer upp!'],
  ],
  sickKid: [
    ['Jag får inte gå ut, för jag är sjuk... Host, host...'],
    ['Folk säger att det kommer av den onda luften från berget... Snörvel...'],
    ['Det här är till dig: {item}. I sängen har jag ingen nytta av det.', 'Till dig: {item}.'],
  ],
  oldMan: [
    ['De försvunna flickorna lever än. Jag tror att en Hjälte ska rädda dem...'],
    ['Uhh... Jag pratar för mycket. Tack för att du var så snäll mot en gammal man.'],
    ['Uhh... Jag ville ge dig det här: {item}.', 'Till dig: {item}.'],
  ],
  stumpy: [['Då får du det här av mig: {item}. Lycka till!', 'Till dig: {item}.']],
  mazeStart: [['Välkommen till labyrinten. Nå slutet inom {seconds} sekunder så får du det här: {item}.', 'Nå slutet inom {seconds} sekunder, så är det ditt: {item}.'], ['Tiden börjar nu. Spring!']],
  mazeRace: [['Du klarade det! Grattis! Här är ditt pris: {item}!', 'Grattis! Till dig: {item}!']],
  merchantOffers: {
    ask: ['Kom och titta! Till salu för bara {price} rupier: {item}!', 'För {price} rupier: {item}!'],
    prompt: ['Intresserad?'],
    yes: 'Jag tar det',
    no: 'Behövs inte',
  },
  merchantFree: {
    ask: ['Kom och titta! Detta kostar ingenting: {item}!', 'Detta är gratis: {item}!'],
    prompt: ['Intresserad?'],
    yes: 'Jag tar det',
    no: 'Behövs inte',
  },
  merchantSoldOut: [['Allt är slutsålt. Kom tillbaka senare, okej?']],
  smithsWelcome: {
    ask: ['Hallå där! Välkommen! Be oss om vad du vill!'],
    prompt: ['Vad vill du?'],
    yes: 'Gör något åt mig',
    no: 'Jag tittade bara in',
  },
  smithsAlone: [['Om min kompanjon kommer tillbaka kan vi arbeta igen. Ensam kan jag inte göra något.']],
  smithsTogether: [
    ['Åh! Vilken lycklig dag! Du hittade min kompanjon! Vi är så glada...'],
    ['Kom hit igen! Då gör vi något åt dig!'],
  ],
  smithsOffer: {
    ask: ['Det här gör vi åt dig: {item}. Stor rabatt! Bara 10 rupier!', 'För 10 rupier: {item}!'],
    prompt: ['Är vi överens?'],
    yes: 'Betala 10 rupier',
    no: 'Vänta lite',
  },
  smithsAskAgain: { ask: ['Är du säker?'], prompt: ['Är du säker?'], yes: 'Ja', no: 'Jag har ångrat mig' },
  smithsDone: [['Arbetet är klart: {item}! Här, ta emot!', 'Klart: {item}!']],
  generousGuy: [['Ta det här, men säg det inte till någon: {item}. Det stannar mellan oss!', 'Ta det här: {item}. Det stannar mellan oss!']],
  capeSign: [['Den som bär Manteln får det här av mig: {item}.', 'Till den som bär Manteln: {item}.']],
  tablet: [['Håll upp Mästersvärdet så får du det här: {item}.', 'Håll upp Mästersvärdet: {item}.']],
  bombShop: [['Färska varor på disken! Köp något, herrn, är ni snäll!']],
  bombShopWithSuperBomb: [
    ['Färska varor på disken! Köp något, herrn, är ni snäll!'],
    ['Jag har också en ny Superbomb för bara 100 rupier! Köp den också!'],
  ],
};

export { SWEDISH_GIVERS };
