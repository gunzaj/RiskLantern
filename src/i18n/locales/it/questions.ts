import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Come gestisci le password?',
    options: {
      all: { label: 'Gestore di password per tutti gli account', hint: 'Bitwarden, 1Password, Portachiavi di iCloud…' },
      some: { label: 'Gestore di password solo per alcuni account' },
      none: { label: 'A mente / nel browser / nelle note' },
    },
  },
  email_mfa: {
    title: 'Cosa protegge il tuo account email principale oltre alla password?',
    help: 'La tua casella di posta è la chiave di tutto: chi la controlla può reimpostare quasi ogni altro accesso.',
    options: {
      none: { label: 'Niente, solo la password' },
      sms: { label: 'Codici via SMS' },
      app: { label: 'App di autenticazione', hint: 'Google Authenticator, Authy…' },
      key: { label: 'Passkey o chiave di sicurezza', hint: 'Face ID, YubiKey…' },
    },
  },
  sms_money: {
    title: 'Qualche conto con i tuoi soldi si affida ai codici via SMS?',
    help: 'Banca, exchange, broker. Ovunque gli SMS siano il tuo secondo fattore o il metodo di recupero.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No' },
      unsure: { label: 'Non lo so' },
    },
  },
  updates: {
    title: 'Il tuo telefono e il tuo computer installano gli aggiornamenti in automatico?',
    options: {
      yes: { label: 'Sì, in automatico' },
      no: { label: 'No, li rimando' },
      unsure: { label: 'Non lo so' },
    },
  },
  device_backup: {
    title: 'Se domani il tuo telefono si rompesse, foto e file si salverebbero?',
    help: 'Backup automatici su cloud o su computer, non solo le foto sul dispositivo.',
    options: {
      yes: { label: 'Sì, con backup automatico' },
      partial: { label: 'Alcune cose, non tutto' },
      no: { label: 'Nessun backup' },
      unsure: { label: 'Non lo so' },
    },
  },
  past_incidents: {
    title: 'Ti è mai capitato qualcosa del genere?',
    help: 'Gli incidenti passati sono il miglior indizio di un nuovo tentativo.',
    options: {
      phished: { label: 'Ho subìto un phishing o una truffa' },
      simswap: { label: 'Ho subìto un SIM swap sul mio numero di telefono' },
      hacked: { label: 'Un mio account è stato violato' },
      breach: { label: 'La mia email o altri miei dati personali sono finiti in una violazione di dati' },
      stolen: { label: 'Mi hanno rubato un dispositivo o un wallet' },
      nothing: { label: 'No, niente del genere' },
    },
  },
  family: {
    title: 'Qualcuno avrebbe bisogno di accedere ai tuoi beni se ti succedesse qualcosa?',
    help: 'Partner, famiglia, eredi. Qui si parla di disponibilità, non di attaccanti.',
    options: {
      no: { label: 'No, solo io' },
      yes: { label: 'Sì, prima o poi' },
    },
  },
  travel: {
    title: 'Viaggi spesso all’estero?',
    help: 'Controlli di frontiera e reti sconosciute cambiano le valutazioni su dispositivi e backup.',
    options: {
      no: { label: 'Raramente o mai' },
      often: { label: 'Sì, regolarmente' },
    },
  },
  public_profile: {
    title: 'Il tuo nome è pubblicamente associato alle crypto o a un patrimonio?',
    help: 'Pensa a: scrivere dei tuoi investimenti, un nickname pubblico che la gente conosce, parlare a eventi, comparire come proprietario o fondatore.',
    options: {
      no: { label: 'No, tengo tutto riservato' },
      somewhat: { label: 'In parte', hint: 'Qualche post ogni tanto, lo sa una cerchia ristretta' },
      yes: { label: 'Sì, apertamente', hint: 'Personaggio pubblico, account noto, dati personali diffusi' },
    },
  },
  at_risk: {
    title: 'Il tuo lavoro o il tuo attivismo ti espone a un rischio più alto?',
    help: 'Giornalisti, attivisti, chi difende i diritti umani e i dirigenti di alto profilo hanno a che fare con avversari più capaci.',
    options: {
      no: { label: 'No' },
      yes: { label: 'Sì' },
    },
  },
  money_accounts: {
    title: 'Hai qualcuno di questi conti?',
    help: 'Banca, investimenti, pensione, crypto. Scegli tutti quelli che ti riguardano: le domande successive si adattano alle tue scelte.',
    options: {
      bank: { label: 'Conto in banca / di risparmio' },
      broker: { label: 'Broker / azioni / ETF', hint: 'App di trading, broker, piattaforma di fondi' },
      retirement: { label: 'Pensione / previdenza', hint: '401(k), IRA, fondo pensione aziendale' },
      crypto: { label: 'Crypto (custodia in proprio o su exchange)' },
      none: { label: 'Nessuno di questi' },
    },
  },
  invest_size: {
    title: 'Più o meno quanto contengono insieme i tuoi conti bancari e di investimento?',
    help: 'Escluse le crypto: ne parliamo a parte. Solo fasce indicative, nessuno lo vede tranne te.',
    options: {
      small: { label: 'Meno di 10.000 $' },
      medium: { label: 'Da 10.000 a 100.000 $' },
      large: { label: 'Più di 100.000 $' },
    },
  },
  money_mfa: {
    title: 'Cosa protegge il tuo conto più importante oltre alla password?',
    help: 'Banca, broker o pensione: quello che ti dispiacerebbe di più perdere.',
    options: {
      none: { label: 'Niente, solo la password' },
      sms: { label: 'Codici via SMS' },
      app: { label: 'App di autenticazione' },
      key: { label: 'Passkey o chiave di sicurezza' },
      unsure: { label: 'Non lo so' },
    },
  },
  money_alerts: {
    title: 'Ricevi avvisi immediati quando si muovono dei soldi?',
    help: 'Notifiche push, SMS o email per accessi, bonifici e prelievi.',
    options: {
      yes: { label: 'Sì, gli avvisi sono attivi' },
      no: { label: 'No' },
      unsure: { label: 'Non lo so' },
    },
  },
  worries: {
    title: 'Cosa non ti fa dormire la notte?',
    help: 'Scegli tutto ciò che ti preoccupa, anche «non lo so». Confronteremo le tue risposte con ciò che succede davvero alle persone.',
    options: {
      scams: { label: 'Truffe e finta assistenza' },
      hackers: { label: 'Hacker che entrano nei miei account' },
      banktakeover: { label: 'Qualcuno che svuota il mio conto in banca o presso il broker' },
      investscam: { label: 'Truffe sugli investimenti e finti consulenti' },
      identity: { label: 'Furto d’identità' },
      simswap: { label: 'SIM swap' },
      malware: { label: 'Malware e virus' },
      theft: { label: 'Furto di dispositivi o backup' },
      violence: { label: 'Aggressione fisica' },
      losing: { label: 'Perdere l’accesso per colpa mia' },
      dataloss: { label: 'Perdere foto e file' },
      vendor: { label: 'Che l’azienda del mio wallet mi deluda' },
      privacy: { label: 'Che la gente scopra cosa possiedo' },
      unsure: { label: 'Non lo so, mostrami cosa conta' },
    },
  },
  crypto_holdings: {
    title: 'Possiedi criptovalute?',
    help: 'Solo fasce indicative. Nessuno lo vede tranne te.',
    options: {
      none: { label: 'Nessuna crypto' },
      small: { label: 'Sì, meno di 1.000 $', hint: 'Spiccioli' },
      medium: { label: 'Sì, da 1.000 a 50.000 $', hint: 'Risparmi importanti' },
      large: { label: 'Sì, più di 50.000 $', hint: 'Soldi che ti cambiano la vita' },
    },
  },
  hww: {
    title: 'Usi un hardware wallet?',
    help: 'Un piccolo dispositivo dedicato (Trezor, Ledger, Coldcard…) che tiene le tue chiavi fuori dal computer.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No, solo app o exchange' },
      unknown: { label: 'Non so cosa sia' },
    },
  },
  seed_handling: {
    title: 'Le tue parole di recupero sono mai passate da un computer o da un telefono?',
    help: 'Scritte su un sito web, salvate come foto, incollate in una nota o in un documento nel cloud.',
    options: {
      never: { label: 'Mai, solo carta o metallo' },
      typed: { label: 'Sì, almeno una volta' },
      unsure: { label: 'Non lo so' },
    },
  },
  backup: {
    title: 'Dove si trova il backup della tua frase di recupero?',
    help: 'Scegli tutto ciò che ti riguarda. Più copie in posti diversi sono comuni.',
    options: {
      'paper-one': { label: 'Una copia su carta' },
      metal: { label: 'Backup su metallo' },
      multi: { label: 'Più copie, in posti separati' },
      digital: { label: 'Foto, nota o file nel cloud' },
      none: { label: 'Nessun backup' },
    },
  },
  verify: {
    title: 'Quando invii crypto, come controlli l’indirizzo?',
    options: {
      device: { label: 'Sullo schermo dell’hardware wallet' },
      computer: { label: 'Sullo schermo del computer o del telefono' },
      na: { label: 'Non invio transazioni' },
    },
  },
  passphrase: {
    title: 'Usi una passphrase («25ª parola») sul tuo wallet?',
    help: 'Una parola in più che conosci solo tu, che crea wallet nascosti sopra la frase di recupero.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No' },
      unknown: { label: 'Non ne ho mai sentito parlare' },
    },
  },
}
