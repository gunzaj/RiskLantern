import type { RecText } from '../../content'
import { authAppLearn, authAppLookFor, authAppTools } from './recs-shared'

export const recs2: Record<string, RecText> = {
  'money-mfa': {
    title: 'Proteggi i conti con i tuoi soldi con l’autenticazione a più fattori via app',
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
    title: 'Blocca i tuoi dati di credito',
    time: '~20 minuti',
    need: 'Qualche dato personale (nome, indirizzo, numero di documento) e il gestore di password aperto, per salvare ogni PIN.',
    learn: [
      {
        q: 'Cos’è un blocco del credito?',
        a: 'Impedisce a chiunque, te compreso, di aprire nuovo credito a tuo nome finché non lo togli. Toglierlo richiede pochi minuti ed è ciò che farai quando vorrai chiedere un prestito.',
      },
      {
        q: 'Il blocco danneggia il mio punteggio di credito?',
        a: 'No. Un blocco non cambia il tuo punteggio né i tuoi conti esistenti. Impedisce solo ai nuovi finanziatori di consultare la tua scheda.',
      },
    ],
    why: 'Un blocco chiude la porta da cui passano i ladri d’identità: nessuno può aprire credito a tuo nome mentre è attivo, te compreso, a meno che tu non lo tolga temporaneamente, cosa che richiede pochi minuti. È gratuito, reversibile e la migliore difesa in assoluto contro le frodi con apertura di nuovi conti.',
    steps: [
      'Attiva il blocco presso ogni principale agenzia di credito (Equifax, Experian, TransUnion, più gli equivalenti nel tuo Paese).',
      'Salva ogni PIN o accesso nel tuo gestore di password.',
      'Aggiungi un avviso antifrode gratuito o una notifica di monitoraggio del credito, dove offerti.',
    ],
    subtasks: [
      'Cerca la pagina ufficiale per il blocco di ciascuna agenzia di credito nel tuo Paese.',
      'Richiedi il blocco presso ciascuna e verifica di ricevere una conferma.',
      'Salva ogni PIN o accesso nel tuo gestore di password.',
      'Controlla se la tua banca offre il monitoraggio del credito gratuito e attivalo.',
      'Annota come togliere temporaneamente un blocco per quando chiederai di nuovo credito.',
    ],
    tools: [{}, {}, {}],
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
    ],
  },
  'get-hww': {
    title: 'Sposta i risparmi su un hardware wallet',
    time: 'una serata, più la consegna',
    need: 'Una serata, carta e penna per le parole di recupero, e un posto sicuro dove conservarle.',
    warning:
      'La regola d’oro fin dal primo giorno: le parole di recupero non si scrivono mai in nessun telefono, computer o sito web. Né per l’assistenza, né per un aggiornamento, né per una pagina di «convalida»: chiunque te le chieda è un attaccante. Ogni parola scritta in un dispositivo è una parola che un malware può copiare.',
    learn: [
      {
        q: 'Cos’è un hardware wallet?',
        a: 'Un piccolo dispositivo dedicato che custodisce le tue chiavi crypto e firma le transazioni da sé, così le chiavi non toccano mai il computer o il telefono.',
      },
      {
        q: 'Perché comprare solo dal produttore?',
        a: 'Un dispositivo aperto o manomesso durante la spedizione non è affidabile. Comprare direttamente dal produttore evita questo problema.',
      },
    ],
    why: 'Un hardware wallet tiene le tue chiavi dentro un dispositivo dedicato che non le espone mai al computer, anche se il computer è infetto. È il più grande salto di qualità nella sicurezza della custodia in proprio.',
    steps: [
      'Compra direttamente dal sito ufficiale del produttore. Mai da marketplace o rivenditori.',
      'Inizializzalo tu stesso; se arriva con una frase di recupero già stampata, considera il dispositivo compromesso.',
      'Invia prima una piccola cifra di prova, poi il resto.',
      'Tieni solo i soldi da spendere negli hot wallet/nelle app.',
    ],
    subtasks: [
      'Scegli un dispositivo tra gli strumenti qui sopra e ordinalo dal sito del produttore. Non da Amazon, non da eBay, non da un rivenditore.',
      'Quando arriva la scatola: controlla che la confezione non sembri manomessa.',
      'Collegalo al computer e segui la procedura guidata di configurazione. Inizializzalo come dispositivo NUOVO.',
      'Se trovi nella scatola un foglio di recupero già compilato: fermati, il dispositivo è compromesso. Restituiscilo.',
      'Scrivi a mano su carta le parole di recupero durante la configurazione. Non fotografarle né digitarle mai.',
      'Configura l’app del wallet sul computer o sul telefono.',
      'Invia una piccola cifra di prova (diciamo 20 $) a un indirizzo del nuovo wallet e conferma che arrivi.',
      'Sposta il resto dei risparmi. Tieni solo i soldi da spendere nelle app per telefono/desktop.',
    ],
    tools: [{}, {}, {}, {}],
  },
  'verify-device-screen': {
    title: 'Verifica gli indirizzi di ricezione sullo schermo del dispositivo',
    time: '~10 minuti',
    why: 'I programmi che dirottano gli appunti sostituiscono di nascosto gli indirizzi copiati; i computer infetti possono mostrarne uno falso. Lo schermo dell’hardware wallet mostra ciò che viene davvero firmato, quindi controllare lì chiude un’intera classe di furti con sostituzione dell’indirizzo.',
    steps: [
      'In ricezione: usa la funzione «mostra l’indirizzo sul dispositivo» del wallet e confronta.',
      'In invio: conferma importo e indirizzo completi sullo schermo del dispositivo prima di approvare.',
      'Invia prima una piccola transazione di prova ai nuovi indirizzi.',
    ],
    subtasks: [
      'Apri l’app del tuo wallet e avvia un’azione di «ricezione».',
      'Trova il pulsante che dice qualcosa come «mostra l’indirizzo sul dispositivo» o «verifica sul dispositivo».',
      'Confronta l’indirizzo sullo schermo dell’hardware wallet con quello nell’app, carattere per carattere (controlla almeno i primi 6 e gli ultimi 6).',
      'Fallo una volta per esercizio, così sai dove si trova il pulsante.',
      'D’ora in poi, quando invii: leggi sempre l’indirizzo COMPLETO e l’importo sullo schermo del dispositivo prima di premere approva.',
      'Per ogni destinatario nuovo di zecca: invia prima una piccola cifra di prova e conferma che arrivi prima di inviarne di più.',
    ],
  },
  'backup-fix': {
    title: 'Sistema il backup della tua frase di recupero',
    time: '~45 minuti',
    why: 'Non serve nessun attaccante: incendio, alluvione e semplice smarrimento distruggono per sempre più bitcoin di quanti ne rubino gli hacker. E una copia digitale (foto, nota nel cloud) è sia un rischio di hacking sia un rischio di furto in casa. Deve sparire.',
    steps: [
      'Se il tuo backup è digitale: crea subito un vero backup offline, poi elimina in modo sicuro ogni copia digitale.',
      'Scrivi le parole a mano, in modo chiaro e in ordine. Verifica sullo schermo del dispositivo.',
      'Conserva una copia in un posto sicuro e separato dal wallet (una cassaforte, un luogo di fiducia).',
      'Non conservarla mai in nessun posto con accesso a internet.',
    ],
    subtasks: [
      'Trova un momento riservato e un posto riservato. Niente telecamere, niente schermi rivolti verso le finestre.',
      'Prendi il tuo hardware wallet e un foglio di carta bianco (o una piastra di metallo).',
      'Nelle impostazioni del dispositivo, avvia la visualizzazione del backup / delle parole di recupero.',
      'Scrivi le parole a mano, in modo chiaro, numerate da 1 a 12 o da 1 a 24, in ordine.',
      'Confronta la carta con lo schermo del dispositivo parola per parola. Poi controlla di nuovo.',
      'Metti la carta in un posto sicuro e separato dal wallet stesso (un’altra stanza, una cassaforte o una persona di fiducia).',
      'Se hai mai avuto una copia digitale: elimina foto, note e file nel cloud, e svuota anche il cestino.',
    ],
    warning:
      'Fai tutto con cautela: chiunque veda quelle parole possiede i fondi. Lavora in privato e rimetti subito tutto a posto. E ricorda la regola d’oro: le parole stanno solo su carta o metallo, mai scritte in nessun dispositivo o sito web, e nessun servizio legittimo te le chiederà mai.',
  },
}
