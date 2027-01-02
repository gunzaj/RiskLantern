import type { RecText } from '../../content'
import { authAppLearn, authAppLookFor, authAppTools } from './recs-shared'

export const recs1: Record<string, RecText> = {
  'password-manager': {
    title: 'Inizia a usare un gestore di password',
    time: 'un’ora o due',
    need: 'Carta e penna, il telefono e il computer, e un’ora o due. Non provare a spostare tutto in una volta.',
    warning:
      'Scrivi su carta la password principale prima di digitarla da qualsiasi parte. La maggior parte dei gestori non può reimpostarla per te, ed è fatto apposta.',
    toolsTitle: 'Scegli un gestore di password',
    learn: [
      {
        q: 'Cos’è un gestore di password?',
        a: 'Una cassaforte cifrata che crea e ricorda una password lunga e diversa per ogni sito. Tu ricordi una sola password «principale» robusta; l’app fa il resto e compila gli accessi al posto tuo.',
      },
      {
        q: 'Mettere tutto in un posto solo non è rischioso?',
        a: 'La cassaforte è cifrata, quindi una copia rubata è illeggibile senza la tua password principale. Riutilizzare una sola password su tanti siti è un rischio molto più grande.',
      },
      {
        q: 'E se dimentico la password principale?',
        a: 'La maggior parte dei gestori non può recuperarla, ed è proprio questo che tiene al sicuro la cassaforte. Per questo la scrivi su carta e la conservi in un posto sicuro a casa.',
      },
    ],
    lookFor: [
      'Open source, oppure con audit di sicurezza indipendenti dai risultati pubblicati.',
      '«Zero-knowledge»: nemmeno l’azienda può leggere cosa c’è nella tua cassaforte.',
      'Funziona sia sul telefono sia sul computer, con compilazione automatica nel browser.',
      'Installato dal sito ufficiale o dall’app store del telefono, mai da una pubblicità o da un risultato di ricerca.',
    ],
    why: 'Le password riutilizzate sono il modo in cui un solo database trapelato diventa dieci account violati. Un gestore crea e ricorda una password unica per ogni sito, e la sua compilazione automatica si rifiuta di funzionare su domini fasulli che imitano quelli veri: è quindi anche uno strumento contro il phishing. Ti avviso: il passaggio richiede un vero impegno. Calcola un’ora o due per installarlo, cambiare le password principali e prendere confidenza con la compilazione automatica.',
    steps: [
      'Scegline uno: Bitwarden, Proton Pass, 1Password o Heylogin.',
      'Installa l’estensione del browser e l’app sul telefono, e crea la tua cassaforte.',
      'Cambia prima la password della tua email, poi quelle di banche ed exchange.',
      'D’ora in poi lascia che sia il gestore a generare password lunghe e casuali.',
      'Nella prossima settimana aggiungi gli account man mano che li usi, invece di farlo tutto in una volta.',
    ],
    subtasks: [
      'Apri il sito del gestore che hai scelto (strumenti qui sopra).',
      'Crea un account. Scrivi su carta la password principale prima di digitarla da qualsiasi parte.',
      'Installa l’estensione del browser e accedi una volta.',
      'Installa l’app sul telefono e accedi.',
      'Usa il generatore integrato per creare una nuova password per il tuo account email, poi cambiala sul sito della tua email.',
      'Fai lo stesso per la tua banca.',
      'Fai lo stesso per gli eventuali account di exchange o broker.',
      'Per la prossima settimana: ogni volta che accedi a qualcos’altro, salvalo nel gestore invece che nel browser.',
    ],
    tools: [
      {
        tags: ['Piano gratuito', 'Open source', 'Tutti i dispositivi'],
        note: 'Open source, e il piano gratuito basta alla maggior parte delle persone. Una buona prima scelta.',
      },
      {
        tags: ['Piano gratuito', 'Open source', 'Tutti i dispositivi'],
        note: 'Dall’azienda attenta alla privacy che ha creato Proton Mail. Include alias email, quindi è anche uno strumento per la riservatezza.',
      },
      {
        tags: ['A pagamento', 'Curato', 'Tutti i dispositivi'],
        note: 'Spesso il più facile con cui iniziare. A pagamento e non open source.',
      },
      {
        tags: ['Approccio diverso', 'Non open source'],
        note: 'Ha un approccio diverso: approvi gli accessi dal telefono invece di digitare una password principale. Prima configura un dispositivo di backup o una chiave di recupero.',
      },
    ],
  },
  'mfa-email': {
    title: 'Metti un secondo lucchetto alla tua casella email',
    time: '~10 minuti',
    need: 'Il telefono, l’accesso all’email che usi ogni giorno, e carta e penna per i codici di backup.',
    warning:
      'Scrivi su carta i codici di backup prima di finire. Se perdi il telefono e non hai i codici, puoi restare chiuso fuori dalla tua stessa email.',
    toolsTitle: 'Scegli un’app di autenticazione',
    learn: [authAppLearn.what, authAppLearn.sms],
    lookFor: authAppLookFor,
    why: 'La tua casella di posta è la chiave di tutta la tua vita: chi la controlla può reimpostare banca, exchange e gestore di password. Un’app di autenticazione aggiunge un codice che vive sul tuo telefono, non in messaggi che un attaccante può intercettare.',
    steps: [
      'Apri le impostazioni di sicurezza del tuo provider di posta.',
      'Attiva la verifica in due passaggi con un’app di autenticazione (Proton Authenticator, Aegis o 2FAS; non via SMS).',
      'Conserva i codici di backup in un posto sicuro. Su carta, non in screenshot.',
    ],
    subtasks: [
      'Apri il tuo provider di posta e accedi (Gmail, Outlook, Proton, quello che usi).',
      'Vai nelle impostazioni di sicurezza e cerca «verifica in due passaggi» o «autenticazione a due fattori».',
      'Scegli «app di autenticazione» come metodo, non l’SMS.',
      'Installa sul telefono una delle app di autenticazione qui sopra.',
      'Inquadra con l’app di autenticazione il codice QR che ti mostra il provider.',
      'Riscrivi nella pagina del provider il codice di 6 cifre mostrato dall’app per confermare.',
      'Scarica o scrivi i codici di backup e conservali su carta, non come screenshot.',
      'Provalo: esci dalla tua email, rientra e inserisci un codice dell’app.',
    ],
    tools: [...authAppTools, {}],
  },
  passkeys: {
    title: 'Passa alle passkey per gli accessi importanti',
    time: '~30 minuti',
    need: 'Il telefono o il computer con sblocco tramite impronta, volto o PIN, e gli accessi alla tua email e alla banca.',
    learn: [
      {
        q: 'Cos’è una passkey?',
        a: 'Un accesso salvato sul tuo dispositivo e sbloccato con impronta, volto o PIN. Funziona solo sul sito vero, quindi un sito falso non può rubarlo. Usane una ovunque un sito la offra.',
      },
      {
        q: 'E se perdo il dispositivo?',
        a: 'Per questo, per ora, tieni la vecchia password come riserva. Molti gestori di password e account del telefono possono anche rendere disponibili le passkey su un dispositivo nuovo.',
      },
    ],
    why: 'Le passkey sono legate crittograficamente al sito vero, quindi un sito falso non può letteralmente completare l’accesso. Sono la difesa più forte tra quelle ampiamente disponibili contro il phishing, più di qualsiasi codice che puoi digitare.',
    steps: [
      'Controlla nelle impostazioni di sicurezza dei tuoi account principali se c’è «passkey» o «accesso con Face ID / impronta».',
      'Registra una passkey sugli account che la offrono. Parti da email e conti con i tuoi soldi.',
      'Tieni la vecchia password come riserva: la passkey diventa solo la tua prima porta.',
    ],
    subtasks: [
      'Apri le impostazioni di sicurezza del tuo account email principale.',
      'Cerca «passkey», «chiavi di accesso» o «accedi con impronta/volto».',
      'Se c’è, registra una passkey e segui le istruzioni (il telefono o il computer ti chiede impronta, volto o PIN).',
      'Ripeti per il tuo conto in banca.',
      'Ripeti per gli eventuali exchange o broker.',
      'Provane una: esci, poi rientra usando la passkey.',
      'Per ora lascia attiva la vecchia password come riserva.',
    ],
    tools: [{}],
  },
  'kill-sms-2fa': {
    title: "Smetti di affidarti ai codici via SMS",
    time: '~15 minuti',
    need: 'Il telefono con un’app di autenticazione installata, più carta e penna.',
    warning:
      'Aggiungi prima il nuovo metodo, poi disattiva gli SMS. Non spegnere mai gli SMS prima che il sostituto funzioni, o rischi di chiuderti fuori.',
    toolsTitle: 'Scegli un’app di autenticazione',
    learn: [authAppLearn.what, authAppLearn.sms, {
      q: authAppLearn.passkey.q,
      a: 'Un accesso salvato sul tuo dispositivo e sbloccato con impronta, volto o PIN. Funziona solo sul sito vero, quindi un sito falso non può rubarlo. Usane una ovunque un sito la offra.',
    }],
    lookFor: authAppLookFor,
    why: 'I codici via SMS cadono in due modi: i SIM swap (un attaccante prende il controllo del tuo numero) e i relay di phishing in tempo reale. Qualsiasi app di autenticazione o passkey batte qualunque configurazione con SMS. È la correzione più efficace in assoluto contro il SIM swap.',
    steps: [
      'Elenca dove gli SMS sono il tuo secondo fattore o il metodo di recupero: banca, exchange, email.',
      'Sostituiscili con un’app di autenticazione (Proton Authenticator, Aegis, 2FAS) o con una passkey ovunque siano offerte.',
      'Dove non esiste niente di meglio, se possibile togli il numero di telefono come opzione di recupero.',
    ],
    subtasks: [
      'Prendi un foglio e scrivi ogni account per cui ricevi codici via SMS.',
      'Apri il primo account dell’elenco e vai nelle sue impostazioni di sicurezza.',
      'Aggiungi un’app di autenticazione o una passkey come secondo fattore.',
      'Disattiva l’opzione dei messaggi di testo (SMS) per quell’account.',
      'Se il sito indica il tuo numero di telefono come metodo di recupero, toglilo.',
      'Cancella l’account dall’elenco e ripeti con il successivo.',
    ],
    tools: authAppTools,
  },
  'carrier-pin': {
    title: "Proteggi il tuo numero con un PIN presso il tuo operatore",
    time: '~10 minuti',
    need: 'L’app o il numero dell’assistenza clienti del tuo operatore, e il tuo accesso all’account o un documento.',
    learn: [
      {
        q: 'Cos’è un SIM swap?',
        a: 'Un truffatore convince la tua compagnia telefonica a spostare il tuo numero su una SIM che ha lui. Poi riceve le tue chiamate e i tuoi SMS, compresi i codici di accesso. Un PIN per la portabilità del numero fa sì che l’operatore chieda prima un segreto che conosci solo tu.',
      },
      {
        q: 'Chi è il mio «operatore»?',
        a: 'L’azienda che ti fattura la linea telefonica (per esempio Vodafone, TIM, WindTre). Se non sei sicuro, guarda l’ultima fattura o le impostazioni del telefono.',
      },
      { q: 'E il PIN della SIM stessa?', a: 'È un blocco diverso, e vale la pena avere anche questo. Un PIN della SIM impedisce a un ladro di mettere la tua SIM in un altro telefono per ricevere le tue chiamate e i tuoi codici. Si attiva nelle impostazioni del telefono, alla voce «Blocco SIM» o «PIN della SIM». Prima annota il PIN: dopo tre tentativi sbagliati la SIM si blocca, e solo il tuo operatore può sbloccarla.' },
    ],
    why: 'Un PIN dell’operatore (o un blocco della portabilità) rende molto più difficile per un truffatore spostare il tuo numero sulla sua SIM, il meccanismo alla base degli attacchi di SIM swap. Bastano cinque minuti: una telefonata o un’impostazione nell’app.',
    steps: [
      'Cerca «[il tuo operatore] PIN portabilità» o «blocco del numero».',
      'Imposta un PIN robusto tramite l’app o il servizio clienti.',
      'Chiedi di annotare sull’account una segnalazione contro i tentativi di ingegneria sociale.',
    ],
    subtasks: [
      'Scopri quale operatore telefonico usi (guarda la fattura o le impostazioni del telefono).',
      'Cerca sul web «[nome dell’operatore] PIN portabilità» o «[nome dell’operatore] blocco del numero».',
      'Imposta il PIN nell’app dell’operatore, oppure chiama l’assistenza e chiedilo.',
      'Scegli un numero casuale, non una data di nascita, e salvalo nel tuo gestore di password.',
      'Già che hai l’operatore in linea (o in chat): chiedi di aggiungere una nota per cui le modifiche all’account richiedono un documento d’identità.',
    ],
  },
  'breach-check': {
    title: 'Controlla quali delle tue password sono già trapelate',
    time: '~10 minuti',
    need: 'I tuoi indirizzi email e qualche minuto per leggere i risultati.',
    learn: [
      {
        q: 'Cosa vuol dire «violato»?',
        a: 'Un sito che usavi è stato hackerato e un elenco dei dati dei suoi utenti è trapelato. Non significa che qualcuno sia entrato nel tuo account, solo che la vecchia password potrebbe essere nota ai criminali.',
      },
      {
        q: 'È sicuro scrivere la mia email su quel sito?',
        a: 'Il controllo richiede solo il tuo indirizzo email, mai una password. Non scrivere mai una password vera in nessun sito di controllo delle violazioni.',
      },
    ],
    why: 'Miliardi di credenziali di violazioni passate circolano liberamente. Sapere quali delle tue email e password sono esposte ti dice esattamente quali account sistemare per primi.',
    steps: [
      'Vai su haveibeenpwned.com e controlla i tuoi indirizzi email principali.',
      'Per ogni account violato: cambia la password (unica, generata) e attiva l’autenticazione a più fattori con un’app.',
    ],
    subtasks: [
      'Apri haveibeenpwned.com.',
      'Scrivi il tuo indirizzo email personale principale nella casella di ricerca e premi «Check».',
      'Leggi l’elenco: ogni riga è una violazione in cui sono comparsi i tuoi dati.',
      'Ripeti il controllo per ogni altro indirizzo email che usi attivamente.',
      'Per ogni sito violato ancora attivo nei risultati: accedi e cambia quella password con una nuova e unica.',
      'Già che ci sei, passa l’autenticazione a due fattori di quel sito a un’app di autenticazione, se la offre.',
    ],
    tools: [{}],
  },
  'separate-inbox': {
    title: 'Dai ai conti con i tuoi soldi un indirizzo email tutto loro',
    time: 'circa un’ora',
    why: 'La tua email di tutti i giorni è in liste di marketing, in archivi di dati violati e nota ai conoscenti. Un indirizzo separato, mai condiviso, per banca ed exchange lo toglie dalle liste degli spammer e spezza il legame tra la tua identità e il tuo denaro.',
    steps: [
      'Crea un nuovo indirizzo da usare solo per i conti finanziari. Un provider orientato alla privacy come Proton Mail o Tuta funziona bene.',
      'Sposta lì la tua banca, l’exchange e il gestore di password.',
      'Non usarlo mai per iscrizioni, newsletter o social.',
    ],
    subtasks: [
      'Scegli un provider (Proton Mail o Tuta tra gli strumenti qui sopra).',
      'Crea il nuovo account. Scegli un indirizzo che non hai mai usato altrove.',
      'Annota il nuovo indirizzo e la sua password (nel gestore di password, se ne hai uno).',
      'Accedi alla tua banca e cambia l’email dell’account con il nuovo indirizzo.',
      'Ripeti per gli eventuali exchange o broker.',
      'Se il tuo gestore di password ha un’email di recupero, impostala su questo indirizzo.',
      'Regola per il futuro: non dare mai questo indirizzo a negozi, newsletter o social.',
    ],
    toolsTitle: "Scegli un provider email",
    tools: [
      { tags: ["Piano gratuito", "Svizzera"], note: "Gratis per iniziare e facile da usare, di un’azienda svizzera che si occupa di privacy. Una buona prima scelta." },
      { tags: ["Piano gratuito", "Germania"], note: "Gratis per iniziare, dalla Germania. Cifra la posta, il calendario e i contatti." },
      { tags: ["A pagamento", "Paesi Bassi"], note: "Un provider a pagamento dei Paesi Bassi. Ti permette di creare indirizzi aggiuntivi per le registrazioni." },
      { tags: ["A pagamento", "Germania"], note: "Un provider a pagamento ed economico dalla Germania, attivo da molti anni." },
      { tags: ["A pagamento", "Germania"], note: "Circa un euro al mese, dalla Germania. Niente pubblicità e niente tracciamento." },
    ],
  },
  'email-alias': {
    title: 'Usa alias email per le nuove iscrizioni',
    time: '~15 minuti',
    why: 'Gli alias (Addy.io, SimpleLogin, «Nascondi la mia email» di Apple) inoltrano alla tua vera casella ma tengono il tuo vero indirizzo fuori dai database. Quando un alias viene inondato di spam o violato, sai esattamente chi lo ha fatto trapelare e puoi spegnerlo.',
    steps: [
      'Attiva «Nascondi la mia email» (Apple) oppure installa Addy.io o SimpleLogin.',
      'Usa un alias nuovo per ogni nuova iscrizione.',
      'Tieni il tuo indirizzo principale, noioso e ben difeso, per banca e famiglia.',
    ],
    subtasks: [
      'Scegli un servizio tra gli strumenti qui sopra (oppure usa Impostazioni → [il tuo nome] → iCloud → Nascondi la mia email su iPhone).',
      'Crea l’account e consenti l’inoltro alla tua casella abituale.',
      'Installa l’estensione del browser se il servizio ne offre una.',
      'La prossima volta che un sito chiede un indirizzo email: genera un nuovo alias invece di scrivere quello vero.',
      'Dagli un’etichetta tipo «nomenegozio-data» così ricordi per chi era.',
      'Quando un alias comincia a ricevere spam, spegni solo quell’alias. Tutto il resto continua a funzionare.',
    ],
    toolsTitle: "Scegli un servizio di alias",
    tools: [
      { tags: ["Piano gratuito", "Open source"], note: "Open source, dell’azienda dietro Proton Mail. Gratis per iniziare. Una buona prima scelta." },
      { tags: ["Piano gratuito", "Open source"], note: "Open source, con un piano gratuito generoso." },
      { tags: ["Gratis"], note: "Gratis e il più semplice da configurare. Rimuove anche i tracker dalle email che ricevi." },
      { tags: ["Piano gratuito"], note: "Di Mozilla, i creatori di Firefox. Il piano gratuito copre una manciata di alias." },
    ],
    builtIn: [{ name: "Nascondi la mia email (iPhone, Mac)", note: "Integrato nei dispositivi Apple se paghi iCloud+. Impostazioni → [il tuo nome] → iCloud → Nascondi la mia email.", tags: ["Integrato"] }],
  },
  'updates-on': {
    title: 'Attiva gli aggiornamenti automatici ovunque',
    time: '~10 minuti',
    need: 'Il telefono e il computer. Alcuni aggiornamenti richiedono qualche minuto, quindi tieni a portata di mano un caricabatterie.',
    learn: [
      {
        q: 'Perché gli aggiornamenti contano tanto?',
        a: 'I produttori di software correggono le falle di sicurezza negli aggiornamenti, e i criminali leggono quelle correzioni per capire cosa attaccare. Più aspetti, più falle note lasci aperte.',
      },
      {
        q: 'Quali dispositivi contano?',
        a: 'Tutto ciò da cui accedi o fai operazioni bancarie: telefono, computer e browser. Se un dispositivo non riceve più alcun aggiornamento, smetti di usarlo per i soldi.',
      },
    ],
    why: 'La maggior parte degli attacchi riusciti sfrutta falle note che erano state corrette mesi prima. Gli aggiornamenti automatici sono una delle abitudini di sicurezza più efficaci che esistano. Li imposti una volta e ti proteggono per sempre.',
    steps: [
      'Telefono: Impostazioni → Generali → Aggiornamento software → Aggiornamenti automatici.',
      'Computer: attiva gli aggiornamenti automatici del sistema operativo e del browser.',
      'Metti da parte i dispositivi che non ricevono più aggiornamenti, soprattutto quelli da cui fai operazioni bancarie o di trading.',
    ],
    subtasks: [
      'Sul telefono: apri Impostazioni e cerca «aggiornamento software».',
      'Attiva gli aggiornamenti automatici del sistema operativo.',
      'Nella stessa schermata (o nelle impostazioni dell’app store): attiva gli aggiornamenti automatici delle app.',
      'Sul computer (Mac): Impostazioni di Sistema → Generali → Aggiornamento Software → attiva gli aggiornamenti automatici.',
      'Sul computer (Windows): Impostazioni → Windows Update → attiva l’opzione per ricevere gli aggiornamenti più recenti non appena sono disponibili.',
      'D’ora in poi: riavvia quando il dispositivo te lo chiede, invece di cliccare «ricordamelo più tardi».',
    ],
  },
  'official-apps': {
    title: 'Installa app solo dagli store ufficiali',
    time: '~20 minuti',
    why: 'Le finte app di banca e di wallet e i malware «per la produttività» arrivano di solito da download diretti, pubblicità e store di terze parti. Gli store ufficiali non sono perfetti, ma filtrano gran parte dei malware comuni.',
    steps: [
      'Disinstalla tutto ciò che hai installato da fonti esterne o che non ricordi di aver installato.',
      'Scarica le app di banca, di investimento e di wallet solo dal link sul sito ufficiale dell’azienda.',
      'Passa in rassegna le estensioni del browser. Rimuovi tutto ciò che non usi attivamente.',
    ],
    subtasks: [
      'Apri l’elenco delle app del telefono e scorrilo con calma.',
      'Elimina tutto ciò che non ricordi di aver installato, e tutto ciò che hai installato da fonti esterne (fuori dallo store ufficiale).',
      'Nel browser: apri il menu delle estensioni e rimuovi ogni estensione che non usi attivamente.',
      'Se hai rimosso un’app di banca, di investimento o di wallet che ti serve davvero: reinstallala da un link del sito ufficiale dell’azienda.',
      'Salva tra i preferiti quei siti ufficiali. D’ora in poi raggiungili tramite i preferiti, mai da risultati di ricerca o pubblicità.',
    ],
  },
  'screen-lock': {
    title: "Controlla che i tuoi dispositivi si blocchino e si possano cancellare a distanza",
    time: '~10 minuti',
    why: 'Un telefono rubato e sbloccato è un kit per rubare account: email, app di autenticazione, sessioni salvate. I telefoni moderni rendono questa protezione quasi gratuita. Basta attivarla.',
    steps: [
      'PIN di 6 cifre o più, oppure blocco biometrico, su telefoni e portatili.',
      'Attiva «Dov’è» (Apple) / «Trova il mio dispositivo» (Google) e la cancellazione da remoto.',
      'Imposta i dispositivi perché si blocchino in fretta quando sono inattivi.',
    ],
    subtasks: [
      'Sul telefono: Impostazioni → cerca «blocco schermo» o «codice».',
      'Imposta un PIN di 6 cifre o più, oppure attiva lo sblocco con impronta/volto con un PIN di riserva.',
      'Imposta il blocco automatico dello schermo dopo al massimo 1 minuto.',
      'Attiva «Dov’è» (iPhone: Impostazioni → [il tuo nome] → Dov’è) o «Trova il mio dispositivo» (Android).',
      'Controlla che la cancellazione da remoto sia disponibile per quel dispositivo (lo è, una volta attivato «Dov’è»).',
      'Portatile: impostalo per richiedere la password subito dopo la sospensione o il salvaschermo.',
      'Portatile: attiva FileVault (Mac) o BitLocker (Windows) e conserva la chiave di recupero offline.',
    ],
  },
  'lockdown-mode': {
    title: "Metti il telefono nella modalità di sicurezza più rigida",
    time: '~15 minuti',
    why: 'Se hai avversari capaci, la Modalità di isolamento di Apple (Lockdown Mode) disattiva i percorsi d’attacco usati dagli spyware commerciali. È pensata proprio per chi viene preso di mira per ciò che è.',
    steps: [
      'Su iPhone/Mac: Impostazioni → Privacy e sicurezza → Modalità di isolamento (Lockdown Mode).',
      'Leggi prima cosa limita. Scambia un po’ di comodità con una forte protezione.',
      'Per chi usa Android: resta al passo con gli aggiornamenti di sicurezza ed evita fonti di app diverse da Play; valuta un dispositivo separato e pulito per le cose delicate.',
    ],
    subtasks: [
      'Leggi la pagina di assistenza di Apple (strumento qui sopra) così sai cosa smetterà di funzionare: alcuni messaggi, allegati e siti web vengono bloccati.',
      'Su iPhone: Impostazioni → Privacy e sicurezza → Modalità di isolamento (Lockdown Mode).',
      'Scorri in basso, tocca «Attiva modalità di isolamento» (Turn On Lockdown Mode) e conferma. Il telefono si riavvia.',
      'Prova una volta le app di tutti i giorni e annota cosa non funziona; la maggior parte delle persone ci convive.',
      'Alternativa per Android al posto di questo elenco: verifica di avere tutti gli aggiornamenti installati, rimuovi tutte le app non installate dal Play Store e tieni un dispositivo semplice separato per le cose delicate.',
    ],
    tools: [{}],
  },
}
