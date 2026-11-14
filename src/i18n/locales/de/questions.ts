import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Wie verwaltest du deine Passwörter?',
    options: {
      all: { label: 'Überall ein Passwortmanager', hint: 'Bitwarden, 1Password, iCloud-Schlüsselbund …' },
      some: { label: 'Passwortmanager für einige Konten' },
      none: { label: 'Im Kopf / im Browser / in Notizen' },
    },
  },
  email_mfa: {
    title: 'Was schützt dein wichtigstes E-Mail-Konto außer dem Passwort?',
    help: 'Dein Postfach ist der Generalschlüssel: Wer es kontrolliert, kann fast alles andere zurücksetzen.',
    options: {
      none: { label: 'Nichts, nur das Passwort' },
      sms: { label: 'Codes per SMS' },
      app: { label: 'Authenticator-App', hint: 'Google Authenticator, Authy …' },
      key: { label: 'Passkey oder Sicherheitsschlüssel', hint: 'Face ID, YubiKey …' },
    },
  },
  sms_money: {
    title: 'Verlassen sich Geldkonten auf SMS-Codes?',
    help: 'Bank, Kryptobörse, Broker. Überall dort, wo SMS dein zweiter Faktor oder deine Wiederherstellungsmethode sind.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  updates: {
    title: 'Installieren dein Handy und dein Computer Updates automatisch?',
    options: {
      yes: { label: 'Ja, automatisch' },
      no: { label: 'Nein, ich schiebe sie auf' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  device_backup: {
    title: 'Wenn dein Handy morgen kaputtginge, wären deine Fotos und Dateien noch da?',
    help: 'Automatische Backups in der Cloud oder auf einem Computer, nicht nur Fotos auf dem Gerät.',
    options: {
      yes: { label: 'Ja, automatisch gesichert' },
      partial: { label: 'Einiges, aber nicht alles' },
      no: { label: 'Kein Backup' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  past_incidents: {
    title: 'Ist dir so etwas schon einmal passiert?',
    help: 'Frühere Vorfälle sind der beste Hinweis darauf, dass es erneut versucht wird.',
    options: {
      phished: { label: 'Ich wurde Opfer von Phishing oder Betrug' },
      simswap: { label: 'Meine Handynummer wurde per SIM-Swapping übernommen' },
      hacked: { label: 'Eines meiner Konten wurde übernommen' },
      breach: { label: 'Meine E-Mail-Adresse oder andere persönliche Daten waren Teil eines Datenlecks' },
      stolen: { label: 'Ein Gerät oder eine Wallet wurde gestohlen' },
      nothing: { label: 'Nein, nichts davon' },
    },
  },
  family: {
    title: 'Müsste jemand Zugriff auf dein Vermögen bekommen, falls dir etwas zustößt?',
    help: 'Partner, Familie, Erben. Hier geht es um Verfügbarkeit, nicht um Angreifer.',
    options: {
      no: { label: 'Nein, nur ich' },
      yes: { label: 'Ja, irgendwann' },
    },
  },
  travel: {
    title: 'Reist du oft ins Ausland?',
    help: 'Grenzübertritte und fremde Netzwerke verändern die Rechnung für Geräte und Backups.',
    options: {
      no: { label: 'Selten oder nie' },
      often: { label: 'Ja, regelmäßig' },
    },
  },
  public_profile: {
    title: 'Wirst du öffentlich mit Krypto oder Vermögen in Verbindung gebracht?',
    help: 'Denk an: Beiträge über deine Bestände, ein bekannter öffentlicher Name, Auftritte bei Veranstaltungen, die Nennung als Eigentümer oder Gründer.',
    options: {
      no: { label: 'Nein, ich halte es privat' },
      somewhat: { label: 'Ein bisschen', hint: 'Gelegentliche Beiträge, ein kleiner Kreis weiß Bescheid' },
      yes: { label: 'Ja, offen', hint: 'Person des öffentlichen Lebens, bekanntes Konto, gedoxxt' },
    },
  },
  at_risk: {
    title: 'Bringt dich deine Arbeit oder dein Engagement in erhöhte Gefahr?',
    help: 'Journalisten, Aktivisten, Menschenrechtler und prominente Führungskräfte haben es mit fähigeren Angreifern zu tun.',
    options: {
      no: { label: 'Nein' },
      yes: { label: 'Ja' },
    },
  },
  money_accounts: {
    title: 'Hast du eines dieser Geldkonten?',
    help: 'Bank, Geldanlage, Altersvorsorge, Krypto. Wähle alles aus, was zutrifft – die nächsten Fragen passen sich an.',
    options: {
      bank: { label: 'Bank- / Sparkonto' },
      broker: { label: 'Depot / Aktien / ETFs', hint: 'Trading-App, Broker, Fondsplattform' },
      retirement: { label: 'Altersvorsorge / Rente', hint: 'Riester, Rürup, betriebliche Altersvorsorge' },
      crypto: { label: 'Krypto (Self-Custody oder Börse)' },
      none: { label: 'Nichts davon' },
    },
  },
  invest_size: {
    title: 'Wie viel liegt ungefähr insgesamt auf deinen Bank- und Anlagekonten?',
    help: 'Ohne Krypto – danach fragen wir getrennt. Nur grobe Spannen, niemand außer dir sieht das.',
    options: {
      small: { label: 'Unter 10.000 $' },
      medium: { label: '10.000 $ bis 100.000 $' },
      large: { label: 'Über 100.000 $' },
    },
  },
  money_mfa: {
    title: 'Was schützt dein wichtigstes Geldkonto außer dem Passwort?',
    help: 'Bank, Broker oder Altersvorsorge – das Konto, das du am wenigsten verlieren möchtest.',
    options: {
      none: { label: 'Nichts, nur das Passwort' },
      sms: { label: 'Codes per SMS' },
      app: { label: 'Authenticator-App' },
      key: { label: 'Passkey oder Sicherheitsschlüssel' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  money_alerts: {
    title: 'Bekommst du sofort eine Benachrichtigung, wenn Geld bewegt wird?',
    help: 'Push-Nachrichten, SMS oder E-Mails bei Anmeldungen, Überweisungen und Auszahlungen.',
    options: {
      yes: { label: 'Ja, Benachrichtigungen sind an' },
      no: { label: 'Nein' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  worries: {
    title: 'Was raubt dir den Schlaf?',
    help: 'Wähle alles aus, was dir Sorgen macht, auch „Weiß ich nicht“. Wir wägen deine Antworten gegen das ab, was Menschen tatsächlich passiert.',
    options: {
      scams: { label: 'Betrug & falscher Support' },
      hackers: { label: 'Hacker, die in Konten einbrechen' },
      banktakeover: { label: 'Jemand räumt mein Bank- oder Depotkonto leer' },
      investscam: { label: 'Anlagebetrug & falsche Berater' },
      identity: { label: 'Identitätsdiebstahl' },
      simswap: { label: 'SIM-Swapping' },
      malware: { label: 'Schadsoftware & Viren' },
      theft: { label: 'Gestohlene Geräte oder Backups' },
      violence: { label: 'Körperliche Bedrohung' },
      losing: { label: 'Selbst den Zugang verlieren' },
      dataloss: { label: 'Fotos & Dateien verlieren' },
      vendor: { label: 'Mein Wallet-Anbieter lässt mich im Stich' },
      privacy: { label: 'Andere erfahren, was ich besitze' },
      unsure: { label: 'Weiß ich nicht, zeig mir, was wichtig ist' },
    },
  },
  crypto_holdings: {
    title: 'Besitzt du Kryptowährungen?',
    help: 'Nur grobe Spannen. Niemand außer dir sieht das.',
    options: {
      none: { label: 'Kein Krypto' },
      small: { label: 'Ja, unter 1.000 $', hint: 'Taschengeld' },
      medium: { label: 'Ja, 1.000 $ bis 50.000 $', hint: 'Spürbare Ersparnisse' },
      large: { label: 'Ja, über 50.000 $', hint: 'Lebensverändernd viel Geld' },
    },
  },
  hww: {
    title: 'Nutzt du eine Hardware-Wallet?',
    help: 'Ein kleines, eigenständiges Gerät (Trezor, Ledger, Coldcard …), das deine Schlüssel von deinem Computer fernhält.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein, nur App oder Börse' },
      unknown: { label: 'Ich weiß nicht, was das ist' },
    },
  },
  seed_handling: {
    title: 'Sind deine Wiederherstellungswörter schon einmal mit einem Computer oder Handy in Berührung gekommen?',
    help: 'In eine Website getippt, als Foto gespeichert, in Notizen oder ein Cloud-Dokument kopiert.',
    options: {
      never: { label: 'Nie, nur Papier oder Metall' },
      typed: { label: 'Ja, mindestens einmal' },
      unsure: { label: 'Weiß ich nicht' },
    },
  },
  backup: {
    title: 'Wo liegt dein Backup der Wiederherstellungsphrase?',
    help: 'Wähle alles aus, was zutrifft. Mehrere Kopien an verschiedenen Orten sind üblich.',
    options: {
      'paper-one': { label: 'Eine Kopie auf Papier' },
      metal: { label: 'Metall-Backup' },
      multi: { label: 'Mehrere Kopien an getrennten Orten' },
      digital: { label: 'Foto, Notiz oder Cloud-Datei' },
      none: { label: 'Kein Backup' },
    },
  },
  verify: {
    title: 'Wie prüfst du die Adresse, wenn du Krypto sendest?',
    options: {
      device: { label: 'Auf dem Display der Hardware-Wallet' },
      computer: { label: 'Auf dem Bildschirm von Computer oder Handy' },
      na: { label: 'Ich sende keine Transaktionen' },
    },
  },
  passphrase: {
    title: 'Nutzt du eine Passphrase („25. Wort“) für deine Wallet?',
    help: 'Ein zusätzliches Wort, das nur du kennst und das zusätzlich zur Wiederherstellungsphrase versteckte Wallets erzeugt.',
    options: {
      yes: { label: 'Ja' },
      no: { label: 'Nein' },
      unknown: { label: 'Noch nie gehört' },
    },
  },
}
