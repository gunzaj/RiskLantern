import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: "Arnaques et faux messages",
    blurb:
      'Faux e-mails, faux SMS, faux agents du support et faux sites qui te piègent pour obtenir tes identifiants ou tes mots de récupération. De loin la façon la plus courante de perdre de l’argent et des comptes.',
  },
  'password-reuse': {
    name: "Mots de passe réutilisés ou divulgués",
    blurb: "Un site piraté livre aux criminels le mot de passe que tu utilises partout ailleurs. Ils l’essaient ensuite automatiquement sur ta messagerie, ta banque et ta plateforme d’échange.",
  },
  'sim-swap': {
    name: "Quelqu’un prend le contrôle de ton numéro de téléphone",
    blurb:
      'Un attaquant convainc ou corrompt ton opérateur pour transférer ton numéro sur sa propre carte SIM, et intercepte ainsi les codes SMS et les réinitialisations de tes comptes les plus importants.',
  },
  'money-takeover': {
    name: "Quelqu’un accède à ton compte bancaire ou d’investissement",
    blurb:
      'Des mots de passe volés, des codes SMS interceptés ou une réinitialisation via ta boîte mail permettent à un attaquant de se connecter à ta place et de sortir l’argent. Cela vaut pour les banques, les courtiers et les comptes de retraite.',
  },
  'investment-scams': {
    name: "Arnaques à l’investissement et faux conseillers",
    blurb: "De longues discussions amicales qui finissent par un faux placement, de fausses plateformes de trading, des conseilleurs qui promettent des « rendements garantis » et de faux agents du support. C’est la façon de perdre de l’argent qui progresse le plus vite, sans aucun piratage.",
  },
  'identity-theft': {
    name: "Quelqu’un utilise ton identité",
    blurb:
      'Des données personnelles divulguées sont réutilisées pour ouvrir des crédits, des prêts ou des contrats de téléphone à ton nom. En général, tu récupères l’argent, mais le nettoyage prend des semaines.',
  },
  'data-loss': {
    name: "Perdre ses photos, ses fichiers et ses accès",
    blurb:
      'Un téléphone en panne, un rançongiciel ou un mot de passe oublié sans moyen de récupération. Pas besoin d’attaquant : pour la plupart des gens, c’est plus probable que n’importe quel piratage ciblé.',
  },
  malware: {
    name: "Virus et applications nuisibles",
    blurb:
      'Des applications infectées, des logiciels piratés et des extensions de navigateur malveillantes peuvent voler tes mots de passe, remplacer les adresses de portefeuille que tu colles, ou espionner tout ce que tu fais.',
  },
  'remote-key-theft': {
    name: "Clés crypto volées sur ton téléphone ou ton ordinateur",
    blurb:
      'Si tes clés ou tes mots de récupération touchent un jour un ordinateur connecté à Internet, un logiciel malveillant peut les copier. C’est précisément ce que les portefeuilles matériels servent à empêcher.',
  },
  'physical-theft': {
    name: "Vol d’appareils ou de sauvegardes",
    blurb:
      'Un téléphone ou un ordinateur portable volé, un visiteur chez toi, un sac perdu avec ta sauvegarde à l’intérieur. Le risque physique augmente quand on sait que tu possèdes de la crypto.',
  },
  coercion: {
    name: "Être menacé ou volé à cause de tes cryptos",
    blurb:
      'Être menacé ou agressé parce que quelqu’un sait que tu possèdes de la crypto. Un phénomène réel et en hausse, mais concentré sur les détenteurs connus du public et possédant de grosses sommes.',
  },
  loss: {
    name: "Se retrouver bloqué pour de bon",
    blurb:
      'Un incendie, une inondation, des mots de passe oubliés, un ordinateur jeté, ou un décès sans préparation. Statistiquement, l’une des principales causes de perte définitive de crypto.',
  },
  'supply-chain': {
    name: "Un portefeuille, une application ou une mise à jour de confiance qui déraille",
    blurb:
      'Un bug ou une porte dérobée dans un portefeuille, une application ou une mise à jour à laquelle tu faisais confiance. Rare, mais cela peut toucher beaucoup d’utilisateurs à la fois.',
  },
  targeting: {
    name: "Que d’autres sachent ce que tu possèdes",
    blurb:
      'Des publications publiques, des bases de données divulguées et la diffusion d’informations personnelles relient ton nom à tes avoirs, ce qui fait passer toutes les autres menaces de cette liste d’aléatoires à ciblées.',
  },
}
