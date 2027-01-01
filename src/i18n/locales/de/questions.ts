import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Wo bewahrst du deine Passwörter auf?',
    help: 'Ein Passwortmanager ist eine App, die sich alle deine Passwörter für dich merkt. So kann jedes Konto ein eigenes haben.',
    options: {
      all: { label: 'In einem Passwortmanager, für alle meine Konten', hint: 'Bitwarden, 1Password, iCloud-Schlüsselbund …' },
      some: { label: 'In einem Passwortmanager, aber nur für manche Konten' },
      browser: { label: 'Mein Browser speichert sie für mich', hint: 'Chrome, Safari, Edge …' },
      none: { label: 'Ich merke sie mir oder schreibe sie auf', hint: 'Im Kopf, auf Papier, in einer Notizen-App' },
    },
  },
  email_mfa: {
    title: 'Was brauchst du außer dem Passwort, um dich bei deinem wichtigsten E-Mail-Konto anzumelden?',
    help: 'Deine E-Mail ist der Schlüssel zu allem anderen: Wer hineinkommt, kann deine anderen Passwörter zurücksetzen. Bei vielen Konten ist mehr als eines davon eingeschaltet. Kreuze alles an, was du nutzt.',
    options: {
      none: { label: 'Nichts weiter, nur das Passwort' },
      sms: { label: 'Einen Code, der per SMS kommt' },
      app: { label: 'Einen Code aus einer App auf meinem Handy', hint: 'Heißt Authenticator-App: Google Authenticator, Authy …' },
      push: { label: 'Ich tippe auf meinem Handy auf „Ja, das bin ich“', hint: 'Eine Meldung von Google, Microsoft oder Apple' },
      key: { label: 'Meinen Fingerabdruck, mein Gesicht oder einen Sicherheitsschlüssel', hint: 'Heißt Passkey: Face ID, Windows Hello, YubiKey …' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  sms_money: {
    title: 'Schickt dir deine Bank oder ein anderes Geldkonto Anmeldecodes per SMS?',
    help: 'Bank, Anlage-App, Kryptobörse. Codes per SMS können Kriminelle am leichtesten stehlen.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  updates: {
    title: 'Installieren dein Handy und dein Computer Updates von selbst?',
    help: 'Updates schließen Sicherheitslücken, die Kriminelle schon kennen. Handys aktualisieren sich meist von allein; Computer warten oft, bis du klickst.',
    options: {
      yes: { label: 'Ja, alle meine Geräte', hint: 'Wähle das auch, wenn du nur ein Handy hast' },
      phone: { label: 'Mein Handy ja, mein Computer nicht' },
      computer: { label: 'Mein Computer ja, mein Handy nicht' },
      no: { label: 'Keins von beiden. Ich mache das später oder gar nicht' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  device_backup: {
    title: 'Wenn dein Handy morgen kaputt oder weg wäre: Hättest du deine Fotos und Dateien noch?',
    help: 'Ein Backup ist eine zweite Kopie, die automatisch gespeichert wird, zum Beispiel online oder auf einem Computer.',
    options: {
      yes: { label: 'Ja, alles wird automatisch kopiert' },
      partial: { label: 'Einiges, aber nicht alles' },
      no: { label: 'Nein, sie sind nur auf meinem Handy' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  past_incidents: {
    title: 'Ist dir so etwas schon einmal passiert?',
    help: 'Wen es einmal getroffen hat, der wird eher wieder zum Ziel.',
    options: {
      phished: { label: 'Ich bin auf einen Betrug oder eine gefälschte Nachricht hereingefallen' },
      simswap: { label: 'Jemand hat meine Handynummer übernommen', hint: 'Heißt SIM-Swapping' },
      hacked: { label: 'Jemand ist in eines meiner Konten eingedrungen' },
      breach: { label: 'Einer Firma, die ich nutze, wurden meine Daten gestohlen oder sie sind öffentlich geworden', hint: 'Heißt Datenleck' },
      stolen: { label: 'Mein Handy, mein Computer oder mein Geldbeutel wurde gestohlen' },
      nothing: { label: 'Nein, nichts davon' },
    },
  },
  incident_recent: {
    title: 'Was davon ist in den letzten 30 Tagen passiert?',
    help: 'Für etwas, das erst kürzlich passiert ist, stehen dringende Schritte ganz oben in deinem Plan. Ältere Vorfälle zählen trotzdem zu deinen Risiken.',
    options: {
      phished: { label: 'Ich bin auf einen Betrug oder eine gefälschte Nachricht hereingefallen' },
      hacked: { label: 'Jemand ist in eines meiner Konten eingedrungen' },
      stolen: { label: 'Mein Handy, mein Computer oder mein Geldbeutel wurde gestohlen' },
      none: { label: 'Nichts davon, es ist länger her' },
    },
  },
  family: {
    title: 'Falls dir etwas zustößt: Müsste dann jemand anderes an dein Geld oder deine Konten kommen?',
    help: 'Zum Beispiel Partner, Kinder oder andere Angehörige.',
    options: {
      no: { label: 'Nein, nur ich' },
      yes: { label: 'Ja, jemand müsste das' },
    },
  },
  travel: {
    title: 'Wie oft reist du in ein anderes Land?',
    help: 'Zähl jede Reise ins Ausland mit, ob Arbeit oder Urlaub. Grenzkontrollen und fremde WLAN-Netze bringen deine Geräte stärker in Gefahr.',
    options: {
      no: { label: 'Nie oder ein- bis zweimal im Jahr' },
      often: { label: 'Dreimal im Jahr oder öfter' },
    },
  },
  public_profile: {
    title: 'Wissen andere Leute, dass du Krypto oder viel Geld hast?',
    help: 'Zum Beispiel durch Beiträge im Internet, einen bekannten Nutzernamen, Vorträge bei Veranstaltungen oder weil dir eine Firma gehört.',
    options: {
      no: { label: 'Nein, ich behalte es für mich' },
      somewhat: { label: 'Ein paar Leute wissen es', hint: 'Freunde, Familie, ab und zu ein Beitrag im Internet' },
      yes: { label: 'Ja, es ist öffentlich', hint: 'Ich schreibe darüber oder bin dafür bekannt' },
    },
  },
  at_risk: {
    title: 'Könnte dich dein Beruf oder dein Engagement zur Zielscheibe machen?',
    help: 'Zum Beispiel Journalisten, Aktivisten, Menschenrechtler und bekannte Führungskräfte.',
    options: {
      no: { label: 'Nein' },
      yes: { label: 'Ja' },
    },
  },
  money_accounts: {
    title: 'Was davon hast du?',
    help: 'Kreuze alles an, was du hast. Die nächsten Fragen hängen von deiner Antwort ab.',
    options: {
      bank: { label: 'Ein Bank- oder Sparkonto' },
      broker: { label: 'Geldanlagen: Aktien, Fonds, ETFs', hint: 'In einer Trading-App oder bei einem Broker' },
      retirement: { label: 'Eine Altersvorsorge oder Rentenversicherung', hint: 'Riester, Rürup, betriebliche Altersvorsorge' },
      crypto: { label: 'Krypto: Bitcoin, Ethereum oder andere Coins', hint: 'Auf einer Börse, in einer App oder auf einem Gerät' },
      none: { label: 'Nichts davon' },
    },
  },
  invest_size: {
    title: 'Wie viel liegt ungefähr auf deinen Bank- und Anlagekonten zusammen?',
    help: 'Krypto zählst du nicht mit, danach fragen wir später. Grob geschätzt reicht. Nur du siehst das.',
    options: {
      small: { label: 'Unter 10.000 €' },
      medium: { label: '10.000 € bis 100.000 €' },
      large: { label: 'Über 100.000 €' },
    },
  },
  money_mfa: {
    title: 'Was brauchst du außer dem Passwort, um dich bei deinem wichtigsten Geldkonto anzumelden?',
    help: 'Denk an das Bank- oder Anlagekonto, das du am wenigsten verlieren möchtest. Kreuze alles an, was du nutzt.',
    options: {
      none: { label: 'Nichts weiter, nur das Passwort' },
      sms: { label: 'Einen Code, der per SMS kommt' },
      app: { label: 'Einen Code aus einer App auf meinem Handy', hint: 'Heißt Authenticator-App, oder ein Code aus der App meiner Bank' },
      push: { label: 'Ich bestätige die Anmeldung in der App meiner Bank', hint: 'Eine Meldung fragt „Bist du das?“' },
      key: { label: 'Meinen Fingerabdruck, mein Gesicht oder einen Sicherheitsschlüssel', hint: 'Heißt Passkey: Face ID, Windows Hello, YubiKey …' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  money_alerts: {
    title: 'Bekommst du sofort eine Nachricht, wenn Geld von deinem Konto abgeht?',
    help: 'Eine Mitteilung auf dem Handy, eine SMS oder eine E-Mail bei jeder Zahlung, jeder Überweisung und jeder neuen Anmeldung.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  worries: {
    title: 'Was macht dir am meisten Sorgen?',
    help: 'Kreuze alles an, was dir Sorgen macht, oder „Weiß ich nicht“. Wir vergleichen deine Sorgen mit dem, was Menschen wirklich passiert.',
    options: {
      scams: { label: 'Betrug und falsche Support-Anrufe' },
      hackers: { label: 'Jemand bricht in meine Konten ein' },
      banktakeover: { label: 'Jemand räumt mein Bank- oder Anlagekonto leer' },
      investscam: { label: 'Falsche Geldanlagen und falsche Berater' },
      identity: { label: 'Jemand gibt sich als ich aus', hint: 'Identitätsdiebstahl' },
      simswap: { label: 'Jemand übernimmt meine Handynummer', hint: 'SIM-Swapping' },
      malware: { label: 'Ein Virus auf meinem Handy oder Computer' },
      theft: { label: 'Meine Geräte oder Backups werden gestohlen' },
      violence: { label: 'Ich werde persönlich bedroht oder ausgeraubt' },
      losing: { label: 'Ich sperre mich selbst aus meinen Konten oder meinem Krypto aus' },
      dataloss: { label: 'Ich verliere meine Fotos und Dateien' },
      vendor: { label: 'Die Firma hinter meiner Krypto-Wallet geht pleite' },
      privacy: { label: 'Andere erfahren, was ich besitze' },
      unsure: { label: 'Weiß ich nicht, zeig mir, was wichtig ist' },
    },
  },
  crypto_holdings: {
    title: 'Wie viel Krypto hast du ungefähr?',
    help: 'Grob geschätzt reicht. Nur du siehst das.',
    options: {
      none: { label: 'Keines' },
      small: { label: 'Unter 1.000 €', hint: 'Taschengeld' },
      medium: { label: '1.000 € bis 50.000 €', hint: 'Spürbare Ersparnisse' },
      large: { label: 'Über 50.000 €', hint: 'Geld, das dein Leben verändert' },
    },
  },
  crypto_where: {
    title: 'Wo liegt dein Krypto?',
    help: 'Kreuze jeden Ort an, den du nutzt. Auf einer Börse verwahrt eine Firma dein Krypto für dich. In einer Wallet-App oder auf einer Hardware-Wallet verwahrst du es selbst.',
    options: {
      exchange: { label: 'Bei einer Firma, auf einer Börse oder in einer Trading-App', hint: 'Ich melde mich mit E-Mail und Passwort an: Coinbase, Binance, Kraken …' },
      hot: { label: 'In einer Wallet-App auf meinem Handy oder Computer', hint: 'Heißt Hot Wallet: MetaMask, Trust Wallet, Phantom …' },
      cold: { label: 'Auf einer Hardware-Wallet', hint: 'Ein kleines, eigenes Gerät, auch Cold Wallet genannt: Trezor, Ledger …' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  backup: {
    title: 'Wo bewahrst du deine Wiederherstellungswörter auf?',
    help: 'Wiederherstellungswörter sind die 12 bis 24 Wörter, die dir deine Wallet beim Einrichten gezeigt hat (auch Wiederherstellungsphrase oder Seed-Phrase genannt). Mit ihnen bekommst du dein Krypto zurück, wenn dein Handy oder Gerät weg ist. Kreuze jeden Ort an, an dem es eine Kopie gibt.',
    options: {
      'paper-one': { label: 'Auf einem einzigen Blatt Papier' },
      multi: { label: 'Mehr als eine Kopie, an verschiedenen Orten' },
      metal: { label: 'In Metall gestanzt oder graviert', hint: 'Eine Stahlplatte oder Kapsel' },
      digital: { label: 'Als Foto oder Screenshot', hint: 'Auf meinem Handy oder Computer' },
      cloud: { label: 'In einem Online-Speicher, einer Notizen-App oder einer E-Mail', hint: 'iCloud, Google Drive, Dropbox, Notizen …' },
      pm: { label: 'In meinem Passwortmanager', hint: 'Bitwarden, 1Password …' },
      none: { label: 'Nirgends, ich habe keine Kopie' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  seed_handling: {
    title: 'Hast du deine Wiederherstellungswörter schon einmal in ein Handy, einen Computer oder eine Website eingetippt?',
    help: 'Wiederherstellungswörter sind die 12 bis 24 Wörter vom Einrichten deiner Wallet. Wer sie sieht, kann dein Krypto nehmen. Deshalb solltest du sie nie irgendwo eintippen, fotografieren oder verschicken.',
    options: {
      never: { label: 'Nein, nie' },
      typed: { label: 'Ja, mindestens einmal' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  seed_where: {
    title: 'Wo hast du sie eingetippt?',
    help: 'Kreuze jeden Ort an, der passt. Wenn du nicht sicher bist, ob du sie je eingetippt hast, kreuze an, wo es passiert sein könnte. Eine Wallet-App mit ihren eigenen Wörtern einzurichten ist normal. Alles andere ist es nicht.',
    options: {
      'hot-app': { label: 'In die Wallet-App, zu der diese Wörter gehören', hint: 'Um eine App-Wallet einzurichten oder wiederherzustellen: MetaMask, Trust Wallet, Phantom …' },
      'hw-device': { label: 'Die Wörter meiner Hardware-Wallet, in ein Handy oder einen Computer', hint: 'Zum Beispiel, um sie in einer App zu „importieren“ oder zu „synchronisieren“' },
      site: { label: 'In eine Website, ein Formular oder einen Chat', hint: 'Auch ein „Support“-Chat, eine E-Mail oder ein Pop-up' },
      shared: { label: 'Ich habe sie jemandem gegeben oder geschickt', hint: 'Auch „Support-Mitarbeitern“ oder einem Helfer' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  verify: {
    title: 'Wo prüfst du die Adresse, bevor du Krypto sendest?',
    help: 'Die Adresse ist der lange Code, der festlegt, wohin dein Krypto geht. Ein Virus kann sie auf deinem Bildschirm austauschen, ohne dass du es merkst.',
    options: {
      device: { label: 'Auf dem Display meiner Hardware-Wallet' },
      computer: { label: 'Auf dem Bildschirm meines Handys oder Computers' },
      skip: { label: 'Ich prüfe sie eigentlich nicht' },
      na: { label: 'Ich sende nie Krypto' },
    },
  },
  passphrase: {
    title: 'Hast du für deine Hardware-Wallet eine Passphrase eingerichtet?',
    help: 'Eine Passphrase ist ein zusätzliches geheimes Wort, das du dir selbst aussuchst und das zu deinen Wiederherstellungswörtern dazukommt (manchmal „25. Wort“ genannt). Sie ist nicht deine PIN.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein' },
      unknown: { label: 'Ich weiß nicht, was das ist' },
    },
  },
}
