import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Dove tieni le tue password?',
    help: 'Un gestore di password è un’app che ricorda tutte le password al posto tuo, così ogni account può averne una diversa.',
    options: {
      all: { label: 'In un gestore di password, per tutti i miei account', hint: 'Bitwarden, 1Password, Portachiavi di iCloud…' },
      some: { label: 'In un gestore di password, ma solo per alcuni account' },
      browser: { label: 'Me le salva il browser', hint: 'Chrome, Safari, Edge…' },
      none: { label: 'Le ricordo a memoria o me le scrivo', hint: 'In testa, su carta, in un’app di note' },
    },
  },
  email_mfa: {
    title: 'Per entrare nella tua email principale, cosa ti serve oltre alla password?',
    help: 'La tua email è la chiave di tutto il resto: chi ci entra può cambiare le altre tue password. Spesso ce n’è più di una attiva. Seleziona tutte quelle che usi.',
    options: {
      none: { label: 'Nient’altro, solo la password' },
      sms: { label: 'Un codice che arriva per SMS' },
      app: { label: 'Un codice da un’app sul telefono', hint: 'Si chiama app di autenticazione: Google Authenticator, Authy…' },
      push: { label: 'Tocco «Sì, sono io» sul telefono', hint: 'Un avviso di Google, Microsoft o Apple' },
      key: { label: 'L’impronta, il viso o una chiave di sicurezza', hint: 'Si chiama passkey: Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Non lo so' },
    },
  },
  sms_money: {
    title: 'La tua banca, o un altro conto dove tieni dei soldi, ti manda i codici di accesso per SMS?',
    help: 'Banca, app di investimento, exchange di crypto. I codici via SMS sono i più facili da rubare per i criminali.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No' },
      unsure: { label: 'Non lo so' },
    },
  },
  updates: {
    title: 'Il tuo telefono e il tuo computer installano gli aggiornamenti da soli?',
    help: 'Gli aggiornamenti chiudono falle di sicurezza che i criminali conoscono già. I telefoni di solito si aggiornano da soli; i computer spesso aspettano un tuo clic.',
    options: {
      yes: { label: 'Sì, tutti i miei dispositivi', hint: 'Scegli questa anche se hai solo un telefono' },
      phone: { label: 'Il telefono sì, il computer no' },
      computer: { label: 'Il computer sì, il telefono no' },
      no: { label: 'Nessuno dei due. Li faccio più tardi o non li faccio' },
      unsure: { label: 'Non lo so' },
    },
  },
  device_backup: {
    title: 'Se domani il telefono si rompesse o lo perdessi, avresti ancora le tue foto e i tuoi file?',
    help: 'Un backup è una seconda copia che si salva da sola, per esempio online o su un computer.',
    options: {
      yes: { label: 'Sì, tutto viene copiato in automatico' },
      partial: { label: 'Alcune cose, ma non tutto' },
      no: { label: 'No, esistono solo sul telefono' },
      unsure: { label: 'Non lo so' },
    },
  },
  past_incidents: {
    title: 'Ti è mai successa una di queste cose?',
    help: 'Chi è stato colpito una volta ha più probabilità di essere preso di mira di nuovo.',
    options: {
      phished: { label: 'Sono caduto in una truffa o in un messaggio falso' },
      simswap: { label: 'Qualcuno si è impossessato del mio numero di telefono', hint: 'Si chiama SIM swap' },
      hacked: { label: 'Qualcuno è entrato in un mio account' },
      breach: { label: 'A un’azienda di cui sono cliente hanno rubato o diffuso i miei dati', hint: 'Si chiama violazione di dati' },
      stolen: { label: 'Mi hanno rubato il telefono, il computer o il portafoglio' },
      nothing: { label: 'No, nessuna di queste' },
    },
  },
  incident_recent: {
    title: 'Quali di queste cose sono successe negli ultimi 30 giorni?',
    help: 'Se è successo di recente, il tuo piano mette in cima dei passi urgenti. Anche gli episodi più vecchi contano comunque per i tuoi rischi.',
    options: {
      phished: { label: 'Sono caduto in una truffa o in un messaggio falso' },
      hacked: { label: 'Qualcuno è entrato in un mio account' },
      stolen: { label: 'Mi hanno rubato il telefono, il computer o il portafoglio' },
      none: { label: 'Nessuna, è successo più tempo fa' },
    },
  },
  family: {
    title: 'Se ti succedesse qualcosa, qualcun altro avrebbe bisogno di arrivare ai tuoi soldi o ai tuoi account?',
    help: 'Per esempio il partner, i figli o altri familiari.',
    options: {
      no: { label: 'No, solo io' },
      yes: { label: 'Sì, qualcuno sì' },
    },
  },
  travel: {
    title: 'Quante volte all’anno viaggi all’estero?',
    help: 'Conta ogni viaggio all’estero, per lavoro o per vacanza. I controlli alla frontiera e le reti Wi-Fi sconosciute mettono più a rischio i tuoi dispositivi.',
    options: {
      no: { label: 'Mai, o una o due volte all’anno' },
      often: { label: 'Tre volte all’anno o più' },
    },
  },
  public_profile: {
    title: 'Altre persone sanno che hai crypto o molti soldi?',
    help: 'Per esempio da post online, da un nickname che la gente conosce, da interventi a eventi o perché hai un’azienda.',
    options: {
      no: { label: 'No, lo tengo per me' },
      somewhat: { label: 'Lo sanno in pochi', hint: 'Amici, famiglia, qualche post online ogni tanto' },
      yes: { label: 'Sì, è pubblico', hint: 'Ne scrivo online o sono conosciuto per questo' },
    },
  },
  at_risk: {
    title: 'Il tuo lavoro o il tuo attivismo potrebbe fare di te un bersaglio?',
    help: 'Per esempio giornalisti, attivisti, chi difende i diritti umani e dirigenti molto conosciuti.',
    options: {
      no: { label: 'No' },
      yes: { label: 'Sì' },
    },
  },
  money_accounts: {
    title: 'Quali di questi hai?',
    help: 'Seleziona tutto quello che hai. Le prossime domande dipendono dalla tua risposta.',
    options: {
      bank: { label: 'Un conto in banca o di risparmio' },
      broker: { label: 'Investimenti: azioni, fondi, ETF', hint: 'In un’app di trading o presso un broker' },
      retirement: { label: 'Un fondo pensione o un piano previdenziale', hint: '401(k), IRA, fondo pensione aziendale' },
      crypto: { label: 'Crypto: Bitcoin, Ethereum o altre monete', hint: 'Su un exchange, in un’app o su un dispositivo' },
      none: { label: 'Nessuno di questi' },
    },
  },
  invest_size: {
    title: 'Più o meno, quanto hai in tutto tra conti in banca e investimenti?',
    help: 'Non contare le crypto: te le chiediamo dopo. Va bene una stima a occhio. Lo vedi solo tu.',
    options: {
      small: { label: 'Meno di 10.000 €' },
      medium: { label: 'Da 10.000 a 100.000 €' },
      large: { label: 'Più di 100.000 €' },
    },
  },
  money_mfa: {
    title: 'Per entrare nel tuo conto più importante, cosa ti serve oltre alla password?',
    help: 'Pensa al conto in banca o di investimento che ti dispiacerebbe di più perdere. Seleziona tutto quello che usi.',
    options: {
      none: { label: 'Nient’altro, solo la password' },
      sms: { label: 'Un codice che arriva per SMS' },
      app: { label: 'Un codice da un’app sul telefono', hint: 'Si chiama app di autenticazione, oppure un codice dall’app della mia banca' },
      push: { label: 'Confermo l’accesso nell’app della mia banca', hint: 'Un avviso mi chiede «Sei tu?»' },
      key: { label: 'L’impronta, il viso o una chiave di sicurezza', hint: 'Si chiama passkey: Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Non lo so' },
    },
  },
  money_alerts: {
    title: 'Ricevi subito un messaggio quando dei soldi escono dal tuo conto?',
    help: 'Una notifica, un SMS o un’email per ogni pagamento, bonifico o nuovo accesso.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No' },
      unsure: { label: 'Non lo so' },
    },
  },
  worries: {
    title: 'Cosa ti preoccupa di più?',
    help: 'Seleziona tutto quello che ti preoccupa, oppure «Non lo so». Confrontiamo le tue preoccupazioni con ciò che succede davvero alle persone.',
    options: {
      scams: { label: 'Truffe e finte chiamate dell’assistenza' },
      hackers: { label: 'Qualcuno che entra nei miei account' },
      banktakeover: { label: 'Qualcuno che svuota il mio conto in banca o i miei investimenti' },
      investscam: { label: 'Finti investimenti e finti consulenti' },
      identity: { label: 'Qualcuno che si spaccia per me', hint: 'Furto d’identità' },
      simswap: { label: 'Qualcuno che si impossessa del mio numero di telefono', hint: 'SIM swap' },
      malware: { label: 'Un virus sul telefono o sul computer' },
      theft: { label: 'Il furto dei miei dispositivi o dei miei backup' },
      violence: { label: 'Essere minacciato o rapinato di persona' },
      losing: { label: 'Restare chiuso fuori dai miei account o dalle mie crypto' },
      dataloss: { label: 'Perdere le mie foto e i miei file' },
      vendor: { label: 'Il fallimento dell’azienda del mio wallet di crypto' },
      privacy: { label: 'Che la gente scopra cosa possiedo' },
      unsure: { label: 'Non lo so, mostrami cosa conta' },
    },
  },
  crypto_holdings: {
    title: 'Più o meno, quante crypto hai?',
    help: 'Va bene una stima a occhio. Lo vedi solo tu.',
    options: {
      none: { label: 'Nessuna' },
      small: { label: 'Meno di 1.000 €', hint: 'Spiccioli' },
      medium: { label: 'Da 1.000 a 50.000 €', hint: 'Risparmi importanti' },
      large: { label: 'Più di 50.000 €', hint: 'Soldi che ti cambiano la vita' },
    },
  },
  crypto_where: {
    title: 'Dove sono le tue crypto?',
    help: 'Seleziona tutti i posti che usi. Su un exchange, è un’azienda a tenere le crypto per te. In un’app wallet o su un hardware wallet, le tieni tu.',
    options: {
      exchange: { label: 'Presso un’azienda, su un exchange o un’app di trading', hint: 'Entro con email e password: Coinbase, Binance, Kraken…' },
      hot: { label: 'In un’app wallet sul telefono o sul computer', hint: 'Si chiama hot wallet: MetaMask, Trust Wallet, Phantom…' },
      cold: { label: 'Su un hardware wallet', hint: 'Un piccolo dispositivo a parte, detto cold wallet: Trezor, Ledger…' },
      unsure: { label: 'Non lo so' },
    },
  },
  backup: {
    title: 'Dove tieni le tue parole di recupero?',
    help: 'Le parole di recupero sono le 12-24 parole che il wallet ti ha mostrato quando l’hai configurato (dette anche frase di recupero o seed phrase). Con quelle riottieni le tue crypto se perdi il telefono o il dispositivo. Seleziona tutti i posti in cui ne esiste una copia.',
    options: {
      'paper-one': { label: 'Su un solo foglio di carta' },
      multi: { label: 'Più di una copia, in posti diversi' },
      metal: { label: 'Punzonate o incise nel metallo', hint: 'Una piastra o una capsula d’acciaio' },
      digital: { label: 'In una foto o in uno screenshot', hint: 'Sul telefono o sul computer' },
      cloud: { label: 'In uno spazio online, in un’app di note o in un’email', hint: 'iCloud, Google Drive, Dropbox, Note…' },
      pm: { label: 'Nel mio gestore di password', hint: 'Bitwarden, 1Password…' },
      none: { label: 'Da nessuna parte, non ne ho una copia' },
      unsure: { label: 'Non lo so' },
    },
  },
  seed_handling: {
    title: 'Hai mai scritto le tue parole di recupero su un telefono, un computer o un sito web?',
    help: 'Le parole di recupero sono le 12-24 parole di quando hai configurato il wallet. Chiunque le veda può prendersi le tue crypto: per questo non vanno mai digitate, fotografate o inviate da nessuna parte.',
    options: {
      never: { label: 'No, mai' },
      typed: { label: 'Sì, almeno una volta' },
      unsure: { label: 'Non lo so' },
    },
  },
  seed_where: {
    title: 'Dove le hai scritte?',
    help: 'Seleziona tutti i posti che corrispondono. Se non sai con certezza di averle mai digitate, seleziona dove potrebbe essere successo. Configurare un’app wallet con le sue parole è normale. Scriverle in qualsiasi altro posto non lo è.',
    options: {
      'hot-app': { label: 'Nell’app wallet a cui appartengono quelle parole', hint: 'Per configurare o ripristinare un’app wallet: MetaMask, Trust Wallet, Phantom…' },
      'hw-device': { label: 'Le parole del mio hardware wallet, su un telefono o un computer', hint: 'Per esempio per «importarlo» o «sincronizzarlo» in un’app' },
      site: { label: 'In un sito web, un modulo o una chat', hint: 'Anche una chat di «assistenza», un’email o una finestra pop-up' },
      shared: { label: 'Le ho date o inviate a qualcuno', hint: 'Anche a un «addetto dell’assistenza» o a qualcuno che mi aiutava' },
      unsure: { label: 'Non lo so' },
    },
  },
  verify: {
    title: 'Prima di inviare crypto, dove controlli l’indirizzo?',
    help: 'L’indirizzo è il lungo codice che dice dove vanno le tue crypto. Un virus può cambiarlo sul tuo schermo senza che tu te ne accorga.',
    options: {
      device: { label: 'Sullo schermo del mio hardware wallet' },
      computer: { label: 'Sullo schermo del telefono o del computer' },
      skip: { label: 'In realtà non lo controllo' },
      na: { label: 'Non invio mai crypto' },
    },
  },
  passphrase: {
    title: 'Hai aggiunto una passphrase al tuo hardware wallet?',
    help: 'Una passphrase è una parola segreta in più, scelta da te, che si aggiunge alle parole di recupero (a volte detta «25ª parola»). Non è il PIN.',
    options: {
      yes: { label: 'Sì' },
      no: { label: 'No' },
      unknown: { label: 'Non so cosa sia' },
    },
  },
}
