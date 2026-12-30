/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const POLISH_GIVERS: GiverTexts = {
  uncle: [
    ['Ach... Nie chciałem cię w to mieszać... Miałeś zostać w domu...'],
    ['Weź to i słuchaj: {item}.', '{item}. Weź i słuchaj.'],
    ['W mieczu możesz skupić siłę: przytrzymaj cios, a potem go puść.'],
    ['Dasz radę! Uratuj Księżniczkę... Zelda jest twoją... ...'],
  ],
  zoraGreets: {
    ask: ['Ła ha ha! Czego chcesz, mały człowieku? Masz do mnie jakąś sprawę?'],
    prompt: ['Czego chcesz?'],
    yes: 'Co sprzedajesz?',
    no: 'Tylko zaglądam',
  },
  zoraPrice: {
    ask: ['Ła ha ha! Tu nic nie jest za darmo. Za {price} rupii: {item}.', 'Za {price} rupii: {item}.'],
    prompt: ['Co robisz?'],
    yes: 'Zapłać {price} rupii',
    no: 'Jednak nie',
  },
  zoraFree: {
    ask: ['Ła ha ha! Dziś nic za to nie chcę: {item}.', 'To jest za darmo: {item}.'],
    prompt: ['Co robisz?'],
    yes: 'Przyjmij',
    no: 'Jednak nie',
  },
  zoraSells: [
    ['Ła ha ha! Proszę bardzo: {item}. A do tego dostajesz coś gratis.', 'Proszę bardzo: {item}.'],
    ['Możesz używać magicznych dróg wodnych. Łączą jeziora i rzeki.'],
    ['Gdy zobaczysz wir, zanurkuj. Kto wie, gdzie wypłyniesz!'],
  ],
  sickKid: [
    ['Nie mogę wyjść, bo jestem chory... Kaszl, kaszl...'],
    ['Mówią, że to przez złe powietrze z góry... Pociąg nosem...'],
    ['Mam to dla ciebie: {item}. W łóżku mi się nie przyda.', 'To dla ciebie: {item}.'],
  ],
  oldMan: [
    ['Zaginione dziewczęta wciąż żyją. Wierzę, że uratuje je Bohater...'],
    ['Ech... Za dużo mówię. Dziękuję za dobroć dla starego człowieka.'],
    ['Ech... Chciałem ci to dać: {item}.', 'To dla ciebie: {item}.'],
  ],
  stumpy: [['W takim razie daję ci to: {item}. Powodzenia!', 'To dla ciebie: {item}.']],
  mazeStart: [['Witaj w labiryncie. Dotrzyj do końca w {seconds} sekund, a dostaniesz to: {item}.', 'Do końca w {seconds} sekund i to jest twoje: {item}.'], ['Czas start. Biegnij!']],
  mazeRace: [['Udało się! Gratulacje! Oto twoja nagroda: {item}!', 'Gratulacje! To twoje: {item}!']],
  merchantOffers: {
    ask: ['Zapraszam! Sprzedam to za jedyne {price} rupii: {item}!', 'Za {price} rupii: {item}!'],
    prompt: ['Zainteresowany?'],
    yes: 'Biorę',
    no: 'Nie potrzebuję',
  },
  merchantFree: {
    ask: ['Zapraszam! To nic nie kosztuje: {item}!', 'To jest za darmo: {item}!'],
    prompt: ['Zainteresowany?'],
    yes: 'Biorę',
    no: 'Nie potrzebuję',
  },
  merchantSoldOut: [['Wszystko sprzedane. Wróć później, dobrze?']],
  smithsWelcome: {
    ask: ['Hej, ty! Witaj! Proś nas, o co chcesz!'],
    prompt: ['Czego chcesz?'],
    yes: 'Zróbcie coś dla mnie',
    no: 'Tylko tu zaglądam',
  },
  smithsAlone: [['Jeśli mój wspólnik wróci, znów będziemy pracować. Sam nic dla ciebie nie zrobię.']],
  smithsTogether: [
    ['Och! Cóż za szczęśliwy dzień! Mój wspólnik się odnalazł! Tak się cieszymy...'],
    ['Zajrzyj tu znowu! Wtedy coś dla ciebie zrobimy!'],
  ],
  smithsOffer: {
    ask: ['Zrobimy to dla ciebie: {item}. Duża zniżka! Tylko 10 rupii!', 'Za 10 rupii: {item}!'],
    prompt: ['Umowa stoi?'],
    yes: 'Zapłać 10 rupii',
    no: 'Chwileczkę',
  },
  smithsAskAgain: { ask: ['Na pewno?'], prompt: ['Na pewno?'], yes: 'Tak', no: 'Zmieniłem zdanie' },
  smithsDone: [['Robota skończona: {item}! Proszę, trzymaj!', 'Gotowe: {item}!']],
  generousGuy: [['Weź to, ale nikomu nie mów: {item}. Niech to zostanie między nami.', 'Weź to: {item}. To między nami.']],
  capeSign: [['Temu, kto nosi Pelerynę, dam to: {item}.', 'Dla noszącego Pelerynę: {item}.']],
  tablet: [['Unieś Miecz Mistrzowski, a otrzymasz to: {item}.', 'Unieś Miecz Mistrzowski: {item}.']],
  bombShop: [['Świeży towar na ladzie! Proszę kupować, panie!']],
  bombShopWithSuperBomb: [
    ['Świeży towar na ladzie! Proszę kupować, panie!'],
    ['Mam też nową Superbombę za jedyne 100 rupii! Proszę kupić i ją!'],
  ],
};

export { POLISH_GIVERS };
