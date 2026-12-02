import type { RecText } from '../../content'

// Everyday tasks added for a general audience.
export const recs4: Record<string, RecText> = {
  'spot-scams': {
    title: "Impara i tre segnali di un messaggio truffa",
    time: "~10 minuti",
    need: "Dieci minuti tranquilli e il tuo telefono.",
    why: "La maggior parte delle persone perde soldi per un messaggio che sembrava vero, non per colpa di un hacker. Quasi ogni truffa mostra gli stessi tre segnali: ti mette fretta, ti chiede un codice, una password o un pagamento, ed è l’altro a contattarti per primo. Quando li conosci, riconosci la maggior parte delle truffe in pochi secondi.",
    steps: [
      "Impara i tre segnali: la fretta, la richiesta di un segreto o di soldi, e il fatto che ti abbiano contattato loro.",
      "Se un messaggio ne mostra uno, fermati e contatta tu l’azienda dalla sua app o dal numero stampato sulla tua carta.",
      "Non dettare e non digitare mai un codice perché qualcuno te lo chiede al telefono o in chat.",
    ],
    subtasks: [
      "Rileggi i tre segnali: fretta, richiesta di un codice o di soldi, e ti hanno contattato loro.",
      "Apri la posta o i messaggi e trova un messaggio che mostri almeno un segnale. Cancellalo o segnalalo.",
      "Salva nei contatti il vero numero della tua banca, così non dovrai mai fidarti di un numero arrivato in un messaggio.",
      "Datti una regola: non clicchi mai su un link per accedere. Apri l’app o scrivi tu l’indirizzo.",
      "Spiega i tre segnali a un familiare. È il modo migliore per ricordarli.",
    ],
    learn: [
      { q: "E se il messaggio fosse davvero della mia banca?", a: "Allora controllando non perdi nulla. Chiudi il messaggio e contatta la banca dalla sua app o dal numero sulla carta. A una banca vera non dà mai fastidio." },
      { q: "Conoscono già il mio nome e il mio indirizzo. Vuol dire che è vero?", a: "No. Questi dati escono di continuo dai siti web e si comprano per poco. Saperli non dimostra nulla." },
    ],
  },
  'messenger-lock': {
    title: "Metti un PIN su WhatsApp, Signal o Telegram",
    time: "~5 minuti",
    need: "Il tuo telefono con l’app di messaggistica aperta.",
    why: "I criminali si impossessano degli account di messaggistica convincendoti a passare loro un codice di 6 cifre, poi chiedono soldi a familiari e amici a tuo nome. Un PIN dentro l’app, chiamato verifica in due passaggi, li ferma anche se ottengono il codice.",
    steps: [
      "Apri le impostazioni dell’app di messaggistica e cerca «Verifica in due passaggi» o «Blocco registrazione».",
      "Scegli un PIN che ricorderai e aggiungi un’email di recupero, se proposta.",
      "Non passare mai a nessuno un codice arrivato via SMS, chiunque te lo chieda.",
    ],
    subtasks: [
      "WhatsApp: Impostazioni → Account → Verifica in due passaggi → attivala e scegli un PIN.",
      "Signal: Impostazioni → Account → attiva il Blocco registrazione. Telegram: Impostazioni → Privacy e sicurezza → Verifica in due passaggi.",
      "Aggiungi un’email di recupero, se l’app la offre, così un PIN dimenticato non ti lascia fuori.",
      "Salva il PIN nel tuo gestore di password o scrivilo su carta.",
      "Avvisa la famiglia: se «tu» dovessi mai chiedere soldi per messaggio, devono prima chiamarti.",
    ],
    learn: [
      { q: "Perché qualcuno vorrebbe il mio account di chat?", a: "Per scrivere ai tuoi contatti fingendosi te. «Ciao mamma, ho perso il telefono, mi mandi dei soldi?» funziona molto meglio se arriva dal tuo vero account." },
    ],
  },
  'recovery-options': {
    title: "Controlla come rientreresti nella tua email",
    time: "~15 minuti",
    need: "Le credenziali della tua email, il telefono, carta e penna.",
    why: "Un telefono perso o una password dimenticata non dovrebbero costarti la casella di posta, perché da lì si reimposta tutto il resto. I vecchi numeri e indirizzi di recupero sono anche una porta sul retro: chi li ha può entrare.",
    steps: [
      "Apri le impostazioni di sicurezza della tua email e guarda il numero di telefono e l’indirizzo di recupero.",
      "Togli ciò che non usi più e aggiungi qualcosa che usi.",
      "Stampa o trascrivi i codici di backup e conservali a casa.",
    ],
    subtasks: [
      "Apri le impostazioni di sicurezza del tuo provider email e cerca «Recupero» o «Modi per verificare la tua identità».",
      "Controlla il numero di telefono di recupero. Toglilo se è vecchio e correggilo se è sbagliato.",
      "Controlla l’email di recupero. Deve essere un account che usi ancora e a cui riesci ad accedere.",
      "Crea i codici di backup, se il provider li offre, e scrivili su carta.",
      "Guarda l’elenco dei dispositivi collegati ed esci da quelli che non riconosci.",
    ],
    learn: [
      { q: "Che cosa sono i codici di backup?", a: "Codici monouso che ti fanno entrare quando il telefono è perso o rotto. Ognuno funziona una sola volta, quindi tieni il foglio in un posto sicuro a casa." },
    ],
  },
}
