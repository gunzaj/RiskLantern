import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: "Betrug und gefälschte Nachrichten",
    blurb:
      'Gefälschte E-Mails, SMS, Support-Mitarbeiter und Websites, die dich dazu bringen, Zugangsdaten oder Wiederherstellungswörter preiszugeben. Mit Abstand der häufigste Weg, auf dem Menschen Geld und Konten verlieren.',
  },
  'password-reuse': {
    name: "Mehrfach genutzte und geleakte Passwörter",
    blurb: "Eine gehackte Website liefert Kriminellen das Passwort, das du überall sonst nutzt. Sie probieren es dann automatisch bei deinem E-Mail-, Bank- und Börsenkonto aus.",
  },
  'sim-swap': {
    name: "Jemand übernimmt deine Handynummer",
    blurb:
      'Ein Angreifer überzeugt oder besticht deinen Mobilfunkanbieter, deine Nummer auf seine SIM-Karte zu übertragen, und fängt so SMS-Codes und Zurücksetzungen für deine wichtigsten Konten ab.',
  },
  'money-takeover': {
    name: "Jemand verschafft sich Zugang zu deinem Bank- oder Depotkonto",
    blurb:
      'Gestohlene Passwörter, abgefangene SMS-Codes oder eine Zurücksetzung über dein Postfach erlauben es einem Angreifer, sich in deinem Namen anzumelden und Geld abzuziehen. Funktioniert bei Banken, Brokern und Altersvorsorgekonten gleichermaßen.',
  },
  'investment-scams': {
    name: "Anlagebetrug und falsche Berater",
    blurb: "Lange, freundliche Chats, die in einer falschen Geldanlage enden, gefälschte Trading-Plattformen, Tippgeber mit „garantierten Renditen“ und falsche Support-Mitarbeiter. Die am schnellsten wachsende Art, wie normale Leute Geld verlieren, ganz ohne Hacken.",
  },
  'identity-theft': {
    name: "Jemand nutzt deine Identität",
    blurb:
      'Geleakte persönliche Daten werden verwendet, um in deinem Namen Kredite, Darlehen oder Handyverträge abzuschließen. Meist bekommst du das Geld zurück, aber das Aufräumen kostet Wochen.',
  },
  'data-loss': {
    name: "Verlust von Fotos, Dateien und Zugangsdaten",
    blurb:
      'Ein defektes Handy, Ransomware oder ein vergessenes Passwort ohne Wiederherstellungsweg. Dafür braucht es keinen Angreifer – und für die meisten Menschen ist das wahrscheinlicher als jeder gezielte Hack.',
  },
  malware: {
    name: "Viren und schädliche Apps",
    blurb:
      'Infizierte Apps, Raubkopien und bösartige Browser-Erweiterungen können Passwörter stehlen, eingefügte Wallet-Adressen austauschen oder alles ausspionieren, was du tust.',
  },
  'remote-key-theft': {
    name: "Krypto-Schlüssel werden von Handy oder Computer gestohlen",
    blurb:
      'Wenn deine Schlüssel oder Wiederherstellungswörter jemals einen Computer mit Internetverbindung berühren, kann Schadsoftware sie kopieren. Genau dagegen gibt es Hardware-Wallets.',
  },
  'physical-theft': {
    name: "Gestohlene Geräte oder Backups",
    blurb:
      'Ein gestohlenes Handy oder Notebook, ein Besucher in deiner Wohnung, eine verlorene Tasche mit deinem Backup darin. Das Diebstahlrisiko steigt, wenn bekannt ist, dass du Krypto besitzt.',
  },
  coercion: {
    name: "Wegen deiner Kryptowerte bedroht oder ausgeraubt werden",
    blurb:
      'Bedroht oder angegriffen zu werden, weil jemand weiß, dass du Krypto besitzt. Real und zunehmend, aber vor allem bei öffentlich bekannten Haltern mit hohem Vermögen.',
  },
  loss: {
    name: "Sich selbst dauerhaft aussperren",
    blurb:
      'Feuer, Wasserschaden, vergessene Passwörter, weggeworfene Notebooks oder ein Todesfall ohne Vorsorge. Statistisch einer der größten Gründe, warum Krypto dauerhaft verloren geht.',
  },
  'supply-chain': {
    name: "Eine Wallet, App oder ein Update, dem du vertraust, versagt",
    blurb:
      'Ein Fehler oder eine Hintertür in einer Wallet, einer App oder einem Update, denen du vertraut hast. Selten, kann aber viele Nutzer gleichzeitig treffen.',
  },
  targeting: {
    name: "Andere erfahren, was du besitzt",
    blurb:
      'Öffentliche Beiträge, geleakte Datenbanken und Doxxing verbinden deinen Namen mit deinem Vermögen und machen jede andere Bedrohung auf dieser Liste von zufällig zu gezielt.',
  },
}
