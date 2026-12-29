/* @layer shared-asset-extraction @kind verbatim @source this project's own lines for the quarter magic of the Pyramid's fairy, written in the game's dialogue format */
import type { QuarterMagicLanguage } from './quarter-magic-lines.type';

const QUARTER_MAGIC_LINES: Readonly<Record<QuarterMagicLanguage, readonly string[]>> = {
  en: [
    '[Position 01]Hocus pocus!  Half is not all.[2]Throw your [@magic-powder] into[3]the pond inside the [@pyramid-of-power].',
    'What lovely [@magic-powder]![2]I can feel the magic in you.[3]Let me make it even stronger!',
    'What lovely [@magic-powder]![2]But something is missing in[3]you.  Your magic is too weak.[Waitkey][Scroll]I will give this back to you.',
    'Your magic is stronger![2]Now you need only a quarter[3]of it for your magic items!',
  ],
  de: [
    '[Position 01]Ich seeehe.. Halb ist nicht[2]alles! Wirf [@magic-powder] in[3]den Brunnen in der [@pyramid-of-power].',
    'Oh, [@magic-powder]! Und in[2]Dir steckt schon Magie.[3]Ich mache sie noch stärker!',
    'Oh, [@magic-powder]! Aber Dir[2]fehlt noch etwas. Deine[3]Magie ist zu schwach.[Waitkey][Scroll]Ich gebe es Dir zurück!',
    'Deine Magie wurde stärker![2]Dir wird nur noch ein[3]Viertel Magie abgezogen!',
  ],
  es: [
    '[Position 01]¡Abracadabra! La mitad no es[2]todo. Lanza [@magic-powder] al[3]estanque de la [@pyramid-of-power].',
    '¡Oh, [@magic-powder]![2]Siento la magia en ti.[3]¡La haré aún más fuerte!',
    '¡Oh, [@magic-powder]! Pero[2]te falta algo. Tu magia aún[3]es muy débil.[Waitkey][Scroll]¡Toma, te lo devuelvo!',
    '¡Tu magia es más fuerte![2]¡Tus objetos mágicos solo[3]gastan una cuarta parte!',
  ],
  fr: [
    '[Position 01]La moitié ne suffit pas ![2]Jette la [@magic-powder] dans[3]l\'étang de la [@pyramid-of-power].',
    'Oh, de la [@magic-powder] ![2]Et la magie est déjà en toi.[3]Je vais la rendre plus forte !',
    'Oh, de la [@magic-powder] ![2]Mais il te manque quelque[3]chose. Ta magie est faible.[Waitkey][Scroll]Je te la rends !',
    'Ta magie est plus forte ![2]Tes objets magiques n\'en[3]usent plus qu\'un quart !',
  ],
  it: [
    '[Position 01]Abracadabra! La metà non è[2]tutto. Getta [@magic-powder][3]nello stagno della [@pyramid-of-power].',
    'Oh, [@magic-powder]![2]Sento la magia in te.[3]La renderò ancora più forte!',
    'Oh, [@magic-powder]! Ma ti[2]manca qualcosa. La tua[3]magia è ancora debole.[Waitkey][Scroll]Ecco, te la restituisco!',
    'La tua magia è più forte![2]I tuoi oggetti magici ne[3]usano solo un quarto!',
  ],
  ja: [
    '[Position 01]くろまによ~んくろまによ~ん[2][@pyramid-of-power]のいずみに[3][@magic-powder]を投げなされ~。',
    'まあ、[@magic-powder]ね![2]あなたの中に魔法を感じるわ。[3]もっと つよくしてあげる!',
    'まあ、[@magic-powder]ね![2]でも あなたには何かが[3]たりないの。魔法がよわいわ。[Waitkey][Scroll]これは きみにかえすわ。',
    '魔法の力が つよくなった![2]これからは 4ぶんの1しか[3]魔法は へらないぞ。',
  ],
  nl: [
    '[Position 01]Abracadabra! De helft is niet[2]alles. Gooi [@magic-powder] in[3]de vijver in de [@pyramid-of-power].',
    'O, [@magic-powder]![2]Ik voel de magie in jou.[3]Ik maak haar nog sterker!',
    'O, [@magic-powder]! Maar er[2]ontbreekt iets. Jouw magie[3]is nog te zwak.[Waitkey][Scroll]Hier, neem het terug!',
    'Je magie is sterker![2]Je magische voorwerpen[3]kosten nog maar een kwart!',
  ],
  pl: [
    '[Position 01]Abrakadabra! Połowa to nie[2]wszystko. [@pyramid-of-power] kryje[3]staw. Wrzuć [@magic-powder]!',
    'Och, [@magic-powder]![2]Czuję w tobie magię.[3]Sprawię, że będzie silniejsza!',
    'Och, [@magic-powder]! Ale[2]czegoś ci brakuje. Twoja[3]magia jest za słaba.[Waitkey][Scroll]Proszę, oddaję ci go!',
    'Twoja magia jest silniejsza![2]Magiczne przedmioty zużywają[3]tylko jedną czwartą!',
  ],
  pt: [
    '[Position 01]Abracadabra! A metade não é[2]tudo. Jogue [@magic-powder][3]no lago dentro da [@pyramid-of-power].',
    'Oh, [@magic-powder]![2]Sinto a magia em você.[3]Vou deixá-la mais forte!',
    'Oh, [@magic-powder]! Mas[2]falta algo em você. Sua[3]magia ainda é fraca.[Waitkey][Scroll]Tome, pegue de volta!',
    'Sua magia está mais forte![2]Seus itens mágicos gastam[3]só um quarto!',
  ],
  sv: [
    '[Position 01]Abrakadabra! Hälften är inte[2]allt. Kasta [@magic-powder] i[3]dammen inne i [@pyramid-of-power].',
    'Åh, [@magic-powder]![2]Jag känner magin i dig.[3]Jag ska göra den starkare!',
    'Åh, [@magic-powder]! Men[2]något fattas. Din magi är[3]ännu för svag.[Waitkey][Scroll]Här, ta tillbaka det!',
    'Din magi är starkare![2]Dina magiska föremål kostar[3]bara en fjärdedel!',
  ],
};

export { QUARTER_MAGIC_LINES };
