/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const DUTCH_GIVERS: GiverTexts = {
  uncle: [
    ['Uhh... Ik wilde jou hier niet bij hebben... Je moest toch thuisblijven...'],
    ['Pak dit en luister: {item}.', '{item}. Pak het en luister.'],
    ['Een zwaard kan kracht verzamelen: houd de slag vast en laat dan los.'],
    ['Je kunt het! Red de Prinses... Zelda is jouw... ...'],
  ],
  zoraGreets: {
    ask: ['Wah ha ha! Wat wil je, kleine man? Wil je mij iets vragen?'],
    prompt: ['Wat wil je?'],
    yes: 'Wat verkoop je?',
    no: 'Ik kijk maar wat',
  },
  zoraPrice: {
    ask: ['Wah ha ha! Hier is niets gratis. Voor {price} Rupees: {item}.', 'Voor {price} Rupees: {item}.'],
    prompt: ['Wat doe je?'],
    yes: 'Betaal {price} Rupees',
    no: 'Toch maar niet',
  },
  zoraFree: {
    ask: ['Wah ha ha! Vandaag vraag ik hier niets voor: {item}.', 'Dit is gratis: {item}.'],
    prompt: ['Wat doe je?'],
    yes: 'Neem het aan',
    no: 'Toch maar niet',
  },
  zoraSells: [
    ['Wah ha ha! Alsjeblieft: {item}. Je krijgt er nog iets gratis bij.', 'Alsjeblieft: {item}.'],
    ['Je mag de magische waterwegen gebruiken. Ze verbinden meren en rivieren.'],
    ['Zie je een draaikolk, duik er dan in. Wie weet waar je bovenkomt!'],
  ],
  sickKid: [
    ['Ik mag niet naar buiten, want ik ben ziek... Kuch kuch...'],
    ['Ze zeggen dat het door de boze lucht van de berg komt... Snif...'],
    ['Dit is voor jou: {item}. In bed heb ik er niets aan.', 'Voor jou: {item}.'],
  ],
  oldMan: [
    ['De vermiste meisjes leven nog. Ik geloof dat een Held ze zal redden...'],
    ['Uhh... Ik praat te veel. Bedankt dat je zo goed was voor een oude man.'],
    ['Uhh... Dit wilde ik je geven: {item}.', 'Voor jou: {item}.'],
  ],
  stumpy: [['Dan geef ik je dit: {item}. Veel succes!', 'Voor jou: {item}.']],
  mazeStart: [['Welkom in het doolhof. Bereik het einde binnen {seconds} seconden en je krijgt dit: {item}.', 'Het einde binnen {seconds} seconden, en dit is voor jou: {item}.'], ['De tijd gaat nu in. Rennen!']],
  mazeRace: [['Gehaald! Gefeliciteerd! Dit is je prijs: {item}!', 'Gefeliciteerd! Voor jou: {item}!']],
  merchantOffers: {
    ask: ['Kom maar kijken! Nu te koop voor maar {price} Rupees: {item}!', 'Voor {price} Rupees: {item}!'],
    prompt: ['Interesse?'],
    yes: 'Ik neem het',
    no: 'Niet nodig',
  },
  merchantFree: {
    ask: ['Kom maar kijken! Dit kost je niets: {item}!', 'Dit is gratis: {item}!'],
    prompt: ['Interesse?'],
    yes: 'Ik neem het',
    no: 'Niet nodig',
  },
  merchantSoldOut: [['Alles is uitverkocht. Kom later terug, oké?']],
  smithsWelcome: {
    ask: ['Hé, jij daar! Welkom! Vraag ons wat je wilt!'],
    prompt: ['Wat wil je?'],
    yes: 'Maak iets voor mij',
    no: 'Ik kom alleen even langs',
  },
  smithsAlone: [['Als mijn maat terugkomt, kunnen we weer aan het werk. Alleen kan ik niets doen.']],
  smithsTogether: [
    ['Oh! Wat een blije dag! Je hebt mijn maat gevonden! We zijn zo gelukkig...'],
    ['Kom nog eens langs! Dan maken we iets voor je!'],
  ],
  smithsOffer: {
    ask: ['Dit maken wij voor jou: {item}. Grote korting! Maar 10 Rupees!', 'Voor 10 Rupees: {item}!'],
    prompt: ['Afgesproken?'],
    yes: 'Betaal 10 Rupees',
    no: 'Wacht even',
  },
  smithsAskAgain: { ask: ['Weet je het zeker?'], prompt: ['Zeker weten?'], yes: 'Ja', no: 'Toch maar niet' },
  smithsDone: [['Het werk is klaar: {item}! Hier, pak aan!', 'Klaar: {item}!']],
  generousGuy: [['Neem dit, maar vertel het niemand: {item}. Dit blijft onder ons!', 'Neem dit: {item}. Dit blijft onder ons!']],
  capeSign: [['Wie de Cape draagt, krijgt dit van mij: {item}.', 'Voor de drager van de Cape: {item}.']],
  tablet: [['Houd het Meesterzwaard omhoog en je krijgt dit: {item}.', 'Houd het Meesterzwaard omhoog: {item}.']],
  bombShop: [['Verse waar op de toonbank! Koop iets, meneer, alstublieft!']],
  bombShopWithSuperBomb: [
    ['Verse waar op de toonbank! Koop iets, meneer, alstublieft!'],
    ['Ik heb ook een nieuwe Superbom voor maar 100 Rupees! Koop die ook!'],
  ],
};

export { DUTCH_GIVERS };
