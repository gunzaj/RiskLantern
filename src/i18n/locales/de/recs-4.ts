import type { RecText } from '../../content'

// Everyday tasks added for a general audience.
export const recs4: Record<string, RecText> = {
  'spot-scams': {
    title: "Lerne die drei Anzeichen einer Betrugsnachricht",
    time: "~10 Minuten",
    need: "Zehn ruhige Minuten und dein Handy.",
    why: "Die meisten Menschen verlieren Geld durch eine Nachricht, die echt aussah, nicht durch einen Hacker. Fast jeder Betrug zeigt dieselben drei Anzeichen: Er macht Druck, er will einen Code, ein Passwort oder eine Zahlung, und er meldet sich zuerst bei dir. Wer sie kennt, erkennt die meisten Betrugsversuche in Sekunden.",
    steps: [
      "Merk dir die drei Anzeichen: Zeitdruck, die Bitte um ein Geheimnis oder Geld, und der andere hat sich zuerst gemeldet.",
      "Zeigt eine Nachricht eines davon, halte an und kontaktiere die Firma selbst, über ihre App oder die Nummer auf deiner Karte.",
      "Lies niemals einen Code vor und tippe ihn nicht ein, nur weil jemand am Telefon oder im Chat danach fragt.",
    ],
    subtasks: [
      "Lies die drei Anzeichen noch einmal: Eile, die Bitte um einen Code oder Geld, und sie haben sich zuerst gemeldet.",
      "Öffne dein Postfach oder deine Nachrichten und such eine Nachricht mit mindestens einem Anzeichen. Lösche oder melde sie.",
      "Speichere die echte Telefonnummer deiner Bank in deinen Kontakten, damit du nie einer Nummer aus einer Nachricht vertrauen musst.",
      "Mach es zur Regel: Du klickst nie auf einen Link, um dich anzumelden. Du öffnest die App oder tippst die Adresse selbst ein.",
      "Erkläre einem Familienmitglied die drei Anzeichen. So merkst du sie dir am besten.",
    ],
    learn: [
      { q: "Und wenn die Nachricht wirklich von meiner Bank ist?", a: "Dann verlierst du durchs Nachprüfen nichts. Schließe die Nachricht und kontaktiere die Bank über ihre App oder die Nummer auf deiner Karte. Eine echte Bank stört das nie." },
      { q: "Sie kennen schon meinen Namen und meine Adresse. Ist es dann echt?", a: "Nein. Solche Daten gelangen ständig aus Websites nach außen und sind billig zu kaufen. Das beweist nichts." },
    ],
  },
  'messenger-lock': {
    title: "Sichere WhatsApp, Signal oder Telegram mit einer PIN",
    time: "~5 Minuten",
    need: "Dein Handy mit geöffneter Messenger-App.",
    why: "Kriminelle übernehmen Messenger-Konten, indem sie dich dazu bringen, einen 6-stelligen Code weiterzugeben. Dann bitten sie in deinem Namen Familie und Freunde um Geld. Eine PIN in der App, die Verifizierung in zwei Schritten, stoppt sie selbst dann, wenn sie den Code haben.",
    steps: [
      "Öffne die Einstellungen deiner Messenger-App und such „Verifizierung in zwei Schritten“ oder „Registrierungssperre“.",
      "Leg eine PIN fest, die du dir merken kannst, und hinterlege eine E-Mail-Adresse zur Wiederherstellung, falls möglich.",
      "Gib niemals einen Code weiter, der per SMS ankommt, egal wer fragt.",
    ],
    subtasks: [
      "WhatsApp: Einstellungen → Konto → Verifizierung in zwei Schritten → einschalten und PIN wählen.",
      "Signal: Einstellungen → Konto → Registrierungssperre einschalten. Telegram: Einstellungen → Privatsphäre und Sicherheit → Zweistufige Bestätigung.",
      "Hinterlege eine E-Mail-Adresse zur Wiederherstellung, falls die App das anbietet, damit dich eine vergessene PIN nicht aussperrt.",
      "Speichere die PIN in deinem Passwortmanager oder schreib sie auf Papier.",
      "Sag deiner Familie: Wenn „du“ jemals per Nachricht um Geld bittest, sollen sie dich zuerst anrufen.",
    ],
    learn: [
      { q: "Warum sollte jemand mein Chat-Konto wollen?", a: "Um deinen Kontakten als du zu schreiben. „Hallo Mama, ich habe mein Handy verloren, kannst du mir Geld schicken?“ wirkt viel besser, wenn es von deinem echten Konto kommt." },
    ],
  },
  'recovery-options': {
    title: "Prüfe, wie du wieder in dein E-Mail-Konto kämst",
    time: "~15 Minuten",
    need: "Deine E-Mail-Zugangsdaten, dein Handy sowie Stift und Papier.",
    why: "Ein verlorenes Handy oder ein vergessenes Passwort sollte dich nicht dein Postfach kosten, denn über dein Postfach wird alles andere zurückgesetzt. Alte Telefonnummern und Adressen zur Wiederherstellung sind außerdem eine Hintertür: Wer sie besitzt, kommt hinein.",
    steps: [
      "Öffne die Sicherheitseinstellungen deines E-Mail-Kontos und sieh dir die Telefonnummer und die E-Mail-Adresse zur Wiederherstellung an.",
      "Entferne alles, was du nicht mehr nutzt, und trag etwas ein, das du nutzt.",
      "Drucke die Backup-Codes aus oder schreib sie ab und bewahre sie zu Hause auf.",
    ],
    subtasks: [
      "Öffne die Sicherheitseinstellungen deines E-Mail-Anbieters und such „Wiederherstellung“ oder „Möglichkeiten zur Bestätigung deiner Identität“.",
      "Prüfe die Telefonnummer zur Wiederherstellung. Entferne sie, wenn sie alt ist, und korrigiere sie, wenn sie falsch ist.",
      "Prüfe die E-Mail-Adresse zur Wiederherstellung. Es sollte ein Konto sein, das du noch nutzt und bei dem du dich anmelden kannst.",
      "Erstelle Backup-Codes, falls dein Anbieter sie anbietet, und schreib sie auf Papier.",
      "Sieh dir die Liste der angemeldeten Geräte an und melde alle ab, die du nicht kennst.",
    ],
    learn: [
      { q: "Was sind Backup-Codes?", a: "Einmal-Codes, mit denen du hineinkommst, wenn dein Handy verloren oder kaputt ist. Jeder funktioniert nur einmal, also bewahre das Blatt sicher zu Hause auf." },
    ],
  },
}
