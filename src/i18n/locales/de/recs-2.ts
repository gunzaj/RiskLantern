import type { RecText } from '../../content'

export const recs2: Record<string, RecText> = {
  'lockdown-mode': {
    title: "Stell dein Handy auf den strengsten Sicherheitsmodus",
    time: '~15 Minuten',
    why: 'Wenn du es mit fähigen Angreifern zu tun hast, schaltet der Lockdown Mode (auf Deutsch „Blockierungsmodus“) von Apple die Angriffswege ab, die Söldner-Spyware nutzt. Er ist genau für Menschen gemacht, die allein wegen ihrer Person oder Rolle gezielt angegriffen werden.',
    steps: [
      'Auf iPhone/Mac: Einstellungen → Datenschutz & Sicherheit → Blockierungsmodus (Lockdown Mode).',
      'Lies zuerst, was er einschränkt. Er tauscht etwas Komfort gegen starken Schutz.',
      'Android-Nutzer: Bleib bei den Sicherheitsupdates auf dem Laufenden und meide Apps aus Quellen außerhalb von Google Play; erwäge ein separates, sauberes Gerät für sensible Aufgaben.',
    ],
    subtasks: [
      'Lies die Apple-Supportseite (Tool oben), damit du weißt, was nicht mehr funktioniert: Einige Nachrichten, Anhänge und Websites werden blockiert.',
      'Auf dem iPhone: Einstellungen → Datenschutz & Sicherheit → Blockierungsmodus.',
      'Scrolle nach unten, tippe auf „Blockierungsmodus aktivieren“ und bestätige. Das Handy startet neu.',
      'Probiere deine täglichen Apps einmal aus und notiere, was nicht mehr geht; die meisten können damit leben.',
      'Android-Alternative statt dieser Liste: Prüfe, ob alles auf dem neuesten Stand ist, entferne alle Apps, die nicht aus dem Play Store stammen, und halte ein separates, schlichtes Gerät für sensible Aufgaben bereit.',
    ],
    tools: [{}],
  },
  'money-mfa': {
    title: "Sichere deine Geldkonten mit einem zweiten Schloss",
    time: '~15 Minuten pro Konto',
    need: 'Dein Handy mit einer Authenticator-App, deine Anmeldedaten für Bank und Broker sowie Papier für Backup-Codes.',
    toolsTitle: 'Wähle eine Authenticator-App',
    why: 'Zugänge zu Bank, Broker und Altersvorsorge sind mehr wert als deine E-Mail, aber die meisten schützen sie schwächer: ein wiederverwendetes Passwort plus SMS-Codes, die ein Angreifer abfangen kann. Eine Authenticator-App oder ein Passkey für diese Konten ist die wirksamste Verteidigung für dein Geld.',
    steps: [
      'Liste deine Geldkonten auf: Bank, Broker, Altersvorsorge.',
      'Stelle bei jedem den zweiten Faktor von SMS auf eine Authenticator-App oder einen Passkey um.',
      'Bewahre die Backup-/Wiederherstellungscodes auf Papier auf, nicht als Screenshots.',
    ],
    subtasks: [
      'Schreib jedes Geldkonto auf, bei dem du dich anmeldest (Bank, Broker, Altersvorsorge, Rentenportal).',
      'Öffne das erste und geh zu seinen Sicherheits- bzw. Anmeldeeinstellungen.',
      'Füge eine Authenticator-App oder einen Passkey als zweiten Faktor hinzu.',
      'Schalte SMS-Codes für dieses Konto AUS.',
      'Speichere die Backup-Codes auf Papier und bewahre sie sicher auf.',
      'Wiederhole das für jedes weitere Geldkonto.',
      'Melde dich bei einem Konto ab und wieder an, um zu bestätigen, dass die neue Methode funktioniert.',
    ],
    learn: [
      {
        q: 'MFA, 2FA, Bestätigung in zwei Schritten: Ist das dasselbe?',
        a: 'Im Grunde ja. Es bedeutet jeweils „ein zweiter Nachweis zusätzlich zu deinem Passwort“. Verschiedene Websites nutzen unterschiedliche Namen für dieselbe Idee.',
      },
      {
        q: 'Was ist eine Authenticator-App?',
        a: 'Eine kostenlose App auf deinem Handy, die alle 30 Sekunden einen neuen 6-stelligen Code anzeigt. Nach dem Passwort tippst du den aktuellen Code ein. Ein gestohlenes Passwort allein reicht dann nicht mehr, um hineinzukommen.',
      },
      {
        q: 'Warum nicht einfach SMS?',
        a: 'SMS-Codes können auf das Handy eines Angreifers umgeleitet („SIM-Swapping“) oder dir in Echtzeit abgeluchst werden. Codes aus einer App laufen nie über das Mobilfunknetz.',
      },
      {
        q: 'Was ist ein Passkey?',
        a: 'Eine Anmeldung, die auf deinem Gerät gespeichert ist und mit Fingerabdruck, Gesicht oder PIN entsperrt wird. Sie funktioniert nur auf der echten Website, eine gefälschte Seite kann sie also nicht stehlen.',
      },
    ],
    lookFor: [
      'Open Source oder von einem Unternehmen mit langjährig gutem Ruf in Sachen Sicherheit.',
      'Eine Möglichkeit, deine Codes zu sichern oder umzuziehen, damit ein verlorenes Handy keine Katastrophe ist.',
      'Keine Werbung und kein Druck durch „kostenlose Testphasen“.',
      'Installiert aus dem offiziellen App-Store deines Handys oder von der Website des Herstellers, nie über eine Anzeige oder ein Suchergebnis.',
    ],
    tools: [
      {
        tags: ['Kostenlos', 'Open Source', 'iPhone & Android'],
        note: 'Kostenlos und Open Source, von den Machern von Proton Mail. Eine gute Standardwahl, wenn du keine Vorliebe hast.',
      },
      {
        tags: ['Kostenlos', 'Open Source', 'Nur Android'],
        note: 'Ein Liebling von Android-Nutzern. Verschlüsselte Backups kannst du selbst speichern. Nicht für das iPhone verfügbar.',
      },
      {
        tags: ['Kostenlos', 'Open Source', 'iPhone & Android'],
        note: 'Einfach zu bedienen, mit optionalem verschlüsseltem Backup. Funktioniert auf beiden Handy-Typen.',
      },
    ],
  },
  'money-alerts': {
    title: 'Schalte Benachrichtigungen für jedes Geldkonto ein',
    time: '~15 Minuten',
    need: 'Deine Apps von Bank, Broker und Altersvorsorge, auf dem Handy angemeldet.',
    why: 'Die meisten Kontoübernahmen fallen erst Wochen später auf dem Kontoauszug auf. Sofortige Push-Benachrichtigungen bei Anmeldungen, Überweisungen und Auszahlungen machen dich zu deiner eigenen Betrugsabteilung: Du siehst den Angriff, solange er sich noch rückgängig machen lässt.',
    steps: [
      'Öffne in jeder Bank-, Broker- und Altersvorsorge-App die Benachrichtigungen bzw. Warnungen.',
      'Aktiviere Benachrichtigungen für Anmeldungen, Überweisungen, Auszahlungen und neue Empfänger.',
      'Wähle Push + E-Mail, damit du nicht ohne Warnung dastehst, wenn ein Kanal ausfällt.',
    ],
    subtasks: [
      'Öffne deine Banking-App und such in den Einstellungen nach Warnungen oder Benachrichtigungen.',
      'Schalte Benachrichtigungen für Anmeldungen, Überweisungen, Auszahlungen und neue Empfänger ein.',
      'Aktiviere Push und E-Mail, falls beides angeboten wird.',
      'Wiederhole das in deiner Broker-App.',
      'Wiederhole das in deinem Altersvorsorge-/Rentenportal, falls es Benachrichtigungen anbietet.',
      'Schick dir selbst eine Testüberweisung oder nutze die Schaltfläche „Testbenachrichtigung senden“, falls es eine gibt.',
    ],
    learn: [
      {
        q: 'Warum Benachrichtigungen einschalten?',
        a: 'Die meisten Übernahmen werden erst Wochen später auf einem Kontoauszug entdeckt. Eine sofortige Benachrichtigung lässt dich das Konto sperren, solange sich der Schaden noch rückgängig machen lässt.',
      },
    ],
  },
  'credit-freeze': {
    title: "Prüfe, was Auskunfteien über dich gespeichert haben",
    time: "~20 Minuten",
    need: "Ein Ausweisdokument und ein paar Minuten für ein Online-Formular.",
    why: "Mit gestohlenen Daten können Betrüger in deinem Namen Verträge abschließen oder auf Rechnung bestellen. Das landet bei Auskunfteien wie der Schufa, lange bevor du davon erfährst. Die kostenlose Datenkopie zeigt dir, ob dort etwas steht, das nicht von dir stammt.",
    steps: [
      "Fordere deine kostenlose Datenkopie bei der Schufa an (in Österreich beim KSV1870, in der Schweiz bei ZEK und CRIF).",
      "Prüfe jeden Eintrag: Kennst du alle Konten, Kredite und Verträge?",
      "Melde alles Unbekannte sofort der Auskunftei und dem betroffenen Unternehmen.",
    ],
    subtasks: [
      "Öffne die Website der Schufa (oder der Auskunftei deines Landes) und such nach „Datenkopie“. Das ist die kostenlose Auskunft, nicht das kostenpflichtige Abo.",
      "Fülle das Formular aus und schick es ab. Die Antwort kommt per Post oder online.",
      "Geh die Auskunft Zeile für Zeile durch und markiere alles, was du nicht kennst.",
      "Bei einem unbekannten Eintrag: Widersprich bei der Auskunftei und erstatte Anzeige bei der Polizei.",
      "Trag dir eine jährliche Erinnerung in den Kalender ein, um die Auskunft erneut anzufordern.",
    ],
    learn: [
      { q: "Was ist eine Auskunftei?", a: "Eine Firma, die speichert, welche Konten, Kredite und Verträge auf deinen Namen laufen. Banken und Händler fragen dort nach, bevor sie dir etwas auf Kredit geben." },
      { q: "Kostet das etwas?", a: "Nein. Einmal im Jahr steht dir eine kostenlose Datenkopie zu. Die kostenpflichtigen Angebote auf derselben Seite brauchst du dafür nicht." },
    ],
  },
  'scam-rules': {
    title: 'Lege persönliche Regeln für Geldtransfers fest',
    time: '~15 Minuten',
    why: 'Anlagebetrug bricht nicht ein – er überredet dich, das Geld selbst zu schicken, oft über Tage freundlicher Chats. Ein paar im Voraus festgelegte Regeln (dich nie hetzen lassen, immer über einen zweiten Kanal prüfen) blockieren die ganze Kategorie, denn jede Variante des Betrugs setzt voraus, dass du sie übergehst.',
    steps: [
      'Führe eine 24-Stunden-Regel für jede unerwartete Geldanlage oder dringende Überweisung ein.',
      'Prüfe jeden neuen Empfänger über einen zweiten Kanal, dem du vertraust.',
      'Entscheide im Voraus, dass du nie Fernzugriffs-Software für „Support“ installierst.',
    ],
    subtasks: [
      'Schreib deine Regel auf: keine Geldanlage und keine Überweisung am selben Tag entscheiden, an dem sie vorgeschlagen wurde.',
      'Schreib deine Prüfregel auf: Jeder neue Empfänger wird über einen separaten, vertrauenswürdigen Kanal bestätigt (offizielle App, bekannte Nummer, persönlich).',
      'Erzähl einer anderen Person von deinen Regeln, damit sie dich daran erinnern kann.',
      'Lösche oder melde zur Übung eine verdächtige Anlage-Nachricht, die du bekommen hast.',
      'Setze Lesezeichen für die offiziellen Seiten deiner Bank und deines Brokers und erreiche sie ab jetzt nur noch über Lesezeichen.',
    ],
  },
  'device-backup': {
    title: 'Sichere dein Handy und deinen Computer per Backup',
    time: '~45 Minuten',
    need: 'Dein Handy und dein Computer. Eine externe Festplatte hilft, wenn du den Computer zu Hause sicherst.',
    toolsTitle: 'Eingebaute Backup-Optionen',
    why: 'Handys gehen verloren, werden gestohlen und sterben; Ransomware sperrt jeden Tag Familien-Computer. Ein automatisches Backup macht aus einer Katastrophe einen Nachmittag Wiederherstellen. Das ist das Nicht-Krypto-Gegenstück zum Backup der Wiederherstellungsphrase: langweilig, günstig und das, was die Leute am meisten bereuen, ausgelassen zu haben.',
    steps: [
      'Schalte das automatische Cloud-Backup für dein Handy ein (iCloud oder Google One).',
      'Schalte das automatische Backup für deinen Computer ein (Time Machine, Dateiversionsverlauf oder ein Cloud-Laufwerk).',
      'Prüfe, dass Fotos, Dokumente und Exporte deines Passwortmanagers enthalten sind.',
    ],
    subtasks: [
      'Auf deinem Handy: Öffne die Backup-Einstellungen und prüfe, dass das automatische Backup AN ist.',
      'Schau nach dem Datum des letzten erfolgreichen Backups – ist es alt oder fehlt es, starte jetzt eines.',
      'Auf deinem Computer: Schalte das eingebaute Backup ein (Time Machine auf dem Mac, Dateiversionsverlauf oder OneDrive unter Windows).',
      'Prüfe, dass dein wichtigster Ordner (Fotos, Dokumente) im Backup liegt und nicht außerhalb.',
      'Schreib auf, wo das Backup liegt und wie du es wiederherstellen würdest.',
    ],
    learn: [
      {
        q: 'Ist Cloud-Synchronisierung nicht dasselbe wie ein Backup?',
        a: 'Nein. Synchronisierung spiegelt jede Änderung, auch Löschungen und Schäden durch Ransomware. Ein Backup bewahrt ältere Kopien auf, auf die du zurückgehen kannst.',
      },
      {
        q: 'Wie viel Speicherplatz brauche ich?',
        a: 'Schau nach, wie viel dein Handy und dein Computer belegen (Einstellungen → Speicher). Kostenlose Cloud-Tarife sind klein, viele brauchen daher einen günstigen Bezahltarif oder eine externe Festplatte.',
      },
    ],
    builtIn: [
      {
        name: 'iCloud-Backup (iPhone)',
        note: 'Einstellungen → [dein Name] → iCloud → iCloud-Backup. Der kostenlose Speicher ist klein, du brauchst eventuell einen günstigen Bezahltarif.',
        tags: ['Eingebaut'],
      },
      {
        name: 'Google-Backup (Android)',
        note: 'Such in den Einstellungen unter „Google“ nach „Sicherung“ bzw. „Backup“. Sichert Apps, Einstellungen und Nachrichten. Prüfe für Fotos zusätzlich, dass das Backup von Google Fotos an ist.',
        tags: ['Eingebaut'],
      },
      {
        name: 'Time Machine (Mac)',
        note: 'Schließe eine externe Festplatte an und folge der Aufforderung unter Systemeinstellungen → Allgemein → Time Machine.',
        tags: ['Eingebaut'],
      },
      {
        name: 'Dateiversionsverlauf / OneDrive (Windows)',
        note: 'Such in den Einstellungen nach „Dateiversionsverlauf“ oder der Sicherung über OneDrive und schalte sie ein.',
        tags: ['Eingebaut'],
      },
    ],
  },
  'money-inheritance': {
    title: 'Schreib auf, wie dein Geld gefunden wird',
    time: 'etwa eine Stunde',
    need: 'Ein leeres Dokument oder ein Blatt Papier und eine Vertrauensperson, an die du dabei denkst.',
    warning:
      'Schreib nie Passwörter, PINs oder vollständige Kontonummern in diesen Brief. Er sagt nur, was existiert und wen man anrufen soll.',
    why: 'Ohne Landkarte erben deine Erben eine Schnitzeljagd: unbekannte Konten, unbekannte Zugänge, unbekannte Berater. Ein Brief in einfacher Sprache, der auflistet, was es gibt und wen man anrufen soll – ohne Passwörter –, macht aus Konten ein Erbe.',
    steps: [
      'Liste jedes Bank-, Broker- und Altersvorsorgekonto nur mit dem Namen des Instituts auf.',
      'Nenne deine Vertrauensperson und wo der Brief liegt (Anwalt, Tresor, versiegelter Umschlag).',
      'Schreib nie Passwörter, PINs oder vollständige Kontonummern in den Brief.',
    ],
    subtasks: [
      'Öffne ein leeres Dokument und liste jedes Geldinstitut mit Namen auf (keine Zugangsdaten, keine Nummern).',
      'Notiere grob, wo Kontoauszüge oder die Wiederherstellung der Anmeldung zu finden wären.',
      'Nenne die Person, die handeln soll, und eine Ersatzperson.',
      'Entscheide dich für den Mechanismus: versiegelter Brief bei einem Anwalt, Tresor zu Hause oder eine vertraute Person als Testamentsvollstrecker.',
      'Bewahre den Brief dort auf, wo er gefunden wird, und sag dieser Person, dass es ihn gibt.',
      'Setze dir eine jährliche Erinnerung im Kalender, ihn zu aktualisieren.',
      'Öffne deinen Passwortmanager und richte für die gewählte Person einen Notfallzugang oder einen Erben-Kontakt ein.',
      'Auf deinem Handy: Füge einen Digital-Legacy-Kontakt (iPhone) oder den Inactive Account Manager (Google) hinzu, falls verfügbar.',
    ],
    learn: [
      {
        q: 'Ist es sicher, das aufzuschreiben?',
        a: 'Ja, denn der Brief enthält keine Geheimnisse: nur die Namen von Instituten, wo Auszüge liegen und wer handeln soll. Wer ihn findet, kommt damit an nichts heran.',
      },
      {
        q: 'Wo sollte der Brief liegen?',
        a: 'Dort, wo deine Vertrauensperson ihn erreichen kann, wenn dir etwas zustößt: bei einem Anwalt, in einem Tresor zu Hause oder versiegelt bei einer vertrauten Person als Testamentsvollstrecker. Sag ihr, dass es ihn gibt.',
      },
    ],
  },
}
