import type { RecText } from '../../content'

// Pieces shared by several tasks (the same English text is reused there too).

export const authAppLearn = {
  what: {
    q: 'Cos’è un’app di autenticazione?',
    a: 'Un’app gratuita sul telefono che mostra un nuovo codice di 6 cifre ogni 30 secondi. Dopo la password, scrivi il codice del momento. Una password rubata, da sola, non basta più per entrare.',
  },
  sms: {
    q: 'Perché non usare semplicemente gli SMS?',
    a: 'I codici via SMS possono essere dirottati sul telefono di un attaccante (un «SIM swap») oppure estorti a te in tempo reale. I codici di un’app non viaggiano mai sulla rete telefonica.',
  },
  passkey: {
    q: 'Cos’è una passkey?',
    a: 'Un accesso salvato sul tuo dispositivo e sbloccato con impronta, volto o PIN. Funziona solo sul sito vero, quindi un sito falso non può rubarlo.',
  },
}

// The same two explainers open several crypto tasks.
export const cryptoLearn = {
  hardwareWallet: {
    q: 'Cos’è un hardware wallet?',
    a: 'Un piccolo dispositivo a parte, grande più o meno come una chiavetta USB, che custodisce le chiavi segrete delle tue crypto. Non essendo né un telefono né un computer, un virus non può raggiungerle. È detto anche cold wallet.',
  },
  recoveryWords: {
    q: 'Cosa sono le parole di recupero?',
    a: 'Le 12-24 parole che il wallet ti ha mostrato quando l’hai configurato, dette anche frase di recupero o seed phrase. Sono la chiave principale: chi le ha può ricostruire il tuo wallet su un altro dispositivo e prendersi tutto. Senza di loro, se il dispositivo si perde o si rompe, le crypto sono perse.',
  },
}

// The same two explainers open both "move to a new wallet" tasks.
export const newWalletLearn: NonNullable<RecText['learn']> = [
  {
    q: 'Perché non posso semplicemente cambiare una password?',
    a: 'Un wallet non ha una password che si può cambiare. Le parole di recupero sono la chiave stessa. Se qualcun altro potrebbe averle viste, l’unica mossa sicura è un nuovo wallet con nuove parole.',
  },
  {
    q: 'Perché non ripristinare le mie vecchie parole nel nuovo wallet?',
    a: 'Il ripristino ricostruisce lo stesso wallet con la stessa chiave. Chi ha le tue vecchie parole avrebbe ancora accesso completo.',
  },
]

export const authAppLookFor: string[] = [
  'Open source, oppure di un’azienda con una lunga storia di sicurezza.',
  'Un modo per fare il backup o spostare i tuoi codici, così un telefono perso non è un disastro.',
  'Niente pubblicità e nessuna pressione con «prove gratuite».',
  'Installata dall’app store ufficiale del telefono o dal sito del produttore, mai da una pubblicità o da un risultato di ricerca.',
]

export const authAppTools: NonNullable<RecText['tools']> = [
  {
    tags: ['Gratis', 'Open source', 'iPhone e Android'],
    note: 'Gratuita e open source, dai creatori di Proton Mail. Una buona scelta di partenza se non hai preferenze.',
  },
  {
    tags: ['Gratis', 'Open source', 'Solo Android'],
    note: 'Una delle preferite da chi usa Android. Puoi salvare tu stesso backup cifrati. Non disponibile su iPhone.',
  },
  {
    tags: ['Gratis', 'Open source', 'iPhone e Android'],
    note: 'Semplice da usare, con backup cifrato facoltativo. Funziona su entrambi i tipi di telefono.',
  },
]
