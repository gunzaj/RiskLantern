import type { RecText } from '../../content'

export const recs3: Record<string, RecText> = {
  'get-hww': {
    title: 'Bring deine Krypto-Ersparnisse auf eine Hardware-Wallet',
    time: 'ein Abend, plus Lieferzeit',
    need: 'Einen Abend Zeit, Stift und Papier für deine Wiederherstellungswörter und einen sicheren Ort für dieses Papier.',
    warning:
      'Die goldene Regel vom ersten Tag an: Tippe deine Wiederherstellungswörter nie in ein Handy, einen Computer oder eine Website ein. Nicht für den Support, nicht für ein Update, nicht um deine Wallet zu „bestätigen“. Wer danach fragt, ist ein Dieb.',
    why: 'Auf einem Handy, einem Computer oder einer Börse ist dein Krypto nur so sicher wie dieses Gerät oder diese Firma. Eine Hardware-Wallet bewahrt die geheimen Schlüssel in einem eigenen Gerät auf, an das ein Virus nicht herankommt, selbst wenn dein Computer befallen ist. Für Krypto, das du selbst verwahrst, ist sie der größte einzelne Schritt zu mehr Sicherheit.',
    steps: [
      'Kauf sie auf der eigenen Website des Herstellers. Nie auf einem Marktplatz oder bei einem Zwischenhändler.',
      'Richte sie selbst als neues Gerät ein, mit ganz neuen Wiederherstellungswörtern. Stell darauf nie eine Wallet mit deinen alten Wörtern wieder her. Sind bei der Lieferung schon Wörter eingetragen, kennt sie noch jemand anderes: Schick das Gerät zurück.',
      'Schick zuerst einen kleinen Testbetrag, dann den Rest.',
      'Lass in Apps auf deinem Handy oder Computer nur Geld zum Ausgeben.',
    ],
    subtasks: [
      'Such dir ein Gerät aus der Liste oben aus und bestell es auf der eigenen Website des Herstellers. Nicht bei Amazon, nicht bei eBay, nicht bei einem Zwischenhändler.',
      'Wenn das Paket ankommt: Prüfe, ob die Verpackung ungeöffnet ist.',
      'Schließ das Gerät an und folge den Schritten auf dem Bildschirm. Wähle „Neue Wallet erstellen“, nicht „Wiederherstellen“.',
      'Liegt in der Schachtel ein Blatt, auf dem schon Wiederherstellungswörter stehen: Stopp. Jemand anderes kennt sie. Schick das Gerät zurück.',
      'Beim Einrichten zeigt dir das Gerät deine Wiederherstellungswörter. Schreib sie von Hand auf Papier. Nie fotografieren, nie abtippen.',
      'Installiere die App des Herstellers auf deinem Computer oder Handy.',
      'Schick einen kleinen Testbetrag (zum Beispiel 20 €) an die neue Wallet und prüfe, ob er ankommt.',
      'Bring den Rest deiner Ersparnisse hinüber. Behalte die alte Wallet und ihre Wiederherstellungswörter, bis alles sicher angekommen ist. Lösch erst dann jede digitale Kopie der alten Wörter.',
    ],
    learn: [
      {
        q: 'Was ist eine Hardware-Wallet?',
        a: 'Ein kleines, eigenes Gerät, etwa so groß wie ein USB-Stick, das die geheimen Schlüssel zu deinem Krypto aufbewahrt. Weil es kein Handy und kein Computer ist, kommt ein Virus nicht an sie heran. Auch Cold Wallet genannt.',
      },
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
      {
        q: 'Warum nur beim Hersteller kaufen?',
        a: 'Einem Gerät, das jemand auf dem Weg zu dir geöffnet oder verändert hat, kannst du nicht trauen. Kaufst du direkt bei der Firma, die es herstellt, vermeidest du das.',
      },
    ],
    toolsTitle: "Wähle eine Hardware-Wallet",
    tools: [
      { tags: ["Open Source", "Viele Coins"], note: "Open Source und für Einsteiger gemacht, mit klaren Schritten auf dem eigenen Bildschirm. Eine gute erste Wahl." },
      { tags: ["Open Source", "Viele Coins"], note: "Open Source, in der Schweiz hergestellt, sehr einfach einzurichten. Gibt es auch als reine Bitcoin-Version." },
      { tags: ["Open Source", "Nur Bitcoin"], note: "Open Source und eine der günstigsten guten Optionen. Nur für Bitcoin." },
      { tags: ["Open Source", "Nur Bitcoin"], note: "Open Source, nur für Bitcoin. Funktioniert ohne Kabel: Sie tauscht sich über QR-Codes mit deinem Handy aus." },
    ],
  },
  'verify-device-screen': {
    title: 'Prüfe die Adresse auf dem Display deiner Hardware-Wallet',
    time: '~10 Minuten',
    why: 'Manche Viren tauschen die Adresse, die du kopiert hast, heimlich gegen die eines Diebes aus, und dein Computer zeigt die falsche an, als wäre nichts gewesen. Das Display der Hardware-Wallet zeigt, wohin das Krypto wirklich geht. Wer dort prüft, verhindert diese Art von Diebstahl.',
    steps: [
      'Beim Empfangen: Lass dir die Adresse auf dem Gerät anzeigen und vergleiche sie mit der in der App.',
      'Beim Senden: Lies die ganze Adresse und den Betrag auf dem Display des Geräts, bevor du bestätigst.',
      'Sendest du an jemand Neues, schick zuerst einen kleinen Testbetrag.',
    ],
    subtasks: [
      'Öffne deine Wallet-App und wähle „Empfangen“.',
      'Such die Schaltfläche, die etwa „Auf dem Gerät anzeigen“ oder „Auf dem Gerät prüfen“ heißt.',
      'Vergleiche die Adresse auf dem Display der Hardware-Wallet mit der in der App, Zeichen für Zeichen (mindestens die ersten 6 und die letzten 6).',
      'Mach das jetzt einmal zur Übung, damit du weißt, wo die Schaltfläche ist.',
      'Ab jetzt beim Senden: Lies immer die GANZE Adresse und den Betrag auf dem Display des Geräts, bevor du auf Bestätigen drückst.',
      'Bei allen, an die du noch nie gesendet hast: Schick zuerst einen kleinen Testbetrag und warte, bis er angekommen ist, bevor du mehr sendest.',
    ],
    learn: [
      {
        q: 'Was ist eine Adresse?',
        a: 'Der lange Code aus Buchstaben und Zahlen, der festlegt, wohin Krypto geht, ähnlich wie eine Kontonummer. Ist er falsch, landet das Krypto bei jemand anderem und lässt sich nicht zurückholen.',
      },
      {
        q: 'Warum auf dem Gerät prüfen und nicht am Computer?',
        a: 'Ein Virus kann verändern, was dir dein Computer oder Handy anzeigt. Das kleine Display der Hardware-Wallet kann er nicht verändern. Deshalb ist es das Display, dem du trauen kannst.',
      },
    ],
  },
  'backup-fix': {
    title: 'Mach eine sichere Kopie deiner Wiederherstellungswörter',
    time: '~45 Minuten',
    warning:
      'Wer diese Wörter sieht, kann dein Krypto nehmen. Arbeite ungestört und räum danach sofort alles weg. Die Wörter gehören nur auf Papier oder Metall. Tippe sie nie in ein Gerät oder eine Website ein: Keine echte Firma fragt jemals danach.',
    why: 'Feuer, Wasser und schlichtes Verlieren vernichten mehr Krypto, als Hacker stehlen, und das ganz ohne Dieb. Und eine Kopie auf dem Handy, in einem Online-Speicher oder im Passwortmanager kann gestohlen werden, ohne dass du es merkst. Eine saubere Kopie auf Papier an einem sicheren Ort löst beides.',
    steps: [
      'Gibt es eine Kopie als Foto, als Notiz, in einem Online-Speicher oder im Passwortmanager: Mach zuerst eine Kopie auf Papier und lösch dann jede digitale.',
      'Schreib die Wörter von Hand, deutlich und in der richtigen Reihenfolge. Vergleiche sie mit dem, was deine Wallet anzeigt.',
      'Bewahre das Papier an einem sicheren Ort auf, getrennt von der Wallet selbst, zum Beispiel in einem Tresor oder bei einer Person, der du vertraust.',
      'Bewahre die Wörter nie auf etwas auf, das sich mit dem Internet verbindet.',
    ],
    subtasks: [
      'Such dir einen ungestörten Moment und einen ungestörten Ort. Keine Kameras, und kein Bildschirm, der zu einem Fenster zeigt.',
      'Nimm deine Wallet (die App oder die Hardware-Wallet) und ein leeres Blatt Papier.',
      'Such in den Einstellungen der Wallet nach „Backup“, „Wiederherstellungsphrase“ oder „Seed-Phrase“ und öffne den Punkt.',
      'Schreib die Wörter von Hand auf, nummeriert von 1 bis 12 oder 1 bis 24, in der richtigen Reihenfolge.',
      'Vergleiche dein Papier Wort für Wort mit dem Bildschirm. Dann prüfe es noch einmal.',
      'Leg das Papier an einen sicheren Ort, getrennt von der Wallet: in ein anderes Zimmer, in einen Tresor oder zu jemandem, dem du vertraust.',
      'Falls du je eine digitale Kopie hattest: Lösch die Fotos, Notizen und Online-Dateien und leere auch den Papierkorb.',
    ],
    learn: [
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
      {
        q: 'Warum kein Foto, keine Notiz und nicht mein Passwortmanager?',
        a: 'An alles, was auf einem Handy, einem Computer oder in einem Online-Konto liegt, kann ein Virus herankommen oder jemand, der in dieses Konto eindringt. Papier und Metall kann niemand hacken.',
      },
    ],
  },
  'wallet-migrate': {
    title: 'Bring dein Krypto in eine neue Wallet mit neuen Wiederherstellungswörtern',
    time: 'etwa eine Stunde',
    need: 'Stift und Papier, deine jetzige Wallet und ein zweites Gerät, das du als neue Wallet einrichtest.',
    warning:
      'Lass ganz neue Wiederherstellungswörter erzeugen. Gib die alten Wörter nie in die neue Wallet ein, um sie wiederherzustellen. Behalte die alten Wörter, bis dein ganzes Krypto sicher angekommen ist.',
    why: 'Wiederherstellungswörter, die in ein Handy oder einen Computer eingetippt wurden oder die es als Foto oder Datei gibt, kann ein Virus schon kopiert haben. Oder jemand, der in dieses Konto eingedrungen ist. Ob das passiert ist, kannst du nicht prüfen. Eine neue Wallet mit Wörtern, die nie einen Bildschirm berührt haben, schafft Klarheit.',
    steps: [
      'Richte eine neue Wallet ein, die ganz neue Wiederherstellungswörter erzeugt. Stell nie die alte Wallet mit den alten Wörtern wieder her.',
      'Schreib die neuen Wörter nur auf Papier. Kein Foto, keine Datei.',
      'Schick einen kleinen Testbetrag von der alten Wallet an die neue, dann den Rest.',
      'Behalte die alten Wiederherstellungswörter, bis dein ganzes Krypto sicher angekommen ist. Lösch dann jede digitale Kopie der alten Wörter.',
    ],
    subtasks: [
      'Besorg dir eine zweite Hardware-Wallet, die deine neue Wallet wird. Hast du nur ein Gerät: Leih oder kauf dir ein zweites. Oder park das Krypto auf einem Börsenkonto, das du schon hast, setz das Gerät zurück, richte es als neue Wallet ein und schick das Krypto zurück.',
      'Wähle „Neue Wallet erstellen“. Nie „Wiederherstellen“, und gib nie die alten Wörter ein.',
      'Schreib die neuen Wiederherstellungswörter von Hand auf Papier. Nicht fotografieren, nicht abtippen.',
      'Lass dir von der neuen Wallet auf ihrem eigenen Display eine Empfangsadresse anzeigen.',
      'Schick einen kleinen Testbetrag von der alten Wallet und warte, bis er angekommen ist.',
      'Bring den Rest hinüber und prüfe, ob alles angekommen ist.',
      'Behalte die alten Wiederherstellungswörter, bis dein ganzes Krypto sicher angekommen ist.',
      'Lösch danach jedes Foto, jede Datei, jede Notiz und jeden Eintrag im Passwortmanager mit den alten Wörtern und leere den Papierkorb.',
    ],
    learn: [
      {
        q: 'Warum kann ich nicht einfach ein Passwort ändern?',
        a: 'Eine Wallet hat kein Passwort, das sich ändern lässt. Die Wiederherstellungswörter sind der Schlüssel selbst. Sobald jemand anderes sie gesehen haben könnte, gibt es nur einen sicheren Weg: eine neue Wallet mit neuen Wörtern.',
      },
      {
        q: 'Warum nicht meine alten Wörter in der neuen Wallet wiederherstellen?',
        a: 'Beim Wiederherstellen entsteht dieselbe Wallet mit demselben Schlüssel noch einmal. Wer deine alten Wörter hat, hätte weiterhin vollen Zugriff.',
      },
    ],
  },
  'seed-compromised': {
    title: 'Bring dein Krypto jetzt in eine neue Wallet',
    time: '~30 Minuten',
    need: 'Dein Handy oder deinen Computer, Stift und Papier und die Wallet, in der dein Krypto liegt.',
    warning:
      'Warte nicht, bis eine Hardware-Wallet geliefert wird. Nimm noch heute eine neue Wallet-App und zieh später noch einmal um. Gib deine alten Wörter nie in die neue Wallet ein, um sie wiederherzustellen: Damit würdest du das Problem mitkopieren.',
    why: 'Wiederherstellungswörter, die in eine Website, ein Formular oder einen Chat eingetippt oder einer anderen Person gegeben wurden, sind nicht mehr geheim. Wer sie hat, kann jederzeit alles nehmen, und nichts holt es zurück. Die einzige Lösung ist eine neue Wallet mit neuen Wörtern.',
    steps: [
      'Erstelle noch heute eine ganz neue Wallet. Eine neue Wallet-App reicht fürs Erste.',
      'Lass sie ganz neue Wiederherstellungswörter erzeugen. Stell nie die alte Wallet mit den alten Wörtern wieder her.',
      'Schreib die neuen Wörter auf Papier. Kein Foto, keine Datei, keine Nachricht.',
      'Schick alles von der alten Wallet an die neue: zuerst einen kleinen Testbetrag, dann den Rest.',
      'Behalte die alten Wiederherstellungswörter, bis dein ganzes Krypto sicher angekommen ist. Nutze die alte Wallet danach nie wieder.',
    ],
    subtasks: [
      'Installiere eine bekannte Wallet-App aus dem offiziellen App-Store, oder nimm eine zweite Hardware-Wallet, falls du schon eine hast.',
      'Wähle „Neue Wallet erstellen“. Nie „Wiederherstellen“ oder „Importieren“, und tippe nie die alten Wörter ein.',
      'Schreib die neuen Wiederherstellungswörter von Hand auf Papier und prüfe sie einmal.',
      'Wähle in der neuen Wallet „Empfangen“ und kopiere die Adresse.',
      'Schick von der alten Wallet einen kleinen Testbetrag an diese Adresse und warte, bis er angekommen ist.',
      'Schick den Rest, Coin für Coin, und prüfe bei jedem, ob er angekommen ist.',
      'Behalte die alten Wiederherstellungswörter, bis alles sicher angekommen ist. Nutze die alte Wallet danach nie wieder.',
      'Lösch jedes Foto, jede Notiz und jede Nachricht mit den alten Wörtern.',
    ],
    learn: [
      {
        q: 'Warum kann ich nicht einfach ein Passwort ändern?',
        a: 'Eine Wallet hat kein Passwort, das sich ändern lässt. Die Wiederherstellungswörter sind der Schlüssel selbst. Sobald jemand anderes sie gesehen haben könnte, gibt es nur einen sicheren Weg: eine neue Wallet mit neuen Wörtern.',
      },
      {
        q: 'Warum nicht meine alten Wörter in der neuen Wallet wiederherstellen?',
        a: 'Beim Wiederherstellen entsteht dieselbe Wallet mit demselben Schlüssel noch einmal. Wer deine alten Wörter hat, hätte weiterhin vollen Zugriff.',
      },
    ],
  },
  'test-recovery': {
    title: 'Teste, ob deine Wiederherstellungswörter wirklich funktionieren',
    time: 'etwa eine Stunde',
    warning:
      'Tippe deine Wiederherstellungswörter nie in eine Handy-App, ein Computerprogramm oder eine Website ein, um sie zu „testen“. Nur in eine Hardware-Wallet.',
    why: 'Ein Backup, das du nie getestet hast, ist eine Hoffnung, kein Backup. Ein fehlendes Wort, eine unleserliche Handschrift oder die falsche Reihenfolge fallen erst auf, wenn du es benutzen willst. Testest du es einmal, solange alles in Ordnung ist, weißt du es sicher.',
    steps: [
      'Besorg dir eine zweite Hardware-Wallet oder setz ein Ersatzgerät zurück.',
      'Stell sie nur mit deinen aufgeschriebenen Wiederherstellungswörtern wieder her. Schreib nichts von deinem Hauptgerät ab.',
      'Prüfe, ob sie dieselbe Empfangsadresse zeigt wie deine Haupt-Wallet, und setz das zweite Gerät danach zurück.',
    ],
    subtasks: [
      'Besorg dir eine zweite Hardware-Wallet: Leih dir eine, kauf ein günstiges Modell oder nimm dir vor, dein Hauptgerät zurückzusetzen und danach wiederherzustellen.',
      'Starte die Einrichtung und wähle „Wallet wiederherstellen“ oder „Vorhandene Wallet wiederherstellen“.',
      'Gib deine Wörter nur von der PAPIER-Kopie ein, mit den Tasten oder dem Display des Geräts selbst.',
      'Wenn es fertig ist: Lass dir eine Empfangsadresse anzeigen.',
      'Vergleiche diese Adresse mit einer aus deiner Haupt-Wallet. Sie müssen genau gleich sein.',
      'Wenn alles übereingestimmt hat, setz das Testgerät wieder zurück.',
    ],
    learn: [
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
      {
        q: 'Was heißt „wiederherstellen“?',
        a: 'Du gibst deine Wiederherstellungswörter in eine leere Wallet ein, und sie wird zu einer Kopie deiner alten. Genau das würdest du tun, wenn dein Gerät weg ist. Deshalb lohnt es sich, es einmal zu üben, solange alles in Ordnung ist.',
      },
    ],
  },
  'metal-backup': {
    title: 'Bring deine Wiederherstellungswörter auf Metall',
    time: '~30 Minuten, plus Lieferzeit',
    why: 'Papier übersteht weder einen Hausbrand noch ein Hochwasser. In Stahl gestanzte oder gravierte Wörter schon. Bei einem Betrag, der dir wichtig ist, fällt damit eine der wahrscheinlichsten Arten weg, alles zu verlieren.',
    steps: [
      'Kauf eine Stahlplatte oder ein Set mit Schlagbuchstaben bei einem Händler, dem du vertraust.',
      'Übertrage die Wörter auf das Metall und prüfe jeden Buchstaben.',
      'Bewahre es dort auf, wo es einen Brand übersteht, den Papier nicht überstehen würde.',
    ],
    subtasks: [
      'Bestell ein Stahl-Backup (siehe Liste oben) oder ein Set mit Schlagbuchstaben aus dem Baumarkt.',
      'Wenn es ankommt: Räum einen Tisch frei, mach gutes Licht an und leg deine handgeschriebenen Wiederherstellungswörter vor dich.',
      'Stanze oder graviere die Wörter eins nach dem anderen. Lass dir Zeit: Fehler im Metall lassen sich kaum ausbessern.',
      'Prüfe jeden Buchstaben anhand deiner handgeschriebenen Kopie.',
      'Bewahre die Platte dort auf, wo ein Hausbrand sie nicht erreicht, und getrennt von der Wallet selbst.',
    ],
    learn: [
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
    ],
    tools: [{}, {}],
  },
  'split-hot-cold': {
    title: 'Bewahre Geld zum Ausgeben und Ersparnisse in getrennten Wallets auf',
    time: 'etwa eine Stunde',
    why: 'Behandle Krypto wie Bargeld: ein wenig in der Wallet-App auf deinem Handy für den Alltag, der Rest auf einer Hardware-Wallet. Dann kommt ein Virus, ein gestohlenes Handy oder ein Fehler immer nur an den kleinen Betrag heran.',
    steps: [
      'Lass in der Wallet-App auf deinem Handy weniger als etwa 1.000 € oder so viel, wie du auch in bar bei dir tragen würdest.',
      'Alles andere kommt auf die Hardware-Wallet.',
      'Füll die App nach, wenn sie fast leer ist, statt dort mehr liegen zu lassen.',
    ],
    subtasks: [
      'Leg deinen „Bargeld“-Betrag fest: eine Summe, die du verlieren könntest, ohne dass es wehtut (zum Beispiel unter 1.000 €).',
      'Richte eine einzige Wallet-App auf deinem Handy ein, nur für alltägliche Ausgaben, oder behalte die, die du schon hast.',
      'Lass dir von deiner Hardware-Wallet eine Empfangsadresse anzeigen.',
      'Schick alles, was über deinem Bargeld-Betrag liegt, an diese Adresse.',
      'Prüfe auf der Hardware-Wallet, ob es angekommen ist, bevor du die Aufgabe abhakst.',
      'Ab jetzt: Füll die App nach, wenn sie fast leer ist, statt dort Ersparnisse liegen zu lassen.',
    ],
    learn: [
      {
        q: 'Was ist eine Hot Wallet?',
        a: 'Eine Wallet-App auf deinem Handy oder Computer, zum Beispiel MetaMask oder Trust Wallet. Praktisch für kleine Beträge, aber sie liegt auf einem Gerät, das den ganzen Tag online ist. Ein Virus oder eine gefälschte App kann sie deshalb leerräumen.',
      },
      {
        q: 'Was ist eine Hardware-Wallet?',
        a: 'Ein kleines, eigenes Gerät, etwa so groß wie ein USB-Stick, das die geheimen Schlüssel zu deinem Krypto aufbewahrt. Weil es kein Handy und kein Computer ist, kommt ein Virus nicht an sie heran. Auch Cold Wallet genannt.',
      },
    ],
  },
  passphrase: {
    title: 'Richte für deine Hardware-Wallet eine Passphrase ein',
    time: 'etwa eine Stunde',
    warning:
      'Vergisst du die Passphrase, ist das Krypto für immer weg. Niemand kann sie für dich zurücksetzen. Wenn du sie vergessen könntest, lass das hier lieber.',
    why: 'Mit einer Passphrase reichen deine Wiederherstellungswörter allein nicht mehr aus: Ein Dieb, der deine Papierkopie findet, kommt trotzdem nicht an das Krypto. Sie schützt dich auch, falls dem Hersteller des Geräts beim Erzeugen deiner Wiederherstellungswörter je ein Fehler unterlaufen ist.',
    steps: [
      'Schalte die Passphrase-Funktion an der Hardware-Wallet ein. Tippe die Passphrase am Gerät selbst ein, nie am Computer.',
      'Wähle etwas Langes, das du nie vergessen wirst.',
      'Bevor du Krypto verschiebst: Teste, ob Wiederherstellungswörter plus Passphrase dieselbe Wallet zurückbringen.',
      'Bewahre einen Hinweis für dich selbst an einem anderen Ort auf als deine Wiederherstellungswörter. Nie zusammen.',
    ],
    subtasks: [
      'Such in den Einstellungen deiner Hardware-Wallet nach „Passphrase“ (manchmal „25. Wort“ genannt) und schalte sie ein.',
      'Denk dir etwas Langes aus: Vier oder mehr Wörter, die nichts miteinander zu tun haben, eignen sich gut. Es muss etwas sein, das du nie vergessen wirst.',
      'Übe das Eintippen AM GERÄT selbst, nie auf einer Computertastatur.',
      'Finde heraus, wie deine Wallet-App die versteckte Wallet öffnet (meist fragt sie nach der Passphrase, sobald du das Gerät verbunden hast).',
      'Schreib einen HINWEIS auf, der nur für dich Sinn ergibt. Bewahre ihn an einem anderen Ort auf als deine Wiederherstellungswörter.',
      'Mach einen Test, bevor du echtes Geld verschiebst: Setz ein Gerät zurück, gib Wiederherstellungswörter plus Passphrase ein und prüfe, ob die Adressen übereinstimmen.',
    ],
    learn: [
      {
        q: 'Was ist eine Passphrase?',
        a: 'Ein zusätzliches Geheimnis, das du dir selbst aussuchst und das zu deinen Wiederherstellungswörtern dazukommt. Manchmal „25. Wort“ genannt. Sie ist nicht deine PIN und nicht das Passwort einer App. Wer deine Wiederherstellungswörter findet, bekommt ohne sie trotzdem nichts.',
      },
      {
        q: 'Was ist eine versteckte Wallet?',
        a: 'Jede Passphrase öffnet eine eigene, getrennte Wallet. Ohne die Passphrase kann niemand sehen, dass es diese Wallet gibt.',
      },
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
    ],
  },
  slip39: {
    title: 'Teile dein Backup in mehrere Teile auf',
    time: 'ein Nachmittag',
    why: 'Ein einzelnes Backup muss alles überstehen, und wer es findet, hat alles. Teilst du es in drei Teile, von denen zwei beliebige reichen, ruiniert dich ein Brand oder ein verlorenes Blatt nicht mehr. Und an keinem einzelnen Ort liegt das ganze Geheimnis.',
    steps: [
      'Prüfe, ob deine Hardware-Wallet das kann. Such nach „SLIP-39“ oder „Shamir-Backup“ (viele Trezor-Modelle haben es).',
      'Erstelle 3 Teile, von denen 2 beliebige reichen, und bewahre sie an drei verschiedenen sicheren Orten auf.',
      'Schreib für die Person, die es eines Tages wiederherstellen muss, in einfachen Worten auf, wie es funktioniert.',
      'Halte es einfach. Denk dir nichts wie 7 von 12 aus: Mit komplizierten Lösungen sperren sich Leute selbst aus.',
    ],
    subtasks: [
      'Öffne den SLIP-39-Link oben oder das Handbuch deines Geräts und prüfe, ob dein Modell Shamir-Backup unterstützt.',
      'Wähle in den Einstellungen des Geräts „Shamir-Backup“ oder „SLIP-39“ und stell 3 Teile ein, von denen 2 nötig sind.',
      'Schreib alle drei Teile von Hand auf, jeden auf ein eigenes Blatt oder eine eigene Metallplatte.',
      'Beschrifte jeden Teil nur mit einer Nummer (1, 2, 3). Nie mit dem Ort, an dem er liegt.',
      'Bring die drei Teile an drei verschiedene sichere Orte, denen du vertraust.',
      'Ergänze deine schriftliche Anleitung, damit die Person, die das einmal erbt, weiß: Sie braucht BELIEBIGE 2 der 3 Teile.',
    ],
    learn: [
      {
        q: 'Was heißt es, das Backup aufzuteilen?',
        a: 'Statt einer Liste mit Wiederherstellungswörtern erstellt deine Wallet mehrere Listen. Sie heißen Teile, am Gerät oft auch „Anteile“ oder „Shares“. Du legst fest, wie viele davon nötig sind, um dein Krypto zurückzubekommen, zum Beispiel 2 beliebige von 3. Ein einzelner Teil nützt einem Dieb nichts, und wenn einer verloren geht, ist das keine Katastrophe.',
      },
      {
        q: 'Was sind SLIP-39 und Shamir-Backup?',
        a: 'Zwei Namen für diese Funktion. Such in den Einstellungen oder im Handbuch deiner Hardware-Wallet nach einem der beiden.',
      },
      {
        q: 'Was sind Wiederherstellungswörter?',
        a: 'Die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat, auch Seed-Phrase genannt. Sie sind der Generalschlüssel: Wer sie hat, kann deine Wallet auf einem anderen Gerät nachbauen und alles nehmen. Ohne sie ist dein Krypto weg, wenn das Gerät verloren oder kaputt geht.',
      },
    ],
    tools: [{}],
  },
  multisig: {
    title: 'Schütze große Beträge mit mehreren Schlüsseln (Multisig)',
    time: 'ein halber Tag',
    why: 'Bei einer einzigen Wallet reicht ein defektes Gerät, ein gestohlener Schlüssel oder eine Drohung an deiner Haustür, um alles zu verlieren. Bei mehreren Schlüsseln von verschiedenen Herstellern, die an verschiedenen Orten liegen, reicht kein einzelner Ausfall mehr.',
    steps: [
      'Richte 3 Hardware-Wallets ein, von denen 2 beliebige eine Zahlung bestätigen müssen. Nimm Geräte von mindestens zwei verschiedenen Herstellern.',
      'Bewahre sie an wirklich getrennten Orten auf. Nie ein Gerät zusammen mit seinen Wiederherstellungswörtern.',
      'Schreib auf, wie sich alles wiederherstellen lässt, übe es und hinterlass die Anleitung deinen Erben.',
      'Mach das nur, wenn du es auch pflegst. Ein vernachlässigtes Multisig ist schlechter als eine gute Hardware-Wallet.',
    ],
    subtasks: [
      'Installiere eine App, die Multisig verwaltet (Sparrow oder Nunchuk, siehe Liste unten).',
      'Besorg dir insgesamt drei Hardware-Wallets von mindestens zwei verschiedenen Herstellern.',
      'Erstelle in der App eine „2 von 3“-Wallet und füge die Geräte eins nach dem anderen hinzu.',
      'Leg fest, wo jedes Gerät liegt, und schreib es auf. Keine zwei Geräte am selben Ort.',
      'Schick einen kleinen Testbetrag an die neue Wallet.',
      'Übe das Ausgeben: Bestätige mit zwei der drei Geräte, bis die Zahlung durchgeht.',
      'Schreib alle Schritte zur Wiederherstellung auf Papier: welche App, welche Geräte, in welcher Reihenfolge.',
      'Verschiebe große Beträge erst nach einem kompletten Probelauf ohne Fehler.',
    ],
    learn: [
      {
        q: 'Was ist Multisig?',
        a: 'Kurz für „Multi-Signatur“. Statt einer Hardware-Wallet, die dein Krypto bewegen kann, richtest du mehrere ein, und jede Zahlung muss von mehr als einer bestätigt werden, zum Beispiel von 2 beliebigen aus 3.',
      },
      {
        q: 'Für wen ist das gedacht?',
        a: 'Für Menschen mit einem Betrag, dessen Verlust ihr Leben verändern würde. Einrichten und Pflegen machen mehr Arbeit, deshalb lohnt es sich nur bei großen Summen.',
      },
      {
        q: 'Was ist eine Hardware-Wallet?',
        a: 'Ein kleines, eigenes Gerät, etwa so groß wie ein USB-Stick, das die geheimen Schlüssel zu deinem Krypto aufbewahrt. Weil es kein Handy und kein Computer ist, kommt ein Virus nicht an sie heran. Auch Cold Wallet genannt.',
      },
    ],
    tools: [{}, {}],
  },
  'inheritance-letter': {
    title: "Schreib auf, wie dein Krypto wiederhergestellt werden kann",
    time: 'etwa eine Stunde',
    why: 'Ohne Anleitung erben deine Erben Verwirrung statt Coins. Der Brief erklärt, was es gibt und wie man anfängt. Er darf nie die Geheimnisse selbst enthalten.',
    steps: [
      'Liste auf, welche Wallets es gibt, grob wo die Backups liegen und welche ersten Schritte nötig sind.',
      'Nenne eine Person und ein Verfahren (Anwalt, zeitgesteuerter Brief, vertrauter Testamentsvollstrecker).',
      'Schreib nie Wiederherstellungswörter oder Passphrasen in den Brief und nie in ein Testament. Testamente werden öffentlich.',
    ],
    subtasks: [
      'Öffne ein leeres Dokument. Liste jede Wallet, die du besitzt, mit Namen auf.',
      'Notiere neben jeder grob, wo ihr Backup aufbewahrt wird (z. B. „Tresor zu Hause“), ohne das Geheimnis selbst aufzuschreiben.',
      'Schreib die ersten drei Schritte auf, die jemand tun sollte, wenn er morgen erbt.',
      'Entscheide, wer deine Person ist: Partner, Verwandter, Freund oder Anwalt.',
      'Entscheide dich für den Mechanismus: persönlich einweihen, ein versiegelter Brief bei einem Notar/Anwalt oder ein zeitgesteuerter Dead-Man-Switch-E-Mail-Dienst.',
      'Bewahre den Brief dort auf, wo er bei Bedarf gefunden wird, und sag dieser Person, dass es ihn gibt.',
      'Setze dir eine wiederkehrende Erinnerung im Kalender, den Brief einmal im Jahr zu aktualisieren.',
      'Notiere kurz, wie deine Vertrauensperson den Notfallzugang deines Passwortmanagers nutzt und wo der Erben-Kontakt deines Handys eingerichtet ist.',
      'Prüfe zusammen mit dem Brief einmal im Jahr sowohl die Notfall- als auch die digitale Nachlass-Einstellungen.',
    ],
  },
  'travel-protocol': {
    title: "Reise sicher mit deiner Hardware-Wallet",
    time: '~30 Minuten',
    why: 'Grenzen und Transit erhöhen das Risiko von Beschlagnahme und Diebstahl. Die Kernregel: Trag die Hardware-Wallet und ihr Backup nie in derselben Tasche. Am besten nie auf derselben Reise.',
    steps: [
      'Reise mit leerem Gerät oder lass es zu Hause; überquere Grenzen möglichst ohne Schlüssel.',
      'Trag Gerät und Backup nie zusammen.',
      'Geh davon aus, dass jedes Gerät, das du aus den Augen gelassen hast, manipuliert sein könnte; prüfe es bei der Rückkehr.',
    ],
    subtasks: [
      'Entscheide vor einer Reise ehrlich, ob die Hardware-Wallet überhaupt mitmuss. Meist nicht.',
      'Wenn sie zu Hause bleibt: Vergewissere dich noch einmal, dass ihr Backup an einem sicheren Ort liegt und du keine Schlüssel bei dir hast.',
      'Wenn sie mitreisen muss: Verschiebe das Guthaben vom Gerät, damit du die Grenze mit einer leeren Wallet überquerst.',
      'Pack das Gerät und sein Backup in verschiedene Taschen. Nie dieselbe Tasche.',
      'Behalte das Gerät im Handgepäck, nie im aufgegebenen Gepäck.',
      'Nach der Rückkehr: Schick eine kleine Testtransaktion, bevor du dem Gerät wieder vertraust.',
    ],
  },
  'low-profile': {
    title: 'Halte dich mit deinen Beständen bedeckt',
    time: '~30 Minuten',
    why: 'Die beste Verteidigung gegen Raubüberfälle und gezielte Betrugsversuche kostet nichts: Sei nicht auffindbar. Angreifer suchen sich Ziele aus, die sie identifizieren können. Jeder Beitrag, jedes Angeben oder jedes Leck, das deinen Namen mit Beständen verbindet, erhöht alle physischen Risiken auf einmal.',
    steps: [
      'Lösche alte Beiträge, die Bestände, Gewinne oder Fotos deines Vermögens zeigen.',
      'Sprich in öffentlichen Chats, Streams oder mit Bekannten nicht darüber, wie viel du hast.',
      'Prüfe, was eine Datenhändler-Suche nach deinem Namen findet; beantrage Löschungen, wo es möglich ist.',
    ],
    subtasks: [
      'Geh deinen eigenen Beitragsverlauf auf jeder Plattform durch, die du nutzt, und lösche alles, was Bestände, Gewinne oder Fotos deines Vermögens zeigt.',
      'Prüfe deine Profilbeschreibungen auf Hinweise (Wörter wie „Investor“ oder „Bitcoin“, Geld- oder Wallet-Emojis) und räum sie auf.',
      'Such in einem privaten Browserfenster nach deinem Namen plus Wörtern wie „Investor“, „Krypto“ oder deiner Firma. Notiere, was Fremde sehen können.',
      'Entfolge Communities, in denen du früher über Beträge gepostet hast, oder schalte sie stumm.',
      'Prüfe die großen Datenhändler-Seiten auf deinen Namen und reiche deren Löschformulare ein, wo sie angeboten werden.',
      'Für die Zukunft: Rede öffentlich über Kurse und Technik, nie darüber, was du selbst besitzt.',
    ],
  },
  'exchange-security': {
    title: "Sichere dein Konto bei der Krypto-Börse ab",
    time: "~20 Minuten",
    need: "Deine Zugangsdaten für die Börse und dein Handy.",
    warning: "Die Börse ruft dich nie an und schreibt dir nie von sich aus, um nach einem Code oder Passwort zu fragen oder damit du „dein Krypto in eine sichere Wallet verschiebst“. Wer das tut, ist ein Dieb.",
    why: "Auf einer Börse verwahrt eine Firma dein Krypto, und nur dein Login steht zwischen einem Dieb und deinen Coins. Einmal verschicktes Krypto lässt sich nicht zurückholen, und keine Bank erstattet es dir. Ein paar Einstellungen machen es viel schwerer, das Konto leerzuräumen.",
    steps: [
      "Schütze den Login mit einem Passkey oder einem Code aus einer App, nicht mit SMS.",
      "Schalte die Einstellung ein, mit der Krypto nur an Adressen geschickt werden kann, die du selbst freigegeben hast.",
      "Lass auf der Börse nur, was du bald handeln oder verkaufen willst.",
    ],
    subtasks: [
      "Öffne die App oder Website deiner Börse und geh in den Einstellungen zu „Sicherheit“.",
      "Richte für die Anmeldung einen Passkey oder eine Authenticator-App ein. Falls Codes per SMS aktiv sind, schalte sie danach ab.",
      "Such nach „Auszahlungs-Whitelist“, „Adressbuch“ oder „vertrauenswürdige Adressen“ und schalte die Funktion ein.",
      "Wenn die Börse einen „Anti-Phishing-Code“ anbietet, leg einen fest. Echte E-Mails der Börse zeigen dann deinen Code.",
      "Schalte Benachrichtigungen für jede Anmeldung und jede Auszahlung ein.",
      "Überleg, wie viel wirklich auf der Börse bleiben muss. Erspartes ist in einer Wallet sicherer, die du selbst verwahrst.",
    ],
    learn: [
      { q: "Was ist eine Börse?", a: "Eine Firma, bei der du Krypto kaufst, verkaufst und aufbewahrst, zum Beispiel Coinbase, Binance oder Kraken. Du meldest dich mit E-Mail und Passwort an, und die Firma verwahrt das Krypto für dich. Wird dein Konto übernommen oder geht die Firma pleite, kann dein Krypto weg sein." },
      { q: "Was ist eine Auszahlungs-Whitelist?", a: "Eine Liste von Adressen, die du vorher freigegeben hast. Ist sie eingeschaltet, kann Krypto nur an diese Adressen geschickt werden, und eine neue Adresse hinzuzufügen dauert meist einen Tag oder länger. Ein Dieb, der in dein Konto kommt, kann sich nicht einfach alles selbst schicken." },
      { q: "Was ist ein Anti-Phishing-Code?", a: "Ein kurzes Wort, das du dir aussuchst. Die Börse setzt es dann in jede echte E-Mail an dich. Eine E-Mail ohne dein Wort ist gefälscht." },
    ],
  },
}
