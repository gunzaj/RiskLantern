import type { RecText } from '../../content'
import { cryptoLearn } from './recs-shared'

export const recs3: Record<string, RecText> = {
  'test-recovery': {
    title: 'Verifica che le tue parole di recupero funzionino davvero',
    time: 'circa un’ora',
    learn: [
      cryptoLearn.recoveryWords,
      {
        q: 'Cosa vuol dire «ripristinare»?',
        a: 'Inserire le tue parole di recupero in un wallet vuoto, che così diventa una copia di quello vecchio. È quello che faresti dopo aver perso il dispositivo, quindi vale la pena provarlo una volta mentre va tutto bene.',
      },
    ],
    why: 'Un backup mai provato è una speranza, non un backup. Una parola mancante, una scrittura poco chiara o un ordine sbagliato saltano fuori solo quando provi a usarlo. Provarlo una volta, mentre va tutto bene, ti dà la certezza.',
    steps: [
      'Procurati un secondo hardware wallet, oppure azzerane uno di scorta.',
      'Ripristinalo usando solo le parole di recupero che hai scritto. Non copiare niente dal tuo dispositivo principale.',
      'Controlla che mostri lo stesso indirizzo di ricezione del tuo wallet principale, poi azzera il secondo dispositivo.',
    ],
    subtasks: [
      'Procurati un secondo hardware wallet: fattelo prestare, compra un modello economico, oppure metti in conto di azzerare il tuo principale e ripristinarlo dopo.',
      'Avvia la configurazione e scegli «ripristina wallet» o «recupera wallet».',
      'Inserisci le parole solo dalla copia su CARTA, usando i pulsanti o lo schermo del dispositivo.',
      'Quando ha finito: fatti mostrare un indirizzo di ricezione.',
      'Confronta quell’indirizzo con uno del tuo wallet principale. Devono essere identici.',
      'Quando tutto coincide, azzera di nuovo il dispositivo di prova.',
    ],
    warning:
      'Non scrivere mai le tue parole di recupero in un’app sul telefono, in un programma sul computer o su un sito web per «provarle». Solo in un hardware wallet.',
  },
  'metal-backup': {
    title: 'Metti le tue parole di recupero sul metallo',
    time: '~30 minuti, più la consegna',
    learn: [cryptoLearn.recoveryWords],
    why: 'La carta non sopravvive a un incendio in casa o a un allagamento. Le parole punzonate o incise nell’acciaio sì. Per una cifra che per te conta, elimini così uno dei modi più probabili di perdere tutto.',
    steps: [
      'Compra una piastra d’acciaio o un kit di punzoni per lettere da un venditore di cui ti fidi.',
      'Copia le parole sul metallo e controlla ogni lettera.',
      'Tienila dove resisterebbe a un incendio che la carta non supererebbe.',
    ],
    subtasks: [
      'Ordina un backup in acciaio (vedi l’elenco qui sopra) o un kit di punzoni per lettere in ferramenta.',
      'Quando arriva: sgombra un tavolo, accendi una buona luce e metti davanti a te le parole di recupero scritte a mano.',
      'Punzona o incidi le parole una alla volta. Vai piano: gli errori sul metallo sono difficili da correggere.',
      'Controlla ogni lettera con la tua copia scritta a mano.',
      'Tieni la piastra dove un incendio in casa non arriverebbe, e lontano dal wallet.',
    ],
    tools: [{}, {}],
  },
  'split-hot-cold': {
    title: 'Tieni i soldi da spendere e i risparmi in wallet separati',
    time: 'circa un’ora',
    learn: [
      {
        q: 'Cos’è un hot wallet?',
        a: 'Un’app wallet sul telefono o sul computer, come MetaMask o Trust Wallet. Comoda per le piccole cifre, ma sta su un dispositivo collegato a internet tutto il giorno, quindi un virus o un’app falsa possono svuotarla.',
      },
      cryptoLearn.hardwareWallet,
    ],
    why: 'Tratta le crypto come i contanti: un po’ nell’app wallet sul telefono per tutti i giorni, il resto su un hardware wallet. Così un virus, un telefono rubato o un errore possono arrivare solo alla cifra piccola.',
    steps: [
      'Nell’app wallet sul telefono tieni meno di 1.000 € circa, o quanto porteresti in contanti.',
      'Tutto il resto va sull’hardware wallet.',
      'Ricarica l’app quando sta per finire, invece di tenerci di più.',
    ],
    subtasks: [
      'Decidi la tua cifra «da contanti»: una somma che potresti perdere senza che ti faccia male (per esempio meno di 1.000 €).',
      'Configura, o tieni, una sola app wallet sul telefono, solo per le spese di tutti i giorni.',
      'Fatti mostrare un indirizzo di ricezione dal tuo hardware wallet.',
      'Invia a quell’indirizzo tutto quello che supera la tua cifra da contanti.',
      'Controlla sull’hardware wallet che sia arrivato prima di considerarlo fatto.',
      'D’ora in poi ricarica l’app quando sta per finire, invece di tenerci i risparmi.',
    ],
  },
  passphrase: {
    title: 'Aggiungi una passphrase al tuo hardware wallet',
    time: 'circa un’ora',
    learn: [
      {
        q: 'Cos’è una passphrase?',
        a: 'Un segreto in più, scelto da te, che si aggiunge alle parole di recupero. A volte è detta «25ª parola». Non è il PIN e non è la password di un’app. Chi trova le tue parole di recupero, senza la passphrase non ottiene comunque nulla.',
      },
      {
        q: 'Cos’è un wallet nascosto?',
        a: 'Ogni passphrase apre un wallet tutto suo, separato dagli altri. Senza la passphrase, nessuno può vedere che quel wallet esiste.',
      },
      cryptoLearn.recoveryWords,
    ],
    why: 'Con una passphrase, le parole di recupero da sole non bastano più: un ladro che trova la tua copia su carta non può comunque arrivare alle crypto. Ti protegge anche se il produttore del dispositivo avesse commesso un errore nel creare le tue parole di recupero.',
    steps: [
      'Attiva la funzione passphrase sull’hardware wallet. Scrivi la passphrase sul dispositivo, mai sul computer.',
      'Scegli qualcosa di lungo che non dimenticherai mai.',
      'Prima di spostare delle crypto, verifica che parole di recupero più passphrase facciano riapparire lo stesso wallet.',
      'Tieni un suggerimento per te in un posto diverso da quello delle parole di recupero. Mai insieme.',
    ],
    subtasks: [
      'Nelle impostazioni del tuo hardware wallet trova «passphrase» (a volte detta «25ª parola») e attivala.',
      'Pensa a una frase lunga: quattro o più parole senza legami tra loro vanno bene. Deve essere qualcosa che non dimenticherai mai.',
      'Esercitati a scriverla SUL DISPOSITIVO, mai sulla tastiera di un computer.',
      'Scopri come la tua app wallet apre il wallet nascosto (di solito chiede la passphrase dopo che hai collegato il dispositivo).',
      'Scrivi un SUGGERIMENTO che abbia senso solo per te. Tienilo in un posto diverso da quello delle parole di recupero.',
      'Prima di spostare soldi veri, fai una prova: azzera un dispositivo, inserisci parole di recupero più passphrase e controlla che gli indirizzi coincidano.',
    ],
    warning:
      'Se dimentichi la passphrase, le crypto sono perse per sempre. Nessuno può reimpostarla per te. Se rischi di dimenticarla, non usarla.',
  },
  slip39: {
    title: 'Dividi il tuo backup in più parti',
    time: 'un pomeriggio',
    learn: [
      {
        q: 'Cosa vuol dire dividere il backup?',
        a: 'Invece di un solo elenco di parole di recupero, il wallet crea più elenchi, detti parti (in inglese «share»). Decidi tu quante ne servono per riavere le tue crypto, per esempio 2 qualsiasi su 3. Una parte da sola è inutile per un ladro, e perderne una non è un disastro.',
      },
      {
        q: 'Cosa sono SLIP-39 e backup Shamir?',
        a: 'Due nomi per questa stessa funzione. Cerca l’uno o l’altro nelle impostazioni o nel manuale del tuo hardware wallet.',
      },
      cryptoLearn.recoveryWords,
    ],
    why: 'Un backup unico deve sopravvivere a tutto, e chi lo trova ha tutto. Dividilo in tre parti di cui ne bastano due qualsiasi, e un incendio o un foglio perso non ti rovinano più. Nessun posto custodisce da solo l’intero segreto.',
    steps: [
      'Controlla che il tuo hardware wallet lo sappia fare. Cerca «SLIP-39» o «backup Shamir» (molti modelli Trezor ce l’hanno).',
      'Crea 3 parti di cui ne bastano 2 qualsiasi, e tienile in tre posti sicuri diversi.',
      'Scrivi in parole semplici come funziona, per chi un giorno potrebbe doverlo recuperare.',
      'Resta sul semplice. Non inventarti cose come 7 su 12: è con le configurazioni complicate che ci si chiude fuori da soli.',
    ],
    subtasks: [
      'Apri il link SLIP-39 qui sopra o il manuale del dispositivo e verifica che il tuo modello supporti il backup Shamir.',
      'Nelle impostazioni del dispositivo scegli «backup Shamir» o «SLIP-39» e imposta 3 parti di cui ne servono 2.',
      'Scrivi a mano tutte e tre le parti, ognuna su un foglio o su una piastra di metallo a sé.',
      'Segna ogni parte solo con un numero (1, 2, 3). Mai con il posto in cui la tieni.',
      'Metti le tre parti in tre posti sicuri diversi, di cui ti fidi.',
      'Aggiorna le tue istruzioni scritte, così chi eredita sa che servono 2 QUALSIASI delle 3 parti.',
    ],
    tools: [{}],
  },
  multisig: {
    title: 'Proteggi le grandi somme con più chiavi (multisig)',
    time: 'mezza giornata',
    learn: [
      {
        q: 'Cos’è il multisig?',
        a: 'Sta per «multi-signature», cioè «più firme». Invece di un solo hardware wallet che può spostare le tue crypto, ne configuri diversi, e ogni pagamento deve essere approvato da più di uno, per esempio 2 qualsiasi su 3.',
      },
      {
        q: 'Per chi è?',
        a: 'Per chi ha una cifra che, se andasse persa, gli cambierebbe la vita. Richiede più lavoro, sia per configurarlo sia per tenerlo in ordine, quindi conviene solo per le grandi somme.',
      },
      cryptoLearn.hardwareWallet,
    ],
    why: 'Con un solo wallet, basta un dispositivo difettoso, una chiave rubata o una minaccia alla porta di casa per perdere tutto. Con più chiavi di produttori diversi, tenute in posti diversi, un solo problema non basta più.',
    steps: [
      'Configura 3 hardware wallet di cui 2 qualsiasi devono approvare ogni pagamento. Usa dispositivi di almeno due produttori diversi.',
      'Tienili in posti davvero separati. Non tenere mai un dispositivo insieme alle sue parole di recupero.',
      'Scrivi come recuperare tutto, fai una prova e lascia le istruzioni ai tuoi eredi.',
      'Fallo solo se poi lo terrai in ordine. Un multisig trascurato è peggio di un solo buon hardware wallet.',
    ],
    subtasks: [
      'Installa un’app che gestisce il multisig (Sparrow o Nunchuk, vedi l’elenco qui sotto).',
      'Procurati tre hardware wallet in tutto, di almeno due produttori diversi.',
      'Nell’app crea un wallet «2 su 3» e aggiungi i dispositivi uno alla volta.',
      'Decidi dove sta ogni dispositivo e scrivilo. Mai due dispositivi nello stesso posto.',
      'Invia una piccola cifra di prova al nuovo wallet.',
      'Esercitati a spenderla: approva con due dei tre dispositivi finché il pagamento non va a buon fine.',
      'Scrivi su carta tutti i passaggi per il recupero: quale app, quali dispositivi, in quale ordine.',
      'Sposta le grandi somme solo dopo una prova completa senza errori.',
    ],
    tools: [{}, {}],
  },
  'inheritance-letter': {
    title: "Scrivi come recuperare le tue crypto",
    time: 'circa un’ora',
    why: 'Senza istruzioni, il tuo erede riceve confusione, non monete. La lettera spiega cosa esiste e come cominciare. Non deve mai contenere i segreti stessi.',
    steps: [
      'Elenca quali wallet esistono, più o meno dove si trovano i backup e i primi passi da fare.',
      'Indica una persona e una procedura (avvocato, lettera con data di apertura, esecutore testamentario di fiducia).',
      'Non scrivere mai parole di recupero o passphrase nella lettera, e mai in un testamento. I testamenti diventano pubblici.',
    ],
    subtasks: [
      'Apri un documento vuoto. Elenca per nome ogni wallet che possiedi.',
      'Accanto a ciascuno, annota più o meno dove si trova il suo backup (per esempio «cassaforte di casa») senza scrivere il segreto stesso.',
      'Scrivi i primi tre passi che qualcuno dovrebbe fare se ereditasse domani.',
      'Decidi chi è la tua persona: partner, parente, amico o avvocato.',
      'Decidi il meccanismo: dirglielo di persona, una lettera sigillata presso un notaio/avvocato, o un servizio di email a tempo.',
      'Conserva la lettera dove verrà trovata al momento giusto, e di’ a quella persona che esiste.',
      'Metti un promemoria ricorrente nel calendario per aggiornare la lettera una volta all’anno.',
      'Aggiungi una breve nota che spieghi alla tua persona come usare l’accesso di emergenza del gestore di password e dove è impostato il contatto per l’eredità del telefono.',
      'Controlla una volta l’anno, insieme a questa lettera, sia il contatto di emergenza sia le impostazioni di eredità digitale.',
    ],
  },
  'travel-protocol': {
    title: "Viaggia in sicurezza con il tuo hardware wallet",
    time: '~30 minuti',
    why: 'Frontiere e transiti aggiungono il rischio di sequestro e furto. La regola di base: non portare mai l’hardware wallet e il suo backup nella stessa borsa. Meglio ancora, mai nello stesso viaggio.',
    steps: [
      'Viaggia con il dispositivo vuoto o lascialo a casa; quando puoi, attraversa le frontiere senza chiavi.',
      'Non portare mai dispositivo + backup insieme.',
      'Parti dal presupposto che qualsiasi dispositivo uscito dalla tua vista possa essere stato manomesso; verifica al ritorno.',
    ],
    subtasks: [
      'Prima di un viaggio, decidi con onestà se l’hardware wallet debba proprio venire con te. Di solito no.',
      'Se resta a casa: ricontrolla che il suo backup sia in un posto sicuro e di non avere chiavi con te.',
      'Se deve viaggiare: sposta i fondi fuori dal dispositivo, così passi la frontiera con un wallet vuoto.',
      'Metti il dispositivo e il suo backup in borse diverse. Mai nella stessa borsa.',
      'Tieni il dispositivo nel bagaglio a mano, mai in quello da stiva.',
      'Al ritorno: invia una piccola transazione di prova prima di fidarti di nuovo del dispositivo.',
    ],
  },
  'low-profile': {
    title: 'Fai silenzio su ciò che possiedi',
    time: '~30 minuti',
    why: 'La difesa migliore contro le rapine e le truffe mirate non costa niente: non farti trovare. Gli attaccanti scelgono bersagli che possono identificare. Ogni post, ostentazione o fuga di dati che collega il tuo nome a ciò che possiedi alza tutti i rischi fisici insieme.',
    steps: [
      'Elimina i vecchi post che mostrano ciò che possiedi, guadagni o foto dei tuoi risparmi.',
      'Non parlare di quanto possiedi in chat pubbliche, in streaming o con conoscenti.',
      'Guarda cosa emerge da una ricerca del tuo nome sui data broker; richiedi la rimozione dove possibile.',
    ],
    subtasks: [
      'Scorri la cronologia dei tuoi post su ogni piattaforma che usi ed elimina tutto ciò che mostra ciò che possiedi, guadagni o foto dei tuoi risparmi.',
      'Controlla le biografie dei tuoi profili per indizi (parole come «investitore» o «bitcoin», emoji di soldi o di wallet) e ripulisci.',
      'Cerca il tuo nome insieme a parole come «investitore», «crypto» o la tua azienda in una finestra del browser privata. Annota cosa possono vedere gli estranei.',
      'Smetti di seguire o silenzia le community in cui hai scritto in passato di importi.',
      'Controlla i principali siti di data broker per il tuo nome e invia i loro moduli di cancellazione/rimozione dove offerti.',
      'D’ora in poi: parla in pubblico di prezzi e tecnologia, mai di ciò che possiedi tu personalmente.',
    ],
  },
  'exchange-security': {
    title: "Metti in sicurezza il tuo account sull’exchange",
    time: "~20 minuti",
    need: "Le credenziali del tuo exchange e il telefono.",
    warning: "L’exchange non ti chiamerà e non ti scriverà mai per primo per chiederti un codice, una password o di «spostare le crypto in un wallet sicuro». Chi lo fa è un ladro.",
    why: "Su un exchange è un’azienda a tenere le tue crypto, e il tuo accesso è l’unica cosa tra un ladro e le tue monete. Una volta inviate, le crypto non si possono richiamare e nessuna banca te le rimborsa. Poche impostazioni rendono l’account molto più difficile da svuotare.",
    steps: [
      "Proteggi l’accesso con una passkey o con un codice da un’app, non con gli SMS.",
      "Attiva l’impostazione che permette di inviare crypto solo a indirizzi che hai approvato tu.",
      "Lascia sull’exchange solo quello che pensi di scambiare o vendere a breve.",
    ],
    subtasks: [
      "Apri l’app o il sito del tuo exchange e vai su «Sicurezza» nelle impostazioni.",
      "Aggiungi una passkey o un’app di autenticazione per accedere. Se i codici via SMS sono attivi, disattivali subito dopo.",
      "Cerca «whitelist dei prelievi», «rubrica degli indirizzi» o «indirizzi attendibili» e attivala.",
      "Se l’exchange offre un «codice anti-phishing», impostane uno. Le email vere dell’exchange mostreranno il tuo codice.",
      "Attiva gli avvisi per ogni accesso e ogni prelievo.",
      "Decidi quanto deve restare davvero sull’exchange. I risparmi sono più al sicuro in un wallet che tieni tu.",
    ],
    learn: [
      { q: "Che cos’è un exchange?", a: "Un’azienda dove compri, vendi e tieni le crypto, come Coinbase, Binance o Kraken. Accedi con email e password, ed è l’azienda a tenere le crypto per te. Se qualcuno prende il controllo del tuo account, o se l’azienda fallisce, le tue crypto possono sparire." },
      { q: "Che cos’è una whitelist dei prelievi?", a: "Un elenco di indirizzi che hai approvato in anticipo. Quando è attiva, le crypto possono essere inviate solo a quegli indirizzi, e aggiungerne uno nuovo richiede di solito un giorno o più. Un ladro che entra nel tuo account non può semplicemente inviarsi tutto." },
      { q: "Che cos’è un codice anti-phishing?", a: "Una parola breve scelta da te. L’exchange la inserisce in ogni email vera che ti manda. Un’email senza la tua parola è falsa." },
    ],
  },
}
