import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: 'Phishing e truffe con falsa identità',
    blurb:
      'Email e SMS falsi, finti operatori dell’assistenza e siti contraffatti che ti ingannano per farti consegnare credenziali o parole di recupero. Di gran lunga il modo più comune in cui le persone perdono soldi e account.',
  },
  'password-reuse': {
    name: 'Password riutilizzate e trapelate',
    blurb:
      'Un solo sito violato consegna agli attaccanti la password che usi ovunque. Il «credential stuffing» automatico prova le password trapelate sulla tua email, sulla banca e sugli account dell’exchange.',
  },
  'sim-swap': {
    name: 'Furto dell’account con SIM swap',
    blurb:
      'Un attaccante convince o corrompe il tuo operatore telefonico per spostare il tuo numero su una SIM sua, intercettando i codici SMS e i ripristini dei tuoi account più importanti.',
  },
  'money-takeover': {
    name: 'Furto di account bancari e di broker',
    blurb:
      'Password rubate, codici SMS intercettati o un ripristino tramite la tua casella di posta permettono a un attaccante di entrare come te e spostare denaro. Funziona su banche, broker e conti pensione allo stesso modo.',
  },
  'investment-scams': {
    name: 'Truffe sugli investimenti e finti consulenti',
    blurb:
      'Chat di «pig-butchering», finte piattaforme di trading, sedicenti esperti dai «rendimenti garantiti» e falsi addetti all’assistenza. È il modo in più rapida crescita con cui i piccoli investitori perdono denaro, senza bisogno di alcun hacking.',
  },
  'identity-theft': {
    name: 'Furto d’identità e frodi sul credito',
    blurb:
      'I dati personali trapelati vengono riutilizzati per aprire crediti, prestiti o contratti telefonici a tuo nome. Di solito i soldi si recuperano, ma rimettere tutto a posto richiede settimane.',
  },
  'data-loss': {
    name: 'Perdere foto, file e accessi',
    blurb:
      'Un telefono che si rompe, un ransomware o una password dimenticata senza modo di recuperarla. Non serve nessun attaccante, e per la maggior parte delle persone è più probabile di qualunque attacco mirato.',
  },
  malware: {
    name: 'Malware e programmi che sostituiscono gli indirizzi copiati',
    blurb:
      'App infette, software pirata ed estensioni del browser dannose possono rubare password, cambiare gli indirizzi del wallet che incolli o spiare tutto ciò che fai.',
  },
  'remote-key-theft': {
    name: 'Chiavi rubate da un dispositivo compromesso',
    blurb:
      'Se le tue chiavi o le tue parole di recupero toccano anche solo una volta un computer connesso a internet, un malware può copiarle. È proprio ciò che gli hardware wallet servono a evitare.',
  },
  'physical-theft': {
    name: 'Furto fisico di dispositivi o backup',
    blurb:
      'Un telefono o un portatile rubato, un ospite in casa, una borsa persa con dentro il tuo backup. Il rischio fisico cresce quando si sa che possiedi crypto.',
  },
  coercion: {
    name: 'Coercizione fisica («la chiave inglese da 5 dollari»)',
    blurb:
      'Essere minacciati o aggrediti perché qualcuno sa che possiedi crypto. È un rischio reale e in aumento, ma concentrato tra chi è noto pubblicamente e possiede grandi somme.',
  },
  loss: {
    name: 'Perdere l’accesso (senza bisogno di un attaccante)',
    blurb:
      'Incendio, alluvione, password dimenticate, portatili buttati o la propria scomparsa senza un piano. Statisticamente uno dei modi più frequenti in cui le crypto si perdono per sempre.',
  },
  'supply-chain': {
    name: 'Problemi di produttore, firmware e filiera',
    blurb:
      'Un bug o una backdoor in un wallet, in un’app o in un aggiornamento di cui ti fidavi. Raro, ma può colpire molti utenti nello stesso momento.',
  },
  targeting: {
    name: 'Essere individuati come bersaglio',
    blurb:
      'Post pubblici, database trapelati e la diffusione dei tuoi dati personali collegano il tuo nome a ciò che possiedi, e ogni altra minaccia di questa lista passa da casuale a mirata.',
  },
}
