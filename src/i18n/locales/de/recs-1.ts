import type { RecText } from '../../content'

export const recs1: Record<string, RecText> = {
  'password-manager': {
    title: 'Fang an, einen Passwortmanager zu nutzen',
    time: 'ein bis zwei Stunden',
    need: 'Stift und Papier, dein Handy und dein Computer und ein bis zwei Stunden Zeit. Versuch nicht, alles auf einmal umzuziehen.',
    warning:
      'Schreib dein Master-Passwort auf Papier, bevor du es irgendwo eintippst. Die meisten Passwortmanager können es nicht für dich zurücksetzen. Das ist Absicht.',
    toolsTitle: 'Wähle einen Passwortmanager',
    why: 'Wiederverwendete Passwörter sind der Grund, warum aus einer geleakten Datenbank zehn geknackte Konten werden. Ein Passwortmanager erstellt und merkt sich für jede Website ein eigenes Passwort, und seine Autofill-Funktion füllt auf Phishing-Seiten mit täuschend ähnlicher Adresse nichts aus. Er ist also auch ein Schutz gegen Phishing. Fairerweise gesagt: Der Umstieg ist echte Arbeit. Rechne mit ein bis zwei Stunden, um ihn zu installieren, deine wichtigsten Passwörter zu ändern und dich ans Autofill zu gewöhnen.',
    steps: [
      'Wähle einen aus: Bitwarden, Proton Pass, 1Password oder Heylogin.',
      'Installiere die Browser-Erweiterung und die Handy-App und lege deinen Tresor an.',
      'Ändere zuerst dein E-Mail-Passwort, dann die Passwörter für Banken und Kryptobörsen.',
      'Lass den Passwortmanager ab jetzt lange, zufällige Passwörter erzeugen.',
      'Füge in der nächsten Woche Konten hinzu, sobald du sie ohnehin benutzt, statt alles auf einmal zu machen.',
    ],
    subtasks: [
      'Öffne die Website des Passwortmanagers, den du gewählt hast (Tools oben).',
      'Erstelle ein Konto. Schreib das Master-Passwort auf Papier, bevor du es irgendwo eintippst.',
      'Installiere die Browser-Erweiterung und melde dich einmal an.',
      'Installiere die Handy-App und melde dich an.',
      'Erzeuge mit dem eingebauten Generator ein neues Passwort für dein E-Mail-Konto und ändere es dann auf der Website deines E-Mail-Anbieters.',
      'Mach dasselbe für deine Bank.',
      'Mach dasselbe für alle Konten bei Kryptobörsen und alle Depotkonten.',
      'In der nächsten Woche: Wenn du dich irgendwo sonst anmeldest, speichere die Zugangsdaten im Passwortmanager statt im Browser.',
    ],
    learn: [
      {
        q: 'Was ist ein Passwortmanager?',
        a: 'Ein verschlüsselter Tresor, der für jede Website ein anderes, langes Passwort erzeugt und sich merkt. Du merkst dir nur ein starkes „Master“-Passwort; die App erledigt den Rest und füllt die Anmeldungen für dich aus.',
      },
      {
        q: 'Ist es nicht riskant, alles an einem Ort zu haben?',
        a: 'Der Tresor ist verschlüsselt, eine gestohlene Kopie ist ohne dein Master-Passwort also unlesbar. Ein einziges Passwort auf vielen Websites zu verwenden, ist das weitaus größere Risiko.',
      },
      {
        q: 'Was, wenn ich das Master-Passwort vergesse?',
        a: 'Die meisten Passwortmanager können es nicht wiederherstellen. Genau das hält den Tresor sicher. Deshalb schreibst du es auf Papier und bewahrst es zu Hause an einem sicheren Ort auf.',
      },
    ],
    lookFor: [
      'Open Source oder unabhängige Sicherheitsprüfungen mit veröffentlichten Ergebnissen.',
      '„Zero-Knowledge“: Das Unternehmen selbst kann nicht lesen, was in deinem Tresor liegt.',
      'Funktioniert auf Handy und Computer, mit Autofill im Browser.',
      'Installiert von der offiziellen Website oder aus dem App-Store deines Handys, nie über eine Anzeige oder ein Suchergebnis.',
    ],
    tools: [
      {
        tags: ['Kostenloser Tarif', 'Open Source', 'Alle Geräte'],
        note: 'Open Source, und der kostenlose Tarif reicht für die meisten. Eine gute erste Wahl.',
      },
      {
        tags: ['Kostenloser Tarif', 'Open Source', 'Alle Geräte'],
        note: 'Vom Datenschutz-Unternehmen hinter Proton Mail. Enthält E-Mail-Aliase und ist damit zugleich ein Datenschutz-Tool.',
      },
      {
        tags: ['Kostenpflichtig', 'Ausgereift', 'Alle Geräte'],
        note: 'Oft der einfachste Einstieg. Kostenpflichtig und nicht Open Source.',
      },
      {
        tags: ['Anderer Ansatz', 'Nicht Open Source'],
        note: 'Geht anders vor: Du bestätigst Anmeldungen auf dem Handy, statt ein Master-Passwort zu tippen. Richte vorher ein Backup-Gerät oder einen Wiederherstellungsschlüssel ein.',
      },
    ],
  },
  'mfa-email': {
    title: 'Sichere dein E-Mail-Postfach mit einem zweiten Schloss',
    time: '~10 Minuten',
    need: 'Dein Handy, die E-Mail-Anmeldung, die du täglich nutzt, sowie Stift und Papier für Backup-Codes.',
    warning:
      'Schreib die Backup-Codes auf Papier, bevor du fertig bist. Wenn du dein Handy verlierst und keine Codes hast, kannst du aus deinem eigenen E-Mail-Konto ausgesperrt sein.',
    toolsTitle: 'Wähle eine Authenticator-App',
    why: 'Dein Postfach ist der Generalschlüssel zu deinem Leben: Wer es kontrolliert, kann Bank, Kryptobörse und Passwortmanager zurücksetzen. Eine Authenticator-App fügt einen Code hinzu, der auf deinem Handy lebt und nicht in Nachrichten steckt, die ein Angreifer abfangen kann.',
    steps: [
      'Öffne die Sicherheitseinstellungen deines E-Mail-Anbieters.',
      'Aktiviere die Bestätigung in zwei Schritten mit einer Authenticator-App (Proton Authenticator, Aegis oder 2FAS; nicht per SMS).',
      'Bewahre die Backup-Codes sicher auf. Auf Papier, nicht als Screenshot.',
    ],
    subtasks: [
      'Öffne deinen E-Mail-Anbieter und melde dich an (Gmail, Outlook, Proton, was auch immer du nutzt).',
      'Geh zu den Sicherheitseinstellungen und such nach „Bestätigung in zwei Schritten“ oder „Zwei-Faktor-Authentifizierung“.',
      'Wähle „Authenticator-App“ als Methode, nicht SMS.',
      'Installiere eine der oben genannten Authenticator-Apps auf deinem Handy.',
      'Scanne den QR-Code, den dein Anbieter anzeigt, mit der Authenticator-App.',
      'Gib den 6-stelligen Code aus der App zur Bestätigung auf der Seite des Anbieters ein.',
      'Lade die Backup-Codes herunter oder schreib sie auf und bewahre sie auf Papier auf, nicht als Screenshot.',
      'Teste es: Melde dich aus deinem E-Mail-Konto ab, wieder an und gib einen Code aus der App ein.',
    ],
    learn: [
      {
        q: 'Was ist eine Authenticator-App?',
        a: 'Eine kostenlose App auf deinem Handy, die alle 30 Sekunden einen neuen 6-stelligen Code anzeigt. Nach dem Passwort tippst du den aktuellen Code ein. Ein gestohlenes Passwort allein reicht dann nicht mehr, um hineinzukommen.',
      },
      {
        q: 'Warum nicht einfach SMS?',
        a: 'SMS-Codes können auf das Handy eines Angreifers umgeleitet („SIM-Swapping“) oder dir in Echtzeit abgeluchst werden. Codes aus einer App laufen nie über das Mobilfunknetz.',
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
      {},
    ],
  },
  passkeys: {
    title: 'Stelle wichtige Anmeldungen auf Passkeys um',
    time: '~30 Minuten',
    need: 'Dein Handy oder Computer mit Entsperrung per Fingerabdruck, Gesicht oder PIN sowie deine E-Mail- und Bank-Anmeldungen.',
    why: 'Passkeys sind kryptografisch an die echte Website gebunden, eine gefälschte Seite kann die Anmeldung also schlicht nicht abschließen. Sie sind der stärkste breit verfügbare Schutz gegen Phishing, stärker als jeder Code, den du eintippen kannst.',
    steps: [
      'Such in den Sicherheitseinstellungen deiner wichtigsten Konten nach „Passkey“ oder „Anmeldung mit Face ID / Fingerabdruck“.',
      'Registriere einen Passkey bei Konten, die das anbieten. Fang mit E-Mail- und Geldkonten an.',
      'Behalte das alte Passwort als Absicherung; der Passkey wird einfach deine erste Tür.',
    ],
    subtasks: [
      'Öffne die Sicherheitseinstellungen deines wichtigsten E-Mail-Kontos.',
      'Such nach „Passkey“, „Passkeys“ oder „Mit Fingerabdruck/Gesicht anmelden“.',
      'Wenn es das gibt, registriere einen Passkey und folge den Anweisungen (dein Handy oder Computer fragt nach Fingerabdruck, Gesicht oder PIN).',
      'Wiederhole das für dein Bankkonto.',
      'Wiederhole das für jede Kryptobörse und jedes Depot.',
      'Teste einen: Melde dich ab und dann mit dem Passkey wieder an.',
      'Lass das alte Passwort vorerst als Absicherung aktiviert.',
    ],
    learn: [
      {
        q: 'Was ist ein Passkey?',
        a: 'Eine Anmeldung, die auf deinem Gerät gespeichert ist und mit Fingerabdruck, Gesicht oder PIN entsperrt wird. Sie funktioniert nur auf der echten Website, eine gefälschte Seite kann sie also nicht stehlen. Nutze einen, wo immer eine Website ihn anbietet.',
      },
      {
        q: 'Was, wenn ich das Gerät verliere?',
        a: 'Deshalb behältst du vorerst das alte Passwort als Absicherung. Viele Passwortmanager und Handy-Konten können Passkeys außerdem auf einem neuen Gerät verfügbar halten.',
      },
    ],
    tools: [{}],
  },
  'kill-sms-2fa': {
    title: "Verlass dich nicht mehr auf Codes per SMS",
    time: '~15 Minuten',
    need: 'Dein Handy mit installierter Authenticator-App sowie Papier und Stift.',
    warning:
      'Füge zuerst die neue Methode hinzu und schalte dann SMS ab. Schalte SMS nie ab, bevor der Ersatz funktioniert, sonst kannst du dich aussperren.',
    toolsTitle: 'Wähle eine Authenticator-App',
    why: 'SMS-Codes scheitern auf zwei Arten: durch SIM-Swapping (ein Angreifer übernimmt deine Nummer) und durch Phishing in Echtzeit. Jede Authenticator-App und jeder Passkey schlägt jede SMS-Lösung. Das ist die wirksamste einzelne Maßnahme gegen SIM-Swapping.',
    steps: [
      'Liste auf, wo SMS dein zweiter Faktor oder deine Wiederherstellungsmethode ist: Bank, Kryptobörse, E-Mail.',
      'Ersetze sie durch eine Authenticator-App (Proton Authenticator, Aegis, 2FAS) oder einen Passkey, wo immer angeboten.',
      'Wo es nichts Besseres gibt, entferne wenn möglich die Handynummer als Wiederherstellungsoption.',
    ],
    subtasks: [
      'Nimm ein Blatt Papier und schreib jedes Konto auf, bei dem du Codes per SMS bekommst.',
      'Öffne das erste Konto auf der Liste und geh zu seinen Sicherheitseinstellungen.',
      'Füge eine Authenticator-App oder einen Passkey als zweiten Faktor hinzu.',
      'Schalte die SMS-Option für dieses Konto AUS.',
      'Wenn die Website deine Handynummer als Wiederherstellungsmethode führt, entferne sie.',
      'Streiche das Konto von deiner Liste und wiederhole alles mit dem nächsten.',
    ],
    learn: [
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
        a: 'Eine Anmeldung, die auf deinem Gerät gespeichert ist und mit Fingerabdruck, Gesicht oder PIN entsperrt wird. Sie funktioniert nur auf der echten Website, eine gefälschte Seite kann sie also nicht stehlen. Nutze einen, wo immer eine Website ihn anbietet.',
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
  'carrier-pin': {
    title: "Schütze deine Handynummer mit einer PIN bei deinem Mobilfunkanbieter",
    time: '~10 Minuten',
    need: 'Die App oder Servicenummer deines Mobilfunkanbieters und deine Anmeldedaten oder dein Ausweis.',
    why: 'Ein Kundenkennwort beim Mobilfunkanbieter (bzw. eine Portierungssperre) macht es einem Betrüger viel schwerer, deine Nummer auf seine SIM-Karte zu übertragen, und genau das ist der Mechanismus hinter SIM-Swapping-Angriffen. Das ist ein fünfminütiger Anruf oder eine Einstellung in der App.',
    steps: [
      'Such nach „[dein Anbieter] Kundenkennwort“ oder „Portierungssperre“.',
      'Lege über die App oder die Service-Hotline ein starkes Kundenkennwort fest.',
      'Bitte darum, im Konto einen Vermerk gegen Social-Engineering-Versuche zu hinterlegen.',
    ],
    subtasks: [
      'Finde heraus, welchen Mobilfunkanbieter du nutzt (schau auf deine Rechnung oder in die Handy-Einstellungen).',
      'Such im Web nach „[Anbietername] Kundenkennwort“ oder „[Anbietername] Portierungssperre“.',
      'Lege das Kundenkennwort in der App des Anbieters fest oder ruf die Service-Hotline an und bitte darum.',
      'Wähle etwas Zufälliges, kein Geburtsdatum, und speichere es in deinem Passwortmanager.',
      'Wenn du schon jemanden in der Leitung (oder im Chat) hast: Bitte darum, einen Vermerk hinzuzufügen, dass Änderungen am Konto einen Ausweis erfordern.',
    ],
    learn: [
      {
        q: 'Was ist SIM-Swapping?',
        a: 'Ein Betrüger überzeugt deinen Mobilfunkanbieter, deine Nummer auf eine SIM-Karte zu übertragen, die er in der Hand hat. Dann erhält er deine Anrufe und SMS, auch Anmeldecodes. Ein Kundenkennwort sorgt dafür, dass der Anbieter zuerst nach einem Geheimnis fragt, das nur du kennst.',
      },
      {
        q: 'Wer ist mein „Mobilfunkanbieter“?',
        a: 'Das Unternehmen, das dir deinen Handyvertrag in Rechnung stellt (zum Beispiel Telekom, Vodafone, O2). Schau auf deine letzte Rechnung oder in die Einstellungen deines Handys, wenn du unsicher bist.',
      },
      { q: 'Und die PIN auf der SIM-Karte selbst?', a: 'Das ist eine andere Sperre, und sie lohnt sich auch. Eine SIM-PIN verhindert, dass ein Dieb deine SIM-Karte in ein anderes Handy steckt und dort deine Anrufe und Codes erhält. Du schaltest sie in den Einstellungen deines Handys ein, unter „SIM-Sperre“ oder „SIM-PIN“. Schreib dir die PIN vorher auf: Nach drei falschen Versuchen ist die Karte gesperrt, und nur dein Mobilfunkanbieter kann sie entsperren.' },
    ],
  },
  'breach-check': {
    title: 'Prüfe, welche deiner Passwörter schon geleakt sind',
    time: '~10 Minuten',
    need: 'Deine E-Mail-Adressen und ein paar Minuten, um die Ergebnisse zu lesen.',
    why: 'Milliarden Zugangsdaten aus früheren Datenlecks kursieren frei. Zu wissen, welche deiner E-Mail-Adressen und Passwörter offenliegen, sagt dir genau, welche Konten du zuerst in Ordnung bringen musst.',
    steps: [
      'Besuche haveibeenpwned.com und prüfe deine wichtigsten E-Mail-Adressen.',
      'Ändere bei jedem betroffenen Konto das Passwort (einzigartig, generiert) und aktiviere die Zwei-Faktor-Authentifizierung per App.',
    ],
    subtasks: [
      'Öffne haveibeenpwned.com.',
      'Tippe deine wichtigste private E-Mail-Adresse ins Suchfeld und starte die Prüfung.',
      'Lies die Liste: Jede Zeile ist ein Datenleck, in dem deine Daten aufgetaucht sind.',
      'Wiederhole die Prüfung für jede andere E-Mail-Adresse, die du aktiv nutzt.',
      'Für jede noch aktive Website in den Ergebnissen: Melde dich an und ändere das Passwort in ein neues, einzigartiges.',
      'Wenn du schon dabei bist: Stelle die Zwei-Faktor-Authentifizierung dieser Website auf eine Authenticator-App um, falls sie das anbietet.',
    ],
    learn: [
      {
        q: 'Was bedeutet „geleakt“?',
        a: 'Eine Website, die du genutzt hast, wurde gehackt, und eine Liste mit den Daten ihrer Nutzer ist öffentlich geworden. Das heißt nicht, dass bei deinem Konto eingebrochen wurde, nur dass Kriminelle das alte Passwort womöglich kennen.',
      },
      {
        q: 'Ist es sicher, meine E-Mail-Adresse auf dieser Seite einzugeben?',
        a: 'Die Prüfung braucht nur deine E-Mail-Adresse, nie ein Passwort. Gib in keinem Leak-Checker ein echtes Passwort ein.',
      },
    ],
    tools: [{}],
  },
  'separate-inbox': {
    title: 'Gib deinen Geldkonten eine eigene E-Mail-Adresse',
    time: 'etwa eine Stunde',
    why: 'Deine Alltags-E-Mail steht auf Werbelisten, in Leak-Datenbanken, und Bekannte kennen sie. Eine separate, nie weitergegebene Adresse für Bank und Kryptobörsen nimmt sie von den Listen der Spam-Versender und trennt deine Identität von deinem Geld.',
    steps: [
      'Erstelle eine neue Adresse, die du nur für Finanzkonten verwendest. Ein privater Anbieter wie Proton Mail oder Tuta eignet sich gut.',
      'Zieh deine Bank, deine Börse und deinen Passwortmanager auf diese Adresse um.',
      'Verwende sie nie für Registrierungen bei anderen Diensten, Newsletter oder soziale Medien.',
    ],
    subtasks: [
      'Wähle einen Anbieter (Proton Mail oder Tuta aus den Tools oben).',
      'Erstelle das neue Konto. Wähle eine Adresse, die du noch nie irgendwo anders benutzt hast.',
      'Schreib die neue Adresse und ihr Passwort auf (in deinem Passwortmanager, falls du einen hast).',
      'Melde dich bei deiner Bank an und ändere die E-Mail-Adresse des Kontos auf die neue.',
      'Wiederhole das für alle Börsen- oder Depotkonten.',
      'Wenn dein Passwortmanager eine Wiederherstellungs-E-Mail hat, setze auch sie auf diese Adresse.',
      'Regel für später: Gib diese Adresse nie an Shops, Newsletter oder soziale Medien weiter.',
    ],
    toolsTitle: "Wähle einen E-Mail-Anbieter",
    tools: [
      { tags: ["Kostenloser Tarif", "Schweiz"], note: "Kostenlos zum Einstieg und leicht zu bedienen, von einer Schweizer Datenschutz-Firma. Eine gute erste Wahl." },
      { tags: ["Kostenloser Tarif", "Deutschland"], note: "Kostenlos zum Einstieg, aus Deutschland. Verschlüsselt Postfach, Kalender und Kontakte." },
      { tags: ["Kostenpflichtig", "Niederlande"], note: "Ein kostenpflichtiger Anbieter aus den Niederlanden. Du kannst Zusatzadressen für Registrierungen anlegen." },
      { tags: ["Kostenpflichtig", "Deutschland"], note: "Ein günstiger, kostenpflichtiger Anbieter aus Deutschland, den es seit vielen Jahren gibt." },
      { tags: ["Kostenpflichtig", "Deutschland"], note: "Etwa ein Euro im Monat, aus Deutschland. Keine Werbung und kein Tracking." },
    ],
  },
  'email-alias': {
    title: 'Nutze E-Mail-Aliase für neue Registrierungen',
    time: '~15 Minuten',
    why: 'Aliase (Addy.io, SimpleLogin, Apples „E-Mail-Adresse verbergen“ bzw. Hide My Email) leiten an dein echtes Postfach weiter, halten aber deine wahre Adresse aus Datenbanken fern. Wenn ein Alias mit Spam überflutet wird oder in einem Datenleck auftaucht, weißt du genau, wer ihn weitergegeben hat, und kannst ihn abschalten.',
    steps: [
      'Aktiviere „E-Mail-Adresse verbergen“ (Hide My Email, Apple) oder installiere Addy.io oder SimpleLogin.',
      'Nutze für jede neue Registrierung einen frischen Alias.',
      'Behalte deine langweilige, gut geschützte Hauptadresse für Bank und Familie.',
    ],
    subtasks: [
      'Wähle einen Dienst aus den Tools oben (oder nutze auf dem iPhone Einstellungen → [dein Name] → iCloud → E-Mail-Adresse verbergen, auf Englisch Hide My Email).',
      'Erstelle das Konto und erlaube die Weiterleitung an dein normales Postfach.',
      'Installiere die Browser-Erweiterung, falls der Dienst eine anbietet.',
      'Wenn eine Website das nächste Mal nach einer E-Mail-Adresse fragt: Erzeuge einen neuen Alias, statt deine echte Adresse einzutippen.',
      'Gib ihm eine Bezeichnung wie „shopname-datum“, damit du weißt, für wen er war.',
      'Wenn ein Alias anfängt, Spam zu bekommen, schalte nur diesen einen ab. Alles andere funktioniert weiter.',
    ],
    toolsTitle: "Wähle einen Alias-Dienst",
    tools: [
      { tags: ["Kostenloser Tarif", "Open Source"], note: "Open Source, von der Firma hinter Proton Mail. Kostenlos zum Einstieg. Eine gute erste Wahl." },
      { tags: ["Kostenloser Tarif", "Open Source"], note: "Open Source, mit einem großzügigen kostenlosen Tarif." },
      { tags: ["Kostenlos"], note: "Kostenlos und am einfachsten einzurichten. Entfernt außerdem Tracker aus den E-Mails, die du bekommst." },
      { tags: ["Kostenloser Tarif"], note: "Von Mozilla, den Machern von Firefox. Der kostenlose Tarif reicht für eine Handvoll Aliase." },
    ],
    builtIn: [{ name: "E-Mail-Adresse verbergen (iPhone, Mac)", note: "In Apple-Geräten eingebaut, wenn du für iCloud+ zahlst. Einstellungen → [dein Name] → iCloud → E-Mail-Adresse verbergen.", tags: ["Integriert"] }],
  },
  'updates-on': {
    title: 'Schalte überall automatische Updates ein',
    time: '~10 Minuten',
    need: 'Dein Handy und dein Computer. Manche Updates dauern ein paar Minuten, halte also ein Ladekabel bereit.',
    why: 'Die meisten erfolgreichen Angriffe nutzen bekannte Lücken, die vor Monaten geschlossen wurden. Automatische Updates sind eine der wirksamsten Sicherheitsgewohnheiten überhaupt. Einmal einrichten, für immer geschützt.',
    steps: [
      'Handy: Einstellungen → Allgemein → Softwareupdate → Automatische Updates.',
      'Computer: Aktiviere automatische Updates für Betriebssystem und Browser.',
      'Mustere Geräte aus, die keine Updates mehr bekommen, besonders alles, womit du Bankgeschäfte erledigst oder handelst.',
    ],
    subtasks: [
      'Öffne auf deinem Handy die Einstellungen und such nach „Softwareupdate“.',
      'Schalte automatische Updates für das Betriebssystem ein.',
      'Auf demselben Bildschirm (oder in den Einstellungen des App-Stores): Schalte automatische App-Updates ein.',
      'Auf deinem Computer (Mac): Systemeinstellungen → Allgemein → Softwareupdate → automatische Updates aktivieren.',
      'Auf deinem Computer (Windows): Öffne Einstellungen → Windows Update und schalte dort die Option ein, neue Updates zu erhalten, sobald sie verfügbar sind.',
      'Ab jetzt: Starte neu, wenn dein Gerät dich dazu auffordert, statt auf „Später erinnern“ zu tippen.',
    ],
    learn: [
      {
        q: 'Warum sind Updates so wichtig?',
        a: 'Softwarehersteller schließen Sicherheitslücken mit Updates, und Kriminelle lesen diese Korrekturen, um zu erfahren, was sie angreifen können. Je länger du wartest, desto mehr bekannte Lücken lässt du offen.',
      },
      {
        q: 'Welche Geräte zählen?',
        a: 'Alles, womit du dich anmeldest oder Bankgeschäfte erledigst: Handy, Computer und Browser. Wenn ein Gerät gar keine Updates mehr bekommt, nutze es nicht mehr für Geldgeschäfte.',
      },
    ],
  },
  'official-apps': {
    title: 'Installiere Apps nur aus offiziellen Stores',
    time: '~20 Minuten',
    why: 'Gefälschte Banking- und Wallet-Apps und „Produktivitäts“-Schadsoftware kommen meist über direkte Downloads, Werbung und Drittanbieter-Stores. Offizielle Stores sind nicht perfekt, filtern aber den Großteil der Massen-Schadsoftware heraus.',
    steps: [
      'Deinstalliere alles, was du aus anderen Quellen installiert hast oder woran du dich nicht erinnerst.',
      'Lade Banking-, Anlage- und Wallet-Apps nur über den Link auf der eigenen Website des Anbieters herunter.',
      'Überprüfe deine Browser-Erweiterungen. Entferne alles, was du nicht aktiv nutzt.',
    ],
    subtasks: [
      'Öffne die App-Liste deines Handys und geh sie langsam durch.',
      'Lösche alles, woran du dich nicht erinnerst, sowie alles, was du von außerhalb des offiziellen Stores installiert hast (Sideloading).',
      'In deinem Browser: Öffne das Erweiterungsmenü und entferne jede Erweiterung, die du nicht aktiv nutzt.',
      'Falls du eine Banking-, Anlage- oder Wallet-App entfernt hast, die du wirklich brauchst: Installiere sie über einen Link von der offiziellen Website des Anbieters neu.',
      'Setze Lesezeichen für diese offiziellen Seiten. Ab jetzt erreichst du sie über Lesezeichen, nie über Suchergebnisse oder Anzeigen.',
    ],
  },
  'screen-lock': {
    title: "Prüfe, ob sich deine Geräte sperren und aus der Ferne löschen lassen",
    time: '~10 Minuten',
    why: 'Ein gestohlenes, entsperrtes Handy ist ein Werkzeugkasten zur Kontoübernahme: E-Mail, Authenticator-Apps, gespeicherte Sitzungen. Moderne Handys machen den Schutz fast kostenlos. Er muss nur eingeschaltet sein.',
    steps: [
      'PIN mit mindestens 6 Stellen oder biometrische Sperre auf Handys und Notebooks.',
      'Aktiviere „Wo ist?“ (Find My, Apple) bzw. „Mein Gerät finden“ (Find My Device, Google) sowie die Fernlöschung.',
      'Stelle die Geräte so ein, dass sie sich im Leerlauf schnell sperren.',
    ],
    subtasks: [
      'Auf deinem Handy: Einstellungen → such nach „Bildschirmsperre“ oder „Code“.',
      'Lege eine PIN mit 6 oder mehr Stellen fest oder aktiviere die Entsperrung per Fingerabdruck/Gesicht mit PIN als Ersatz.',
      'Stelle ein, dass sich der Bildschirm spätestens nach 1 Minute automatisch sperrt.',
      'Aktiviere „Wo ist?“ (Find My; iPhone: Einstellungen → [dein Name] → Wo ist?) bzw. „Mein Gerät finden“ (Find My Device; Android).',
      'Prüfe, ob die Fernlöschung für dieses Gerät verfügbar ist (das ist sie, sobald „Wo ist?“ an ist).',
      'Notebook: Stelle ein, dass nach dem Ruhezustand oder Bildschirmschoner sofort ein Passwort verlangt wird.',
      'Notebook: Aktiviere FileVault (Mac) oder BitLocker (Windows) und bewahre den Wiederherstellungsschlüssel offline auf.',
    ],
  },
}
