import type { RecText } from '../../content'

// Everyday tasks added for a general audience.
export const recs4: Record<string, RecText> = {
  'spot-scams': {
    title: "Apprends les trois signes d’un message d’arnaque",
    time: "~10 minutes",
    need: "Dix minutes au calme et ton téléphone.",
    why: "La plupart des gens perdent de l’argent à cause d’un message qui avait l’air vrai, pas à cause d’un pirate. Presque toutes les arnaques montrent les trois mêmes signes : on te presse, on te demande un code, un mot de passe ou un paiement, et c’est l’autre qui te contacte en premier. Une fois que tu les connais, tu repères la plupart des arnaques en quelques secondes.",
    steps: [
      "Retiens les trois signes : on te presse, on te demande un secret ou de l’argent, et c’est l’autre qui t’a contacté en premier.",
      "Si un message en montre un, arrête-toi et contacte toi-même l’entreprise via son application ou le numéro inscrit sur ta carte.",
      "Ne dicte jamais et ne saisis jamais un code parce que quelqu’un te le demande au téléphone ou dans une discussion.",
    ],
    subtasks: [
      "Relis les trois signes : l’urgence, une demande de code ou d’argent, et le fait qu’on t’ait contacté en premier.",
      "Ouvre ta messagerie ou tes SMS et trouve un message qui montre au moins un signe. Supprime-le ou signale-le.",
      "Enregistre le vrai numéro de ta banque dans tes contacts, pour ne jamais avoir à te fier à un numéro reçu par message.",
      "Fais-en une règle : tu ne cliques jamais sur un lien pour te connecter. Tu ouvres l’application ou tu saisis l’adresse toi-même.",
      "Explique les trois signes à un proche. C’est la meilleure façon de les retenir.",
    ],
    learn: [
      { q: "Et si le message vient vraiment de ma banque ?", a: "Alors tu ne perds rien à vérifier. Ferme le message et contacte la banque via son application ou le numéro inscrit sur ta carte. Une vraie banque ne s’en offusque jamais." },
      { q: "Ils connaissent déjà mon nom et mon adresse. Est-ce que ça prouve que c’est vrai ?", a: "Non. Ces informations fuitent sans cesse de sites web et s’achètent pour presque rien. Les connaître ne prouve rien." },
    ],
  },
  'messenger-lock': {
    title: "Mets un code sur WhatsApp, Signal ou Telegram",
    time: "~5 minutes",
    need: "Ton téléphone avec ton application de messagerie ouverte.",
    why: "Les criminels prennent le contrôle de comptes de messagerie en te poussant à leur transmettre un code à 6 chiffres, puis demandent de l’argent à ta famille et à tes amis en ton nom. Un code dans l’application, appelé vérification en deux étapes, les arrête même s’ils obtiennent ce code.",
    steps: [
      "Ouvre les réglages de ton application de messagerie et cherche « Vérification en deux étapes » ou « Blocage d’inscription ».",
      "Choisis un code dont tu te souviendras et ajoute une adresse e-mail de récupération si c’est proposé.",
      "Ne transmets jamais un code reçu par SMS, peu importe qui le demande.",
    ],
    subtasks: [
      "WhatsApp : Paramètres → Compte → Vérification en deux étapes → active-la et choisis un code.",
      "Signal : Paramètres → Compte → active le Blocage d’inscription. Telegram : Paramètres → Confidentialité et sécurité → Validation en deux étapes.",
      "Ajoute une adresse e-mail de récupération si l’application le propose, pour qu’un code oublié ne te bloque pas.",
      "Enregistre le code dans ton gestionnaire de mots de passe ou note-le sur papier.",
      "Préviens ta famille : si « tu » demandes un jour de l’argent par message, qu’ils t’appellent d’abord.",
    ],
    learn: [
      { q: "Pourquoi quelqu’un voudrait-il mon compte de messagerie ?", a: "Pour écrire à tes contacts en se faisant passer pour toi. « Coucou maman, j’ai perdu mon téléphone, tu peux m’envoyer de l’argent ? » marche bien mieux depuis ton vrai compte." },
    ],
  },
  'recovery-options': {
    title: "Vérifie comment tu retrouverais l’accès à ta messagerie",
    time: "~15 minutes",
    need: "Tes identifiants de messagerie, ton téléphone, un stylo et du papier.",
    why: "Un téléphone perdu ou un mot de passe oublié ne devrait pas te coûter ta boîte mail, car c’est elle qui permet de réinitialiser tout le reste. Les anciens numéros et adresses de récupération sont aussi une porte dérobée : celui qui les détient peut entrer.",
    steps: [
      "Ouvre les réglages de sécurité de ta messagerie et regarde le numéro de téléphone et l’adresse e-mail de récupération.",
      "Supprime ce que tu n’utilises plus et ajoute quelque chose que tu utilises.",
      "Imprime ou recopie les codes de secours et garde-les chez toi.",
    ],
    subtasks: [
      "Ouvre les réglages de sécurité de ton fournisseur de messagerie et cherche « Récupération » ou « Moyens de vérifier ton identité ».",
      "Vérifie le numéro de téléphone de récupération. Supprime-le s’il est ancien et corrige-le s’il est faux.",
      "Vérifie l’adresse e-mail de récupération. Ce doit être un compte que tu utilises encore et auquel tu peux te connecter.",
      "Crée des codes de secours si ton fournisseur en propose et note-les sur papier.",
      "Regarde la liste des appareils connectés et déconnecte ceux que tu ne reconnais pas.",
    ],
    learn: [
      { q: "Que sont les codes de secours ?", a: "Des codes à usage unique qui te permettent d’entrer si ton téléphone est perdu ou cassé. Chacun ne sert qu’une fois : garde la feuille en lieu sûr chez toi." },
    ],
  },
}
