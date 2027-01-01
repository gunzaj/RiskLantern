import type { RecText } from '../../content'
import { authAppLearn, authAppLookFor, authAppTools, cryptoLearn, newWalletLearn } from './recs-shared'

export const recs2: Record<string, RecText> = {
  'money-mfa': {
    title: "Metti un secondo lucchetto ai tuoi conti",
    time: '~15 minuti per account',
    need: 'Il telefono con un’app di autenticazione, gli accessi a banca e broker, e carta per i codici di backup.',
    toolsTitle: 'Scegli un’app di autenticazione',
    learn: [
      {
        q: 'MFA, 2FA, due passaggi: sono la stessa cosa?',
        a: 'Più o meno. Vogliono dire tutti «una seconda prova oltre alla password». Siti diversi usano nomi diversi per la stessa idea.',
      },
      authAppLearn.what,
      authAppLearn.sms,
      authAppLearn.passkey,
    ],
    lookFor: authAppLookFor,
    why: 'Gli accessi a banca, broker e conto pensione valgono più della tua email, ma la maggior parte delle persone li protegge meno: una password riutilizzata più codici SMS che un attaccante può intercettare. Un’app di autenticazione o una passkey su questi account è la difesa più efficace che esista per i tuoi soldi.',
    steps: [
      'Elenca i conti con i tuoi soldi: banca, broker, pensione.',
      'Per ciascuno, passa il secondo fattore dagli SMS a un’app di autenticazione o a una passkey.',
      'Conserva i codici di backup/recupero su carta, non come screenshot.',
    ],
    subtasks: [
      'Scrivi ogni conto con i tuoi soldi a cui accedi (banca, broker, pensione, portale previdenziale).',
      'Apri il primo e vai nelle sue impostazioni di sicurezza / accesso.',
      'Aggiungi un’app di autenticazione o una passkey come secondo fattore.',
      'Disattiva i codici via messaggio di testo (SMS) per quell’account.',
      'Salva i codici di backup su carta e conservali in un posto sicuro.',
      'Ripeti per ogni altro conto con i tuoi soldi.',
      'Esci e rientra in un account per confermare che il nuovo metodo funziona.',
    ],
    tools: authAppTools,
  },
  'money-alerts': {
    title: 'Attiva gli avvisi per ogni conto con i tuoi soldi',
    time: '~15 minuti',
    need: 'Le app di banca, broker e pensione, con l’accesso fatto sul telefono.',
    learn: [
      {
        q: 'Perché attivare gli avvisi?',
        a: 'La maggior parte dei furti di account si scopre settimane dopo, su un estratto conto. Un avviso immediato ti permette di bloccare il conto quando il danno si può ancora annullare.',
      },
    ],
    why: 'La maggior parte dei furti di account si scopre settimane dopo, da un estratto conto. Gli avvisi push immediati per accessi, bonifici e prelievi fanno di te il tuo stesso ufficio antifrode: vedi l’attacco mentre è ancora reversibile.',
    steps: [
      'In ogni app di banca, broker e pensione, apri notifiche o avvisi.',
      'Attiva gli avvisi per accessi, bonifici, prelievi e nuovi beneficiari.',
      'Scegli push + email, così se un canale non funziona non resti senza avvisi.',
    ],
    subtasks: [
      'Apri l’app della tua banca e trova Avvisi o Notifiche nelle impostazioni.',
      'Attiva gli avvisi per accessi, bonifici, prelievi e nuovi beneficiari.',
      'Attiva sia le notifiche push sia l’email, se offerte.',
      'Ripeti nell’app del tuo broker.',
      'Ripeti nel portale della pensione / previdenza, se offre avvisi.',
      'Fai un bonifico di prova a te stesso oppure usa il pulsante «invia avviso di prova», se c’è.',
    ],
  },
  'credit-freeze': {
    title: "Controlla quali prestiti e conti risultano a tuo nome",
    time: "~20 minuti",
    need: "Un documento d’identità (o lo SPID) e qualche minuto.",
    why: "Con dati rubati, un truffatore può chiedere un prestito o un finanziamento a tuo nome, e tu lo scopri solo quando arrivano i debiti. Una visura gratuita ti mostra quali finanziamenti risultano a tuo nome, così noti quelli che non sono tuoi.",
    steps: [
      "Chiedi la tua visura gratuita alla Centrale dei Rischi della Banca d’Italia e a CRIF.",
      "Controlla ogni riga: riconosci tutti i prestiti, le carte e i finanziamenti?",
      "Se qualcosa non è tuo, contesta subito con la banca o la finanziaria e sporgi denuncia.",
    ],
    subtasks: [
      "Cerca «Centrale dei Rischi Banca d’Italia accesso ai dati» e apri il sito ufficiale.",
      "Richiedi i tuoi dati con lo SPID o con un documento d’identità.",
      "Fai lo stesso sul sito di CRIF, cercando la visura gratuita per i privati.",
      "Leggi i risultati riga per riga e segna tutto ciò che non riconosci.",
      "Se compare qualcosa di sconosciuto: contesta con la società che lo ha segnalato e sporgi denuncia.",
    ],
    learn: [
      { q: "Che cos’è una centrale rischi?", a: "Un archivio che registra i prestiti e i finanziamenti a tuo nome. Le banche lo consultano prima di concederti credito." },
      { q: "Si paga?", a: "No, per i privati la richiesta è gratuita. Diffida dei siti che la fanno al posto tuo a pagamento." },
    ],
  },
  'scam-rules': {
    title: 'Fissa regole personali per spostare il denaro',
    time: '~15 minuti',
    why: 'Le truffe sugli investimenti non sfondano la porta: ti convincono a mandare tu stesso i soldi, spesso dopo giorni di chiacchiere amichevoli. Poche regole decise in anticipo (non avere mai fretta, verificare sempre tramite un secondo canale) bloccano l’intera categoria, perché ogni versione della truffa ha bisogno che tu le salti.',
    steps: [
      'Adotta una regola delle 24 ore per qualsiasi investimento inatteso o bonifico urgente.',
      'Verifica ogni nuovo beneficiario tramite un secondo canale di cui ti fidi.',
      'Decidi fin da ora che non installerai mai software di accesso remoto per l’«assistenza».',
    ],
    subtasks: [
      'Scrivi la tua regola: nessun investimento o bonifico deciso lo stesso giorno in cui è stato proposto.',
      'Scrivi la tua regola di verifica: ogni nuovo destinatario viene confermato tramite un canale separato e fidato (app ufficiale, numero conosciuto, di persona).',
      'Racconta le tue regole a un’altra persona, così può farti da freno.',
      'Elimina o segnala un messaggio sospetto di investimento che hai ricevuto, per fare pratica.',
      'Salva tra i preferiti i siti ufficiali della tua banca e del tuo broker e raggiungili solo dai preferiti, d’ora in poi.',
    ],
  },
  'device-backup': {
    title: 'Fai il backup del telefono e del computer',
    time: '~45 minuti',
    need: 'Il telefono e il computer. Un disco esterno aiuta se fai il backup del computer a casa.',
    toolsTitle: 'Opzioni di backup già integrate',
    learn: [
      {
        q: 'La sincronizzazione nel cloud non è lo stesso di un backup?',
        a: 'No. La sincronizzazione rispecchia ogni modifica, comprese le cancellazioni e i danni di un ransomware. Un backup conserva copie più vecchie a cui puoi tornare.',
      },
      {
        q: 'Di quanto spazio ho bisogno?',
        a: 'Controlla quanto usano telefono e computer (Impostazioni → Spazio di archiviazione; su iPhone: Generali → Spazio iPhone). I piani cloud gratuiti sono piccoli, quindi molti hanno bisogno di un piano a pagamento economico o di un disco esterno.',
      },
    ],
    builtIn: [
      {
        name: 'Backup iCloud (iPhone)',
        note: 'Impostazioni → [il tuo nome] → iCloud → Backup iCloud. Lo spazio gratuito è poco, quindi può servirti un piano a pagamento economico.',
        tags: ['Integrato'],
      },
      {
        name: 'Backup di Google (Android)',
        note: 'Impostazioni → Google → Backup. Copre app, impostazioni e messaggi. Per le foto controlla anche che il backup di Google Foto sia attivo.',
        tags: ['Integrato'],
      },
      {
        name: 'Time Machine (Mac)',
        note: 'Collega un disco esterno, poi segui le istruzioni in Impostazioni di Sistema → Generali → Time Machine.',
        tags: ['Integrato'],
      },
      {
        name: 'Cronologia file / OneDrive (Windows)',
        note: 'Cerca «Cronologia file» o «backup di OneDrive» nelle Impostazioni e attivalo.',
        tags: ['Integrato'],
      },
    ],
    why: 'I telefoni si perdono, vengono rubati e smettono di funzionare; i ransomware bloccano i computer di famiglia ogni giorno. Un backup automatico trasforma un disastro in un pomeriggio di ripristino. È il gemello non-crypto del backup della frase di recupero: noioso, economico e la cosa che più si rimpiange di aver saltato.',
    steps: [
      'Attiva il backup automatico nel cloud per il telefono (iCloud o Google One).',
      'Attiva il backup automatico per il computer (Time Machine, Cronologia file o un disco cloud).',
      'Controlla che foto, documenti ed esportazioni del gestore di password siano inclusi.',
    ],
    subtasks: [
      'Sul telefono: apri le impostazioni del backup e conferma che il backup automatico sia attivo.',
      'Controlla la data dell’ultimo backup riuscito: se è vecchia o manca, eseguine uno adesso.',
      'Sul computer: attiva il backup integrato (Time Machine su Mac, Cronologia file o OneDrive su Windows).',
      'Conferma che la cartella più importante (foto, documenti) sia dentro il backup, non fuori.',
      'Scrivi dove si trova il backup e come lo ripristineresti.',
    ],
  },
  'money-inheritance': {
    title: 'Scrivi come si possono ritrovare i tuoi soldi',
    time: 'circa un’ora',
    need: 'Un documento vuoto o un foglio di carta, e una persona di fiducia in mente.',
    warning:
      'Non scrivere mai password, PIN o numeri di conto completi in questa lettera. Dice solo cosa esiste e chi chiamare.',
    learn: [
      {
        q: 'È sicuro scrivere queste cose?',
        a: 'Sì, perché la lettera non contiene segreti: solo i nomi degli istituti, dove si trovano gli estratti conto e chi deve agire. Chi la trova non può entrare in nulla.',
      },
      {
        q: 'Dove dovrebbe stare la lettera?',
        a: 'In un posto che la tua persona può raggiungere dopo che ti è successo qualcosa: da un avvocato, in una cassaforte di casa o sigillata presso un esecutore testamentario di fiducia. Dille che esiste.',
      },
    ],
    why: 'Senza una mappa, i tuoi eredi ricevono una caccia al tesoro: conti sconosciuti, accessi sconosciuti, consulenti sconosciuti. Una lettera in parole semplici che elenca cosa esiste e chi chiamare, senza alcuna password, è ciò che trasforma dei conti in un’eredità.',
    steps: [
      'Elenca ogni conto di banca, broker e pensione indicando solo il nome dell’istituto.',
      'Indica la tua persona e dove si trova la lettera (avvocato, cassaforte, busta sigillata).',
      'Non scrivere mai password, PIN o numeri di conto completi nella lettera.',
    ],
    subtasks: [
      'Apri un documento vuoto ed elenca ogni istituto con i tuoi soldi per nome (niente accessi, niente numeri).',
      'Annota più o meno dove si trovano gli estratti conto o il recupero degli accessi.',
      'Indica la persona che dovrebbe agire, e una persona di riserva.',
      'Decidi il meccanismo: lettera sigillata presso un avvocato, cassaforte di casa o esecutore testamentario di fiducia.',
      'Conserva la lettera dove verrà trovata e di’ a quella persona che esiste.',
      'Metti un promemoria annuale nel calendario per aggiornarla.',
      'Apri il tuo gestore di password e imposta un accesso di emergenza o un contatto per l’eredità per la persona che hai scelto.',
      'Sul telefono, aggiungi un contatto Eredità digitale (iPhone) o Inactive Account Manager (Google), se disponibile.',
    ],
  },
  'get-hww': {
    title: 'Sposta i tuoi risparmi in crypto su un hardware wallet',
    time: 'una serata, più la consegna',
    need: 'Una serata, carta e penna per le parole di recupero, e un posto sicuro dove tenere quel foglio.',
    warning:
      'La regola d’oro fin dal primo giorno: non scrivere mai le tue parole di recupero su un telefono, un computer o un sito web. Né per l’assistenza, né per un aggiornamento, né per «verificare» il wallet. Chiunque te le chieda è un ladro.',
    learn: [
      cryptoLearn.hardwareWallet,
      cryptoLearn.recoveryWords,
      {
        q: 'Perché comprare solo dal produttore?',
        a: 'Di un dispositivo che qualcuno ha aperto o modificato prima che arrivasse a te non ci si può fidare. Comprandolo direttamente dall’azienda che lo produce eviti questo rischio.',
      },
    ],
    why: 'Su un telefono, su un computer o su un exchange, le tue crypto sono al sicuro solo quanto lo è quel dispositivo o quell’azienda. Un hardware wallet tiene le chiavi segrete dentro un dispositivo a parte che un virus non può raggiungere, nemmeno se il tuo computer è infetto. Per le crypto che tieni tu, è il passo avanti più grande che puoi fare in sicurezza.',
    steps: [
      'Compralo sul sito del produttore. Mai su un marketplace o da un rivenditore.',
      'Configuralo tu come dispositivo nuovo, con parole di recupero del tutto nuove. Non ripristinare mai le tue vecchie parole su questo dispositivo. Se quando arriva le parole sono già compilate, qualcun altro le conosce: rimandalo indietro.',
      'Invia prima una piccola cifra di prova, poi il resto.',
      'Nelle app sul telefono o sul computer tieni solo i soldi da spendere.',
    ],
    subtasks: [
      'Scegli un dispositivo dall’elenco qui sopra e ordinalo sul sito del produttore. Non su Amazon, non su eBay, non da un rivenditore.',
      'Quando arriva la scatola: controlla che la confezione non sia stata aperta.',
      'Collegalo e segui i passaggi di configurazione sullo schermo. Scegli «crea nuovo wallet», non «ripristina».',
      'Se nella scatola c’è un foglio con le parole di recupero già scritte: fermati. Qualcun altro le conosce. Rimanda indietro il dispositivo.',
      'Durante la configurazione il dispositivo ti mostra le parole di recupero. Scrivile a mano su carta. Non fotografarle e non digitarle mai.',
      'Installa l’app del produttore sul computer o sul telefono.',
      'Invia una piccola cifra di prova (diciamo 20 €) al nuovo wallet e controlla che arrivi.',
      'Sposta il resto dei tuoi risparmi. Conserva il vecchio wallet e le sue parole di recupero finché tutto non è arrivato al sicuro, poi elimina ogni copia digitale delle vecchie parole.',
    ],
    toolsTitle: "Scegli un hardware wallet",
    tools: [
      { tags: ["Open source", "Molte crypto"], note: "Open source e pensato per chi inizia, con passaggi chiari sul suo schermo. Una buona prima scelta." },
      { tags: ["Open source", "Molte crypto"], note: "Open source, prodotto in Svizzera, molto semplice da configurare. Esiste anche in versione solo Bitcoin." },
      { tags: ["Open source", "Solo Bitcoin"], note: "Open source e una delle buone opzioni più economiche. Solo per Bitcoin." },
      { tags: ["Open source", "Solo Bitcoin"], note: "Open source, solo per Bitcoin. Funziona senza cavo: comunica con il tuo telefono tramite codici QR." },
    ],
  },
  'verify-device-screen': {
    title: 'Controlla l’indirizzo sullo schermo del tuo hardware wallet',
    time: '~10 minuti',
    learn: [
      {
        q: 'Cos’è un indirizzo?',
        a: 'Il lungo codice di lettere e numeri che dice dove vanno le crypto, come un numero di conto. Se è sbagliato, le crypto vanno a qualcun altro e non si possono far tornare indietro.',
      },
      {
        q: 'Perché controllare sul dispositivo e non sul computer?',
        a: 'Un virus può cambiare quello che ti mostrano il computer o il telefono. Non può cambiare il piccolo schermo dell’hardware wallet: è quello lo schermo di cui fidarti.',
      },
    ],
    why: 'Alcuni virus sostituiscono di nascosto l’indirizzo che hai copiato con quello di un ladro, e il computer ti mostra quello falso come se niente fosse. Lo schermo dell’hardware wallet mostra dove andranno davvero le crypto. Controllare lì blocca questo tipo di furto.',
    steps: [
      'Quando ricevi: fai mostrare l’indirizzo sul dispositivo e confrontalo con quello nell’app.',
      'Quando invii: leggi tutto l’indirizzo e l’importo sullo schermo del dispositivo prima di approvare.',
      'Quando invii a qualcuno di nuovo, manda prima una piccola cifra di prova.',
    ],
    subtasks: [
      'Apri la tua app wallet e scegli «ricevi».',
      'Trova il pulsante che si chiama più o meno «mostra sul dispositivo» o «verifica sul dispositivo».',
      'Confronta l’indirizzo sullo schermo dell’hardware wallet con quello nell’app, carattere per carattere (almeno i primi 6 e gli ultimi 6).',
      'Fallo una volta adesso, per esercizio, così sai dov’è il pulsante.',
      'D’ora in poi, quando invii: leggi sempre TUTTO l’indirizzo e l’importo sullo schermo del dispositivo prima di premere approva.',
      'Per chiunque a cui non hai mai inviato prima: manda prima una piccola cifra di prova e aspetta che arrivi prima di inviarne altre.',
    ],
  },
  'backup-fix': {
    title: 'Fai una copia sicura delle tue parole di recupero',
    time: '~45 minuti',
    learn: [
      cryptoLearn.recoveryWords,
      {
        q: 'Perché non una foto, una nota o il mio gestore di password?',
        a: 'Tutto ciò che sta su un telefono, su un computer o in un account online può essere raggiunto da un virus o da qualcuno che entra in quell’account. In un foglio di carta o in una piastra di metallo nessun hacker può entrare.',
      },
    ],
    why: 'Incendi, acqua e semplici smarrimenti distruggono più crypto di quante ne rubino gli hacker: non serve nessun ladro. E una copia sul telefono, in uno spazio online o in un gestore di password può essere rubata senza che tu te ne accorga. Una sola copia pulita su carta, tenuta in un posto sicuro, risolve entrambi i problemi.',
    steps: [
      'Se esiste una copia in una foto, in una nota, in uno spazio online o in un gestore di password: prima fai una copia su carta, poi elimina tutte quelle digitali.',
      'Scrivi le parole a mano, in modo chiaro e nell’ordine giusto. Confrontale con lo schermo del tuo wallet.',
      'Tieni il foglio in un posto sicuro e lontano dal wallet, per esempio in una cassaforte o a casa di una persona di fiducia.',
      'Non tenere mai le parole su qualcosa che si collega a internet.',
    ],
    subtasks: [
      'Trova un momento e un posto in cui sei da solo. Niente telecamere, e nessuno schermo rivolto verso una finestra.',
      'Prendi il tuo wallet (l’app o l’hardware wallet) e un foglio di carta bianco.',
      'Nelle impostazioni del wallet cerca «backup», «frase di recupero» o «seed phrase» e apri quella voce.',
      'Scrivi le parole a mano, numerate da 1 a 12 o da 1 a 24, in ordine.',
      'Confronta il foglio con lo schermo, parola per parola. Poi controlla un’altra volta.',
      'Metti il foglio in un posto sicuro e lontano dal wallet: un’altra stanza, una cassaforte o da una persona di cui ti fidi.',
      'Se hai mai avuto una copia digitale: elimina le foto, le note e i file online, e svuota anche il cestino.',
    ],
    warning:
      'Chiunque veda queste parole può prendersi le tue crypto. Lavora da solo e metti via tutto subito dopo. Le parole stanno solo su carta o su metallo. Non scriverle mai su un dispositivo o su un sito web: nessuna azienda seria te le chiederà mai.',
  },
  'wallet-migrate': {
    title: 'Sposta le tue crypto in un nuovo wallet con nuove parole di recupero',
    time: 'circa un’ora',
    need: 'Carta e penna, il tuo wallet attuale e un secondo dispositivo da configurare come nuovo wallet.',
    warning:
      'Genera parole di recupero del tutto nuove. Non ripristinare mai quelle vecchie nel nuovo wallet. Conserva le vecchie parole finché tutti i fondi non sono arrivati al sicuro.',
    learn: newWalletLearn,
    why: 'Le parole di recupero che sono state digitate su un telefono o un computer, o che esistono in una foto o in un file, potrebbero essere già state copiate da un virus o da qualcuno che è entrato in quell’account. Non hai modo di verificare se è successo. Un nuovo wallet, con parole che non hanno mai toccato uno schermo, chiude la questione.',
    steps: [
      'Configura un nuovo wallet che generi parole di recupero del tutto nuove. Non ripristinare mai quelle vecchie.',
      'Scrivi le nuove parole solo su carta. Niente foto, niente file.',
      'Invia una piccola cifra di prova dal vecchio wallet a quello nuovo, poi il resto.',
      'Conserva le vecchie parole di recupero finché tutti i fondi non sono arrivati al sicuro. Poi elimina ogni copia digitale delle vecchie parole.',
    ],
    subtasks: [
      'Procurati un secondo hardware wallet che faccia da nuovo wallet. Se hai un solo dispositivo: fattene prestare o comprane un secondo, oppure parcheggia le crypto su un account exchange che hai già, reimposta il dispositivo come nuovo wallet e rimanda lì le crypto.',
      'Scegli «crea nuovo wallet». Mai «ripristina», e non inserire mai le vecchie parole.',
      'Scrivi le nuove parole di recupero a mano su carta. Non fotografarle e non digitarle.',
      'Fai mostrare al nuovo wallet un indirizzo di ricezione sul suo schermo.',
      'Invia una piccola cifra di prova dal vecchio wallet e aspetta che arrivi.',
      'Sposta il resto e controlla che sia arrivato tutto.',
      'Conserva le vecchie parole di recupero finché tutti i fondi non sono arrivati al sicuro.',
      'Poi elimina ogni foto, file, nota e voce del gestore di password che contiene le vecchie parole, e svuota il cestino.',
    ],
  },
  'seed-compromised': {
    title: 'Sposta subito le tue crypto in un nuovo wallet',
    time: '~30 minuti',
    need: 'Il telefono o il computer, carta e penna, e il wallet che contiene le tue crypto.',
    warning:
      'Non aspettare che arrivi un hardware wallet. Usa oggi stesso una nuova app wallet e sposta di nuovo tutto più avanti. Non ripristinare mai le tue vecchie parole nel nuovo wallet: copieresti anche il problema.',
    learn: newWalletLearn,
    why: 'Le parole di recupero che sono state digitate in un sito web, in un modulo o in una chat, o date a un’altra persona, non sono più segrete. Chi le ha può prendersi tutto in qualsiasi momento, e niente può farlo tornare indietro. L’unico rimedio è un nuovo wallet con nuove parole.',
    steps: [
      'Crea oggi stesso un wallet del tutto nuovo. Per ora va bene una nuova app wallet.',
      'Fagli generare parole di recupero del tutto nuove. Non ripristinare mai quelle vecchie.',
      'Scrivi le nuove parole su carta. Niente foto, niente file, niente messaggi.',
      'Invia tutto dal vecchio wallet a quello nuovo: prima una piccola cifra di prova, poi il resto.',
      'Conserva le vecchie parole di recupero finché tutti i fondi non sono arrivati al sicuro. Dopo, non usare mai più il vecchio wallet.',
    ],
    subtasks: [
      'Installa un’app wallet conosciuta dall’app store ufficiale, oppure prendi un secondo hardware wallet se ne hai già uno.',
      'Scegli «crea nuovo wallet». Mai «ripristina» o «importa», e non digitare mai le vecchie parole.',
      'Scrivi le nuove parole di recupero a mano su carta e controllale una volta.',
      'Nel nuovo wallet scegli «ricevi» e copia l’indirizzo.',
      'Dal vecchio wallet invia una piccola cifra di prova a quell’indirizzo e aspetta che arrivi.',
      'Invia il resto, una moneta alla volta, e controlla che ognuna sia arrivata.',
      'Conserva le vecchie parole di recupero finché tutto non è arrivato al sicuro. Poi smetti per sempre di usare il vecchio wallet.',
      'Elimina ogni foto, nota o messaggio che contiene le vecchie parole.',
    ],
  },
}
