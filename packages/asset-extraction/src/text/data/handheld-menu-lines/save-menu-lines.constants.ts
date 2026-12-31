/* @layer shared-asset-extraction @kind verbatim @source this project's own lines for the save menu and the start of a file, written in the game's dialogue format */
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';

const SAVE_MENU_LINES: Readonly<Record<HandheldMenuLanguage, readonly string[]>> = {
  en: [
    '[Speed 00]> Continue Game[2]   Save and Go On[3]   Save and Quit[Choose3]',
    '[Position 00][Speed 00]Where do you want to start?[2]    > Where I saved[3]       The usual place[Choose]',
    '[Position 00][Speed 00]How do you want to play?[2]    > Alone[3]       Together[Choose]',
    '[Position 00][Speed 00]This quest is complete.[2]    > Continue[3]       New Game[Choose]',
    '[Position 00][Speed 00]A copy of this game could not[2]be kept, so it stays as it is.',
  ],
  de: [
    '[Speed 00]> Weiterspielen[2]   Speichern und weiter[3]   Speichern und beenden[Choose3]',
    '[Position 00][Speed 00]Wo möchtest Du beginnen?[2]    > Wo ich gespeichert habe[3]       Am üblichen Ort[Choose]',
    '[Position 00][Speed 00]Wie möchtest Du spielen?[2]    > Allein[3]       Zusammen[Choose]',
    '[Position 00][Speed 00]Dieses Abenteuer ist beendet.[2]    > Weiterspielen[3]       Neues Spiel[Choose]',
    '[Position 00][Speed 00]Die Kopie dieses Spiels ging[2]nicht. Es bleibt, wie es ist.',
  ],
  es: [
    '[Speed 00]> Continuar[2]   Guardar y seguir[3]   Guardar y salir[Choose3]',
    '[Position 00][Speed 00]¿Dónde quieres empezar?[2]    > Donde guardé[3]       En el lugar de siempre[Choose]',
    '[Position 00][Speed 00]¿Cómo quieres jugar?[2]    > Solo[3]       Juntos[Choose]',
    '[Position 00][Speed 00]Esta aventura está completa.[2]    > Continuar[3]       Partida nueva[Choose]',
    '[Position 00][Speed 00]No se pudo guardar una copia,[2]así que todo queda igual.',
  ],
  fr: [
    '[Speed 00]> Continuer[2]   Sauvegarder et continuer[3]   Sauvegarder et quitter[Choose3]',
    '[Position 00][Speed 00]Où veux-tu commencer ?[2]    > Là où j\'ai sauvegardé[3]       Au lieu habituel[Choose]',
    '[Position 00][Speed 00]Comment veux-tu jouer ?[2]    > Seul[3]       Ensemble[Choose]',
    '[Position 00][Speed 00]Cette aventure est finie.[2]    > Continuer[3]       Nouvelle partie[Choose]',
    '[Position 00][Speed 00]La copie n\'a pas pu être[2]faite. Rien n\'a changé.',
  ],
  it: [
    '[Speed 00]> Continua[2]   Salva e continua[3]   Salva ed esci[Choose3]',
    '[Position 00][Speed 00]Dove vuoi iniziare?[2]    > Dove ho salvato[3]       Nel solito posto[Choose]',
    '[Position 00][Speed 00]Come vuoi giocare?[2]    > Da solo[3]       Insieme[Choose]',
    '[Position 00][Speed 00]Questa avventura è finita.[2]    > Continua[3]       Nuova partita[Choose]',
    '[Position 00][Speed 00]Non ho potuto fare la copia,[2]quindi tutto resta com\'è.',
  ],
  nl: [
    '[Speed 00]> Doorspelen[2]   Opslaan en doorspelen[3]   Opslaan en stoppen[Choose3]',
    '[Position 00][Speed 00]Waar wil je beginnen?[2]    > Waar ik opsloeg[3]       Op de gewone plek[Choose]',
    '[Position 00][Speed 00]Hoe wil je spelen?[2]    > Alleen[3]       Samen[Choose]',
    '[Position 00][Speed 00]Dit avontuur is voltooid.[2]    > Doorspelen[3]       Nieuw spel[Choose]',
    '[Position 00][Speed 00]De kopie is niet gelukt,[2]dus alles blijft zoals het is.',
  ],
  pl: [
    '[Speed 00]> Graj dalej[2]   Zapisz i graj dalej[3]   Zapisz i zakończ[Choose3]',
    '[Position 00][Speed 00]Gdzie chcesz zacząć?[2]    > Tam, gdzie zapisałem[3]       W zwykłym miejscu[Choose]',
    '[Position 00][Speed 00]Jak chcesz grać?[2]    > Samemu[3]       Razem[Choose]',
    '[Position 00][Speed 00]Ta przygoda jest ukończona.[2]    > Graj dalej[3]       Nowa gra[Choose]',
    '[Position 00][Speed 00]Nie udało się zapisać kopii,[2]więc wszystko zostaje.',
  ],
  pt: [
    '[Speed 00]> Continuar[2]   Salvar e continuar[3]   Salvar e sair[Choose3]',
    '[Position 00][Speed 00]Onde queres começar?[2]    > Onde salvei[3]       No lugar de sempre[Choose]',
    '[Position 00][Speed 00]Como queres jogar?[2]    > Sozinho[3]       Juntos[Choose]',
    '[Position 00][Speed 00]Esta aventura terminou.[2]    > Continuar[3]       Novo jogo[Choose]',
    '[Position 00][Speed 00]Não foi possível copiar,[2]por isso tudo fica igual.',
  ],
  sv: [
    '[Speed 00]> Spela vidare[2]   Spara och spela vidare[3]   Spara och avsluta[Choose3]',
    '[Position 00][Speed 00]Var vill du börja?[2]    > Där jag sparade[3]       På den vanliga platsen[Choose]',
    '[Position 00][Speed 00]Hur vill du spela?[2]    > Ensam[3]       Tillsammans[Choose]',
    '[Position 00][Speed 00]Det här äventyret är klart.[2]    > Fortsätt[3]       Nytt spel[Choose]',
    '[Position 00][Speed 00]Kopian gick inte att spara,[2]så allt är som det var.',
  ],
  ja: [
    '[Speed 00]> つづける[2]   セーブして つづける[3]   セーブして おわる[Choose3]',
    '[Position 00][Speed 00]どこから はじめますか?[2]    > セーブした ばしょ[3]       いつもの ばしょ[Choose]',
    '[Position 00][Speed 00]どう あそびますか?[2]    > ひとりで[3]       みんなで[Choose]',
    '[Position 00][Speed 00]ぼうけんは おわりました。[2]    > つづける[3]       はじめから[Choose]',
    '[Position 00][Speed 00]コピーが できませんでした。[2]データは そのままです。',
  ],
};

export { SAVE_MENU_LINES };
