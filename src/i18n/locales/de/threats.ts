import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: 'Phishing & Betrug durch Vortäuschen einer Identität',
    blurb:
      'Gefälschte E-Mails, SMS, Support-Mitarbeiter und Websites, die dich dazu bringen, Zugangsdaten oder Wiederherstellungswörter preiszugeben. Mit Abstand der häufigste Weg, auf dem Menschen Geld und Konten verlieren.',
  },
  'password-reuse': {
    name: 'Wiederverwendete & geleakte Passwörter',
    blurb:
      'Eine gehackte Website liefert Angreifern das Passwort, das du überall sonst nutzt. Beim automatisierten „Credential Stuffing“ werden geleakte Passwörter bei deinen E-Mail-, Bank- und Börsenkonten ausprobiert.',
  },
  'sim-swap': {
    name: 'Kontoübernahme per SIM-Swapping',
    blurb:
      'Ein Angreifer überzeugt oder besticht deinen Mobilfunkanbieter, deine Nummer auf seine SIM-Karte zu übertragen, und fängt so SMS-Codes und Zurücksetzungen für deine wichtigsten Konten ab.',
  },
  'money-takeover': {
    name: 'Übernahme von Bank- und Depotkonten',
    blurb:
      'Gestohlene Passwörter, abgefangene SMS-Codes oder eine Zurücksetzung über dein Postfach erlauben es einem Angreifer, sich in deinem Namen anzumelden und Geld abzuziehen. Funktioniert bei Banken, Brokern und Altersvorsorgekonten gleichermaßen.',
  },
  'investment-scams': {
    name: 'Anlagebetrug & falsche Berater',
    blurb:
      'Pig-Butchering-Chats, gefälschte Trading-Plattformen, Tippgeber mit „garantierten Renditen“ und vorgetäuschte Support-Mitarbeiter. Der am schnellsten wachsende Weg, auf dem normale Anleger Geld verlieren – ganz ohne Hacking.',
  },
  'identity-theft': {
    name: 'Identitätsdiebstahl & Kreditbetrug',
    blurb:
      'Geleakte persönliche Daten werden verwendet, um in deinem Namen Kredite, Darlehen oder Handyverträge abzuschließen. Meist bekommst du das Geld zurück, aber das Aufräumen kostet Wochen.',
  },
  'data-loss': {
    name: 'Verlust von Fotos, Dateien & Zugangsdaten',
    blurb:
      'Ein defektes Handy, Ransomware oder ein vergessenes Passwort ohne Wiederherstellungsweg. Dafür braucht es keinen Angreifer – und für die meisten Menschen ist das wahrscheinlicher als jeder gezielte Hack.',
  },
  malware: {
    name: 'Schadsoftware & Zwischenablage-Manipulation',
    blurb:
      'Infizierte Apps, Raubkopien und bösartige Browser-Erweiterungen können Passwörter stehlen, eingefügte Wallet-Adressen austauschen oder alles ausspionieren, was du tust.',
  },
  'remote-key-theft': {
    name: 'Schlüssel von einem kompromittierten Gerät gestohlen',
    blurb:
      'Wenn deine Schlüssel oder Wiederherstellungswörter jemals einen Computer mit Internetverbindung berühren, kann Schadsoftware sie kopieren. Genau dagegen gibt es Hardware-Wallets.',
  },
  'physical-theft': {
    name: 'Diebstahl von Geräten oder Backups',
    blurb:
      'Ein gestohlenes Handy oder Notebook, ein Besucher in deiner Wohnung, eine verlorene Tasche mit deinem Backup darin. Das Diebstahlrisiko steigt, wenn bekannt ist, dass du Krypto besitzt.',
  },
  coercion: {
    name: 'Körperlicher Zwang („5-Dollar-Schraubenschlüssel“)',
    blurb:
      'Bedroht oder angegriffen zu werden, weil jemand weiß, dass du Krypto besitzt. Real und zunehmend, aber vor allem bei öffentlich bekannten Haltern mit hohem Vermögen.',
  },
  loss: {
    name: 'Zugang verlieren (ohne Angreifer)',
    blurb:
      'Feuer, Wasserschaden, vergessene Passwörter, weggeworfene Notebooks oder ein Todesfall ohne Vorsorge. Statistisch einer der größten Gründe, warum Krypto dauerhaft verloren geht.',
  },
  'supply-chain': {
    name: 'Versagen von Anbieter, Firmware & Lieferkette',
    blurb:
      'Ein Fehler oder eine Hintertür in einer Wallet, einer App oder einem Update, denen du vertraut hast. Selten, kann aber viele Nutzer gleichzeitig treffen.',
  },
  targeting: {
    name: 'Als Zielperson erkannt werden',
    blurb:
      'Öffentliche Beiträge, geleakte Datenbanken und Doxxing verbinden deinen Namen mit deinem Vermögen und machen jede andere Bedrohung auf dieser Liste von zufällig zu gezielt.',
  },
}
