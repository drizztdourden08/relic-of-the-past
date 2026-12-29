/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const SWEDISH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Tack vare dig slipper jag ur de onda monstrens klor. Tack.'],
    ['Ganon kunde inte bryta de vises sigill ensam. Därför använde han trollkarlen Agahnim.'],
    ['Med våra krafter bröt han sigillet, och sedan stängde han in oss i de här kristallerna.'],
    ['Men Ganon räknade inte med att du skulle komma så här långt. Fortsätt och ge inte upp. Skynda dig.'],
  ],
  maidenTower: [
    ['Tack för att du kom så långt för att rädda mig. Du är verkligen Hjälten i legenden.'],
    ['Ganon väntar i sitt torn. Han vill gå genom porten mellan de två världarna.'],
    ['Är han väl i Ljusvärlden kan ingen stoppa honom. I den här världen kan du ännu hitta honom.'],
    ['Gör det som barriären kräver och gå till den här platsen: {tower}. Vi bryter den med vår kraft.'],
  ],
  sageTest: [
    ['Bra. Som ett prov, kan du hämta det här åt mig: {pendant}? Det finns på den här platsen: {dungeon}.'],
    ['Kommer du hit med det ska jag berätta mer om legenden och ge dig något i gengäld.'],
    ['Ge dig nu av.'],
  ],
  sageTestAnywhere: [
    ['Bra. Som ett prov, kan du hitta det här och komma hit med det: {pendant}?'],
    ['Då ska jag berätta mer om legenden och ge dig något i gengäld.'],
  ],
  sageTestPalace: [
    ['Bra. Som ett prov, kan du besegra ondskan på den här platsen: {dungeon}?'],
    ['Då ska jag berätta mer om legenden och ge dig något i gengäld.'],
  ],
  sageThanks: [
    ['Åh. Du besegrade ondskan på den här platsen: {dungeon}. Nu ska jag berätta mer om legenden.'],
    ['För länge sedan skyddade Hyrules riddare kungahuset och vaktade Hängsmyckena.'],
    ['De flesta stupade i det stora kriget. Bland deras ättlingar måste en Hjälte träda fram.'],
    ['Jag förstår. Jag tror på dig. Gå och sök Hängsmyckena. Och ta det här med dig.'],
  ],
  sageDarkWorld: [
    ['Det är jag, Sahasrahla. Jag talar till dig genom tomheten med telepati.'],
    ['Den här platsen var det Gyllene Landet, men ond makt gjorde den till Mörkervärlden.'],
    ['För att rädda Ljusvärlden måste du ta tillbaka den Gyllene Kraften och befria de sju flickorna.'],
    ['De är inlåsta i hålor fulla av monster och fällor. Sök efter dem i båda världarna.'],
    ['Jag kan bara lita på dig. Snälla, uppfyll en gammal mans önskan.'],
  ],
  sagePearl: [
    ['Men jag känner hur hjälplös du är. Innan du går vidare, hitta det här: {item}.'],
    ['Det skyddar dig mot Mörkervärldens magi, så att du behåller din skepnad.'],
  ],
  sageCave: [['Något är gömt på den här platsen: {place}. Gå och hämta det.']],
  tileTreasure: [
    ['Det är jag, Sahasrahla. När du rör de här plattorna kan jag tala med dig genom telepati.'],
    ['Här är ett tips: i det här palatset finns gömda skatter. Leta efter alla.'],
  ],
  tilePearl: [
    ['Det är jag, Sahasrahla den äldste. Har du det här: {item}? Om inte, leta vidare.'],
    ['Den som bär det behåller sin skepnad i Mörkervärlden. Glöm det inte.'],
  ],
  tileZelda: [['Hör du mig? Det är jag, Zelda. Jag vet att du gör ditt bästa, men skynda dig...']],
  aginahBook: [
    ['Jag är Aginah. Jag känner något i det Gyllene Landet som de sju vise förseglade.'],
    ['Det måste vara ett omen om den Stora Katastrofen som Hyliafolket förutsade.'],
    ['Profetian säger att Hjälten ska stå i öknen med det här: {book}.'],
    ['Med det kan du läsa Hyliafolkets språk. Har du det inte, leta vidare.'],
  ],
  aginahPendants: [
    ['Du har samlat de tre Hängsmyckena.'],
    ['Är du Hjälten med Vishet, Mod och Kraft blir det som sover i skogen ditt.'],
  ],
  aginahTrials: [['Dina prövningar har gjort dig starkare. Hjältens blod måste rinna i dina ådror...']],
  pedestalAwaits: [['Gå till den Förlorade Skogen. Det som vilar i piedestalen väntar på Hjälten.']],
  pedestalStone: [
    ['På Katastrofens afton vinner Hjälten dygdens tecken.'],
    ['Det som sover i den här stenen tar han då, trogen Riddarnas ätt.'],
  ],
  lastPendant: [['Det här är det sista av de tre Hängsmyckena. Något väntar på dig i den Förlorade Skogen.']],
  villageLegend: {
    ask: ['Hyliafolket gömde många skatter i det här landet. En av dem sover djupt i skogen...'],
    prompt: ['Förstår du?'],
    yes: 'Ja',
    no: 'Inte alls',
  },
  oldManPearl: [
    ['Trollkarlen har lurat Kungen och försöker nu öppna vägen till Mörkervärlden.'],
    ['För ditt uppdrag behöver du det här: {item}. Har du det inte, leta vidare.'],
    ['Nu kan jag bara lindra din trötthet... Kom tillbaka när du vill.'],
  ],
  bullyPearl: [
    ['Vad vill du? Har du något att säga mig, din dumma kanin?'],
    ['Jag kom hit för den Gyllene Kraften. Nu är jag ett monster och kommer inte hem.'],
    ['Om jag bara hade det här: {item}. Då fick jag min skepnad åter. Så stick. Schas.'],
  ],
  stumpyFlute: {
    ask: ['Här fick jag den här skepnaden. Min flöjt tappade jag i den andra världen...'],
    prompt: ['Letar du efter min flöjt?'],
    yes: 'Ja',
    no: 'Aldrig i livet',
  },
  neighbourZora: [
    ['Hej. Ursäkta min igenvuxna trädgård. Jag ska berätta en spännande historia.'],
    ['Vid flodens källa finns en sjö full av Zoror, men den är svår att hitta.'],
    ['Zora vaktar en skatt där. He he he. Den skulle jag gärna se.'],
  ],
  gossipSwamp: [
    ['He he. Tack. Det är faktiskt monstrens magi som får det att regna i träsket.'],
    ['Märket på marken där visar vilken magi du behöver. Då kanske regnet slutar.'],
  ],
  gossipSwampSecret: [
    ['He he. Tack. Det är faktiskt monstrens magi som får det att regna i träsket.'],
    ['Det finns ett märke på marken där, men det är utslitet. Rätt magi måste du hitta själv.'],
  ],
  gossipSwampOpen: [['He he. Tack. Det har slutat regna i träsket. Ruinen där står öppen, sägs det.']],
  fortuneTower: [['Abrakadabra. Den sanne Hjälten hittar en skatt i tornet på berget.']],
};

export { SWEDISH_GUIDES };
