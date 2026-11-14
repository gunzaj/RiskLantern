import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Comment gères-tu tes mots de passe ?',
    options: {
      all: { label: 'Un gestionnaire de mots de passe partout', hint: 'Bitwarden, 1Password, Trousseau iCloud…' },
      some: { label: 'Un gestionnaire de mots de passe pour certains comptes' },
      none: { label: 'Dans ma tête / mon navigateur / mes notes' },
    },
  },
  email_mfa: {
    title: 'Qu’est-ce qui protège ta messagerie principale en plus du mot de passe ?',
    help: 'Ta boîte mail est la clé maîtresse : celui qui la contrôle peut réinitialiser presque tout le reste.',
    options: {
      none: { label: 'Rien, uniquement le mot de passe' },
      sms: { label: 'Des codes reçus par SMS' },
      app: { label: 'Une application d’authentification', hint: 'Google Authenticator, Authy…' },
      key: { label: 'Une clé d’accès (passkey) ou une clé de sécurité', hint: 'Face ID, YubiKey…' },
    },
  },
  sms_money: {
    title: 'Certains de tes comptes financiers reposent-ils sur des codes SMS ?',
    help: 'Banque, plateforme d’échange, courtier. Partout où les SMS servent de second facteur ou de moyen de récupération.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  updates: {
    title: 'Ton téléphone et ton ordinateur installent-ils les mises à jour automatiquement ?',
    options: {
      yes: { label: 'Oui, automatiquement' },
      no: { label: 'Non, je les repousse' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  device_backup: {
    title: 'Si ton téléphone tombait en panne demain, tes photos et tes fichiers seraient-ils sauvés ?',
    help: 'Des sauvegardes automatiques dans le cloud ou sur un ordinateur, pas seulement des photos sur l’appareil.',
    options: {
      yes: { label: 'Oui, sauvegardés automatiquement' },
      partial: { label: 'Certaines choses, pas tout' },
      no: { label: 'Aucune sauvegarde' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  past_incidents: {
    title: 'Cela t’est-il déjà arrivé ?',
    help: 'Les incidents passés sont le meilleur indicateur d’une nouvelle tentative.',
    options: {
      phished: { label: 'J’ai été victime d’hameçonnage ou d’une arnaque' },
      simswap: { label: 'Mon numéro de téléphone a été détourné par SIM swap' },
      hacked: { label: 'Un de mes comptes a été piraté' },
      breach: { label: 'Mon adresse e-mail ou d’autres données personnelles ont été exposées dans une fuite de données' },
      stolen: { label: 'On m’a volé un appareil ou un portefeuille' },
      nothing: { label: 'Non, rien de tel' },
    },
  },
  family: {
    title: 'Quelqu’un aurait-il besoin d’accéder à tes avoirs s’il t’arrivait quelque chose ?',
    help: 'Conjoint, famille, héritiers. Il s’agit de disponibilité, pas d’attaquants.',
    options: {
      no: { label: 'Non, juste moi' },
      yes: { label: 'Oui, à terme' },
    },
  },
  travel: {
    title: 'Voyages-tu souvent à l’étranger ?',
    help: 'Les passages de frontière et les réseaux inconnus changent la donne pour tes appareils et tes sauvegardes.',
    options: {
      no: { label: 'Rarement ou jamais' },
      often: { label: 'Oui, régulièrement' },
    },
  },
  public_profile: {
    title: 'Es-tu publiquement associé à la crypto ou à la richesse ?',
    help: 'Par exemple : parler de tes avoirs en public, avoir un pseudo connu, intervenir lors d’événements, être cité comme propriétaire ou fondateur.',
    options: {
      no: { label: 'Non, je reste discret' },
      somewhat: { label: 'Un peu', hint: 'Quelques publications, un petit cercle est au courant' },
      yes: { label: 'Oui, ouvertement', hint: 'Personnalité publique, compte connu, informations personnelles diffusées' },
    },
  },
  at_risk: {
    title: 'Ton travail ou ton engagement t’expose-t-il à un risque élevé ?',
    help: 'Journalistes, militants, défenseurs des droits humains et dirigeants très en vue font face à des adversaires plus capables.',
    options: {
      no: { label: 'Non' },
      yes: { label: 'Oui' },
    },
  },
  money_accounts: {
    title: 'As-tu l’un de ces comptes financiers ?',
    help: 'Banque, placements, retraite, crypto. Choisis toutes les réponses qui s’appliquent : les questions suivantes s’adaptent à ton choix.',
    options: {
      bank: { label: 'Banque / compte d’épargne' },
      broker: { label: 'Courtier / actions / ETF', hint: 'Application de trading, courtier, plateforme de fonds' },
      retirement: { label: 'Retraite / pension', hint: 'PER, PERCO, retraite d’entreprise' },
      crypto: { label: 'Crypto (auto-conservation ou plateforme d’échange)' },
      none: { label: 'Aucun de ceux-ci' },
    },
  },
  invest_size: {
    title: 'Environ combien tes comptes bancaires et de placement contiennent-ils au total ?',
    help: 'Hors crypto : nous posons la question séparément. Des fourchettes approximatives suffisent, personne d’autre que toi ne voit ces réponses.',
    options: {
      small: { label: 'Moins de 10 000 $' },
      medium: { label: 'De 10 000 $ à 100 000 $' },
      large: { label: 'Plus de 100 000 $' },
    },
  },
  money_mfa: {
    title: 'Qu’est-ce qui protège ton compte financier le plus important en plus du mot de passe ?',
    help: 'Banque, courtier ou retraite : celui que tu voudrais le moins perdre.',
    options: {
      none: { label: 'Rien, uniquement le mot de passe' },
      sms: { label: 'Des codes reçus par SMS' },
      app: { label: 'Une application d’authentification' },
      key: { label: 'Une clé d’accès (passkey) ou une clé de sécurité' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  money_alerts: {
    title: 'Reçois-tu des alertes instantanées quand de l’argent bouge ?',
    help: 'Alertes par notification, SMS ou e-mail pour les connexions, les virements et les retraits.',
    options: {
      yes: { label: 'Oui, alertes activées' },
      no: { label: 'Non' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  worries: {
    title: 'Qu’est-ce qui t’empêche de dormir ?',
    help: 'Choisis tout ce qui t’inquiète, y compris « je ne sais pas ». Nous confronterons tes réponses à ce qui arrive réellement aux gens.',
    options: {
      scams: { label: 'Arnaques et faux support' },
      hackers: { label: 'Pirates qui s’introduisent dans mes comptes' },
      banktakeover: { label: 'Quelqu’un qui vide ma banque / mon courtier' },
      investscam: { label: 'Arnaques à l’investissement et faux conseillers' },
      identity: { label: 'Usurpation d’identité' },
      simswap: { label: 'SIM swap' },
      malware: { label: 'Logiciels malveillants et virus' },
      theft: { label: 'Vol d’appareils ou de sauvegardes' },
      violence: { label: 'Agression physique' },
      losing: { label: 'Perdre moi-même l’accès' },
      dataloss: { label: 'Perdre mes photos et mes fichiers' },
      vendor: { label: 'Défaillance du fabricant de mon portefeuille' },
      privacy: { label: 'Que des gens découvrent ce que je possède' },
      unsure: { label: 'Je ne sais pas, montre-moi ce qui compte' },
    },
  },
  crypto_holdings: {
    title: 'Possèdes-tu des cryptomonnaies ?',
    help: 'Des fourchettes approximatives suffisent. Personne d’autre que toi ne voit ces réponses.',
    options: {
      none: { label: 'Pas de crypto' },
      small: { label: 'Oui, moins de 1 000 $', hint: 'De l’argent de poche' },
      medium: { label: 'Oui, de 1 000 $ à 50 000 $', hint: 'Une épargne significative' },
      large: { label: 'Oui, plus de 50 000 $', hint: 'Une somme qui change une vie' },
    },
  },
  hww: {
    title: 'Utilises-tu un portefeuille matériel ?',
    help: 'Un petit appareil dédié (Trezor, Ledger, Coldcard…) qui garde tes clés hors de ton ordinateur.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non, uniquement une application ou une plateforme d’échange' },
      unknown: { label: 'Je ne sais pas ce que c’est' },
    },
  },
  seed_handling: {
    title: 'Tes mots de récupération ont-ils déjà touché un ordinateur ou un téléphone ?',
    help: 'Saisis sur un site web, enregistrés en photo, collés dans des notes ou un document en ligne.',
    options: {
      never: { label: 'Jamais, uniquement sur papier ou sur métal' },
      typed: { label: 'Oui, au moins une fois' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  backup: {
    title: 'Où se trouve la sauvegarde de ta phrase de récupération ?',
    help: 'Choisis toutes les réponses qui s’appliquent. Plusieurs copies à des endroits différents, c’est courant.',
    options: {
      'paper-one': { label: 'Une seule copie sur papier' },
      metal: { label: 'Une sauvegarde sur métal' },
      multi: { label: 'Plusieurs copies, dans des lieux séparés' },
      digital: { label: 'Une photo, une note ou un fichier dans le cloud' },
      none: { label: 'Aucune sauvegarde' },
    },
  },
  verify: {
    title: 'Quand tu envoies de la crypto, comment vérifies-tu l’adresse ?',
    options: {
      device: { label: 'Sur l’écran du portefeuille matériel' },
      computer: { label: 'Sur l’écran de mon ordinateur ou de mon téléphone' },
      na: { label: 'Je n’envoie pas de transactions' },
    },
  },
  passphrase: {
    title: 'Utilises-tu une passphrase (le « 25e mot ») sur ton portefeuille ?',
    help: 'Un mot supplémentaire que toi seul connais, qui crée des portefeuilles cachés en plus de la phrase de récupération.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non' },
      unknown: { label: 'Je n’en ai jamais entendu parler' },
    },
  },
}
