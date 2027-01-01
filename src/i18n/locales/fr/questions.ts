import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Où gardes-tu tes mots de passe ?',
    help: 'Un gestionnaire de mots de passe est une application qui retient tous tes mots de passe à ta place. Comme ça, chaque compte peut avoir le sien.',
    options: {
      all: { label: 'Dans un gestionnaire de mots de passe, pour tous mes comptes', hint: 'Bitwarden, 1Password, Trousseau iCloud…' },
      some: { label: 'Dans un gestionnaire de mots de passe, mais seulement pour certains comptes' },
      browser: { label: 'Mon navigateur les enregistre pour moi', hint: 'Chrome, Safari, Edge…' },
      none: { label: 'Je les retiens ou je les note', hint: 'De tête, sur papier, dans une appli de notes' },
    },
  },
  email_mfa: {
    title: 'De quoi as-tu besoin pour te connecter à ta boîte mail principale, en plus du mot de passe ?',
    help: 'Ta boîte mail est la clé de tout le reste : celui qui y entre peut changer tes autres mots de passe. Beaucoup de comptes ont plusieurs de ces protections activées en même temps. Coche toutes celles que tu utilises.',
    options: {
      none: { label: 'Rien d’autre, juste le mot de passe' },
      sms: { label: 'Un code reçu par SMS' },
      app: { label: 'Un code donné par une appli sur mon téléphone', hint: 'On appelle ça une application d’authentification : Google Authenticator, Authy…' },
      push: { label: 'J’appuie sur « Oui, c’est moi » sur mon téléphone', hint: 'Une fenêtre envoyée par Google, Microsoft ou Apple' },
      key: { label: 'Mon empreinte digitale, mon visage ou une clé de sécurité', hint: 'On appelle ça une clé d’accès (passkey) : Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  sms_money: {
    title: 'Ta banque, ou un autre compte où tu as de l’argent, t’envoie-t-elle des codes de connexion par SMS ?',
    help: 'Banque, appli de placement, plateforme d’échange de crypto. Les codes envoyés par SMS sont les plus faciles à voler pour les escrocs.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  updates: {
    title: 'Ton téléphone et ton ordinateur installent-ils les mises à jour tout seuls ?',
    help: 'Les mises à jour bouchent des failles de sécurité que les escrocs connaissent déjà. Les téléphones se mettent souvent à jour tout seuls ; les ordinateurs attendent souvent que tu cliques.',
    options: {
      yes: { label: 'Oui, tous mes appareils', hint: 'Choisis aussi cette réponse si tu n’as qu’un téléphone' },
      phone: { label: 'Mon téléphone oui, mon ordinateur non' },
      computer: { label: 'Mon ordinateur oui, mon téléphone non' },
      no: { label: 'Aucun des deux. Je le fais plus tard ou pas du tout' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  device_backup: {
    title: 'Si ton téléphone cassait ou se perdait demain, aurais-tu encore tes photos et tes fichiers ?',
    help: 'Une sauvegarde est une deuxième copie qui se fait automatiquement, par exemple en ligne ou sur un ordinateur.',
    options: {
      yes: { label: 'Oui, tout est copié automatiquement' },
      partial: { label: 'Une partie, mais pas tout' },
      no: { label: 'Non, ils n’existent que sur mon téléphone' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  past_incidents: {
    title: 'Est-ce que l’une de ces choses t’est déjà arrivée ?',
    help: 'Quand on s’est fait avoir une fois, on a plus de chances d’être visé à nouveau.',
    options: {
      phished: { label: 'Je me suis fait piéger par une arnaque ou un faux message' },
      simswap: { label: 'Quelqu’un a pris le contrôle de mon numéro de téléphone', hint: 'On appelle ça un SIM swap' },
      hacked: { label: 'Quelqu’un est entré dans l’un de mes comptes' },
      breach: { label: 'Une entreprise dont je suis client s’est fait voler mes données, ou les a laissé fuiter', hint: 'On appelle ça une fuite de données' },
      stolen: { label: 'On m’a volé mon téléphone, mon ordinateur ou mon portefeuille' },
      nothing: { label: 'Non, rien de tout ça' },
    },
  },
  incident_recent: {
    title: 'Lesquelles de ces choses sont arrivées au cours des 30 derniers jours ?',
    help: 'Un incident récent place des étapes urgentes tout en haut de ton plan. Les incidents plus anciens comptent toujours dans tes risques.',
    options: {
      phished: { label: 'Je me suis fait piéger par une arnaque ou un faux message' },
      hacked: { label: 'Quelqu’un est entré dans l’un de mes comptes' },
      stolen: { label: 'On m’a volé mon téléphone, mon ordinateur ou mon portefeuille' },
      none: { label: 'Aucune, c’était il y a plus longtemps' },
    },
  },
  family: {
    title: 'S’il t’arrivait quelque chose, quelqu’un d’autre aurait-il besoin d’accéder à ton argent ou à tes comptes ?',
    help: 'Par exemple ton conjoint, tes enfants ou d’autres proches.',
    options: {
      no: { label: 'Non, seulement moi' },
      yes: { label: 'Oui, quelqu’un en aurait besoin' },
    },
  },
  travel: {
    title: 'Tu voyages à l’étranger combien de fois par an ?',
    help: 'Compte chaque voyage à l’étranger, pour le travail ou les vacances. Les contrôles aux frontières et les réseaux Wi-Fi inconnus font courir plus de risques à tes appareils.',
    options: {
      no: { label: 'Jamais, ou une à deux fois par an' },
      often: { label: 'Trois fois par an ou plus' },
    },
  },
  public_profile: {
    title: 'D’autres personnes savent-elles que tu as de la crypto ou beaucoup d’argent ?',
    help: 'Par exemple à cause de ce que tu publies en ligne, d’un pseudo connu, de prises de parole lors d’événements, ou parce que tu possèdes une entreprise.',
    options: {
      no: { label: 'Non, je le garde pour moi' },
      somewhat: { label: 'Quelques personnes le savent', hint: 'Des amis, la famille, une publication en ligne de temps en temps' },
      yes: { label: 'Oui, c’est public', hint: 'J’en parle en ligne ou je suis connu pour ça' },
    },
  },
  at_risk: {
    title: 'Ton métier ou ton engagement militant pourrait-il faire de toi une cible ?',
    help: 'Par exemple les journalistes, les militants, les défenseurs des droits humains et les dirigeants connus.',
    options: {
      no: { label: 'Non' },
      yes: { label: 'Oui' },
    },
  },
  money_accounts: {
    title: 'Qu’as-tu parmi ces choses ?',
    help: 'Coche tout ce que tu as. Les questions suivantes dépendent de ta réponse.',
    options: {
      bank: { label: 'Un compte en banque ou un compte d’épargne' },
      broker: { label: 'Des placements : actions, fonds, ETF', hint: 'Dans une appli de trading ou chez un courtier' },
      retirement: { label: 'Un compte d’épargne retraite', hint: 'PER, PERCO, retraite d’entreprise' },
      crypto: { label: 'De la crypto : Bitcoin, Ethereum ou d’autres monnaies', hint: 'Sur une plateforme d’échange, dans une appli ou sur un appareil' },
      none: { label: 'Rien de tout ça' },
    },
  },
  invest_size: {
    title: 'À peu près combien y a-t-il en tout sur tes comptes en banque et tes placements ?',
    help: 'Ne compte pas la crypto, on te pose la question plus tard. Une estimation à la louche suffit. Toi seul peux voir cette réponse.',
    options: {
      small: { label: 'Moins de 10 000 €' },
      medium: { label: 'De 10 000 € à 100 000 €' },
      large: { label: 'Plus de 100 000 €' },
    },
  },
  money_mfa: {
    title: 'De quoi as-tu besoin pour te connecter à ton compte d’argent le plus important, en plus du mot de passe ?',
    help: 'Pense au compte en banque ou au compte de placement que tu voudrais le moins perdre. Coche tout ce que tu utilises.',
    options: {
      none: { label: 'Rien d’autre, juste le mot de passe' },
      sms: { label: 'Un code reçu par SMS' },
      app: { label: 'Un code donné par une appli sur mon téléphone', hint: 'On appelle ça une application d’authentification. Ou alors un code donné par l’appli de ma banque' },
      push: { label: 'Je confirme la connexion dans l’appli de ma banque', hint: 'Une fenêtre me demande « Est-ce bien toi ? »' },
      key: { label: 'Mon empreinte digitale, mon visage ou une clé de sécurité', hint: 'On appelle ça une clé d’accès (passkey) : Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  money_alerts: {
    title: 'Reçois-tu tout de suite un message quand de l’argent sort de ton compte ?',
    help: 'Une notification, un SMS ou un e-mail à chaque paiement, virement ou nouvelle connexion.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  worries: {
    title: 'Qu’est-ce qui t’inquiète le plus ?',
    help: 'Coche tout ce qui t’inquiète, ou « Je ne sais pas ». On compare tes inquiétudes avec ce qui arrive vraiment aux gens.',
    options: {
      scams: { label: 'Les arnaques et les faux appels du service client' },
      hackers: { label: 'Que quelqu’un entre de force dans mes comptes' },
      banktakeover: { label: 'Que quelqu’un vide mon compte en banque ou mes placements' },
      investscam: { label: 'Les faux placements et les faux conseillers' },
      identity: { label: 'Que quelqu’un se fasse passer pour moi', hint: 'Usurpation d’identité' },
      simswap: { label: 'Que quelqu’un prenne le contrôle de mon numéro de téléphone', hint: 'SIM swap' },
      malware: { label: 'Un virus sur mon téléphone ou mon ordinateur' },
      theft: { label: 'Qu’on me vole mes appareils ou mes sauvegardes' },
      violence: { label: 'Être menacé ou agressé en personne pour être volé' },
      losing: { label: 'Me retrouver bloqué hors de mes comptes ou de ma crypto' },
      dataloss: { label: 'Perdre mes photos et mes fichiers' },
      vendor: { label: 'Que l’entreprise derrière mon portefeuille crypto fasse faillite' },
      privacy: { label: 'Que des gens découvrent ce que je possède' },
      unsure: { label: 'Je ne sais pas, montre-moi ce qui compte' },
    },
  },
  crypto_holdings: {
    title: 'À peu près combien de crypto as-tu ?',
    help: 'Une estimation à la louche suffit. Toi seul peux voir cette réponse.',
    options: {
      none: { label: 'Aucune' },
      small: { label: 'Moins de 1 000 €', hint: 'De l’argent de poche' },
      medium: { label: 'De 1 000 € à 50 000 €', hint: 'Une épargne qui compte' },
      large: { label: 'Plus de 50 000 €', hint: 'Une somme qui change une vie' },
    },
  },
  crypto_where: {
    title: 'Où se trouve ta crypto ?',
    help: 'Coche tous les endroits que tu utilises. Sur une plateforme d’échange, une entreprise garde ta crypto pour toi. Dans une appli de portefeuille ou sur un portefeuille matériel, c’est toi qui la gardes.',
    options: {
      exchange: { label: 'Chez une entreprise, sur une plateforme d’échange ou une appli de trading', hint: 'Je me connecte avec un e-mail et un mot de passe : Coinbase, Binance, Kraken…' },
      hot: { label: 'Dans une appli de portefeuille sur mon téléphone ou mon ordinateur', hint: 'On appelle ça un portefeuille chaud (hot wallet) : MetaMask, Trust Wallet, Phantom…' },
      cold: { label: 'Sur un portefeuille matériel', hint: 'Un petit appareil à part, aussi appelé portefeuille froid (cold wallet) : Trezor, Ledger…' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  backup: {
    title: 'Où gardes-tu tes mots de récupération ?',
    help: 'Les mots de récupération sont les 12 à 24 mots que ton portefeuille t’a montrés quand tu l’as installé (on dit aussi phrase de récupération ou seed phrase). Ils te permettent de retrouver ta crypto si tu perds ton téléphone ou ton appareil. Coche tous les endroits où il en existe une copie.',
    options: {
      'paper-one': { label: 'Sur une seule feuille de papier' },
      multi: { label: 'Plusieurs copies, à des endroits différents' },
      metal: { label: 'Frappés ou gravés dans du métal', hint: 'Une plaque ou une capsule en acier' },
      digital: { label: 'En photo ou en capture d’écran', hint: 'Sur mon téléphone ou mon ordinateur' },
      cloud: { label: 'Dans un espace de stockage en ligne, une appli de notes ou un e-mail', hint: 'iCloud, Google Drive, Dropbox, Notes…' },
      pm: { label: 'Dans mon gestionnaire de mots de passe', hint: 'Bitwarden, 1Password…' },
      none: { label: 'Nulle part, je n’ai aucune copie' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  seed_handling: {
    title: 'As-tu déjà tapé tes mots de récupération sur un téléphone, un ordinateur ou un site web ?',
    help: 'Les mots de récupération sont les 12 à 24 mots que tu as reçus en installant ton portefeuille. Toute personne qui les voit peut prendre ta crypto. Il ne faut donc jamais les taper, les photographier ni les envoyer où que ce soit.',
    options: {
      never: { label: 'Non, jamais' },
      typed: { label: 'Oui, au moins une fois' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  seed_where: {
    title: 'Où les as-tu tapés ?',
    help: 'Coche tous les endroits qui correspondent. Si tu n’es pas sûr de les avoir déjà tapés, coche les endroits où cela a pu arriver. Installer une appli de portefeuille avec ses propres mots est normal. Partout ailleurs, ça ne l’est pas.',
    options: {
      'hot-app': { label: 'Dans l’appli de portefeuille à laquelle ces mots appartiennent', hint: 'Pour installer ou restaurer un portefeuille sur une appli : MetaMask, Trust Wallet, Phantom…' },
      'hw-device': { label: 'Les mots de mon portefeuille matériel, sur un téléphone ou un ordinateur', hint: 'Par exemple pour l’« importer » ou le « synchroniser » dans une appli' },
      site: { label: 'Sur un site web, dans un formulaire ou dans un chat', hint: 'Y compris un chat de « support », un e-mail ou une fenêtre pop-up' },
      shared: { label: 'Je les ai donnés ou envoyés à quelqu’un', hint: 'Y compris à un « agent du support » ou à quelqu’un qui proposait son aide' },
      unsure: { label: 'Je ne sais pas' },
    },
  },
  verify: {
    title: 'Avant d’envoyer de la crypto, où vérifies-tu l’adresse ?',
    help: 'L’adresse est le long code qui indique où va ta crypto. Un virus peut la remplacer sur ton écran sans que tu le remarques.',
    options: {
      device: { label: 'Sur l’écran de mon portefeuille matériel' },
      computer: { label: 'Sur l’écran de mon téléphone ou de mon ordinateur' },
      skip: { label: 'Je ne la vérifie pas vraiment' },
      na: { label: 'Je n’envoie jamais de crypto' },
    },
  },
  passphrase: {
    title: 'As-tu ajouté une passphrase à ton portefeuille matériel ?',
    help: 'Une passphrase est un mot secret en plus, que tu choisis toi-même et qui s’ajoute à tes mots de récupération (on l’appelle parfois le « 25e mot »). Ce n’est pas ton code PIN.',
    options: {
      yes: { label: 'Oui' },
      no: { label: 'Non' },
      unknown: { label: 'Je ne sais pas ce que c’est' },
    },
  },
}
