import type { UiKey } from '../en'

export const ui: Record<UiKey, string> = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern : repère tes vrais risques, protège ce qui compte',
  'meta.description':
    'RiskLantern t’aide à comprendre quelles menaces de sécurité te concernent vraiment, puis te donne un plan court et hiérarchisé : ce qu’il faut faire et ce que tu peux ignorer sans danger. Conçu surtout pour l’auto-conservation de crypto. Gratuit, privé, rien ne quitte ton navigateur.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Langue',
  'brand.home': 'Accueil RiskLantern',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Commencer →',
  'landing.eyebrow': 'Gratuit · Privé · Environ 3 minutes',
  'landing.title': 'Ton plan de sécurité personnel.',
  'landing.lead':
    'Réponds à quelques questions sur tes comptes, ton épargne et tes cryptos. RiskLantern te montre quelles menaces te concernent vraiment, quoi régler en premier et ce que tu peux laisser de côté sans risque.',
  'landing.ctaResume': 'Reprendre le questionnaire',
  'landing.ctaStart': 'Commencer le questionnaire',
  'landing.ctaPlan': 'Retour à ton plan',
  'landing.retake': 'Refaire le questionnaire',
  'landing.trust': 'Sans compte · Sans suivi · Tes réponses restent dans ton navigateur',
  'landing.sample': 'Juste pour jeter un œil ? Voir un exemple de plan →',
  'landing.how': 'Voir comment ça marche',
  'landing.stepsLabel': 'Comment ça marche',
  'landing.step1.title': 'Réponds à quelques questions',
  'landing.step1.text':
    'Sur tes comptes, ta banque, tes placements et tes cryptos. Tu ne reçois que les questions qui te concernent.',
  'landing.step2.title': 'Découvre ce qui te menace vraiment',
  'landing.step2.text':
    'Arnaques, piratages, perte d’accès : classés selon leur probabilité pour toi, pas selon les titres alarmistes.',
  'landing.step3.title': 'Suis une courte liste de tâches',
  'landing.step3.text':
    'Une douzaine d’étapes au maximum, chacune avec le temps à prévoir. Coche-les pour atteindre 1 000 points.',
  'landing.why.title': 'Tu n’as pas besoin de tout faire.',
  'landing.why.text':
    'La plupart des conseils de sécurité te disent de tout faire. Mais chaque protection répond à une menace précise, et toutes les menaces ne te concernent pas. RiskLantern pose les questions que posent les professionnels : qu’as-tu, qui pourrait le convoiter et quelle est la probabilité d’une attaque ? Puis il ne retient que les étapes qui te correspondent.',
  'landing.why.quote':
    '« Si une protection est pénible et que l’attaque qu’elle bloque est plus rare que les erreurs qu’elle provoque, c’est la mauvaise protection. »',
  'landing.why.cite': 'La règle d’or de la modélisation des menaces, d’après Shostack, l’OWASP et l’EFF',
  'landing.privacy.title': 'Privé par conception',
  'landing.privacy.text':
    'Pas de serveur, pas de compte, pas de statistiques. Tes réponses sont enregistrées uniquement dans ce navigateur, jusqu’à ce que tu les effaces depuis ton plan.',
  'landing.footer':
    'Conseils à but éducatif uniquement. S’appuie sur les recommandations publiques du NCSC, de la CISA, de l’EFF et du NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Questionnaire',
  'assessment.back': '← Retour',
  'assessment.sections': 'Sections',
  'assessment.progress': 'Progression du questionnaire',
  'assessment.groupPos': '{group} · {n} sur {total}',
  'assessment.questionOf': 'question {n} sur ~{total}',
  'assessment.hintSingle': 'Choisis une réponse, ou passe si cela ne te concerne pas',
  'assessment.hintMulti': 'Choisis toutes les réponses qui s’appliquent',
  'assessment.examples.show': 'Plus d’exemples',
  'assessment.examples.hide': 'Masquer les exemples',
  'assessment.examples.label': 'Exemples : {label}',
  'assessment.skipShow': 'Passer et voir mon plan',
  'assessment.show': 'Voir mon plan',
  'assessment.skip': 'Passer →',
  'assessment.continue': 'Continuer →',
  'group.basics': 'Les bases',
  'group.about': 'Toi',
  'group.money': 'Argent',
  'group.worries': 'Inquiétudes',
  'group.crypto': 'Crypto',

  // ── Build screen ───────────────────────────────────────────
  'build.step1': 'Tri de tes réponses',
  'build.step2': 'Évaluation des menaces pour quelqu’un comme toi',
  'build.step3': 'Rédaction d’un plan court que tu peux terminer',
  'build.title.running': 'Nous construisons ton plan',
  'build.title.sealing': 'Dernières finitions…',
  'build.title.done': 'Tout est prêt',
  'build.sub.running': 'Tout reste sur cet appareil.',
  'build.sub.done': 'Ton plan est prêt.',
  'build.skip': 'Passer',
  'build.show': 'Voir mon plan →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Ton plan',
  'plan.samplePageTitle': 'Exemple de plan',
  'plan.editAnswers': 'Modifier mes réponses',
  'plan.startOwn': 'Créer le tien',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Imprimer ou enregistrer en PDF',
  'plan.sampleBanner': 'Ceci est un exemple de plan : explore librement, rien n’est enregistré.',
  'plan.backHome': '← Retour à l’accueil',
  'plan.startOwnAssessmentLink': 'Commencer ton propre questionnaire →',
  'plan.heading': 'Tes risques, classés.',
  'plan.covered': 'Couvert',
  'plan.addressedBy': 'Traité par',
  'plan.noTask': 'Aucune tâche de ta liste ne cible directement ce risque pour l’instant.',
  'plan.worries.title': 'Et tes inquiétudes ?',
  'plan.worries.count_one': '{n} cochée',
  'plan.worries.count_other': '{n} cochées',
  'plan.worries.high': 'N° {rank} pour toi. Elle mérite ton attention.',
  'plan.worries.mid': 'N° {rank} pour toi. Réelle, mais derrière des risques plus importants.',
  'plan.worries.low': 'N° {rank} pour toi. Moins grave que ce que la plupart des gens imaginent.',
  'plan.yourPlan': 'Ton plan',
  'plan.tasksDone': '{done} sur {total} tâches terminées · seules les tâches terminées comptent',
  'plan.startWith': 'Commence par là',
  'plan.bucketCount': '{done} sur {total} tâches',
  'plan.footer': 'Terminé vaut mieux que parfait. Enregistre ton plan et refais le questionnaire quand ta vie change.',
  'plan.save': 'Enregistrer le plan en fichier',
  'plan.startOwnAssessment': 'Commencer ton propre questionnaire',
  'plan.tweak': 'Ajuster mes réponses',
  'plan.erase': 'Tout recommencer et tout effacer',

  // Task card on the plan page
  'card.doneLabel': 'Terminée : {title}',
  'card.meta': '{time} · +{points} pts',
  'card.steps': '{done}/{total} étapes',
  'card.doFirst': 'Fais d’abord « {title} » →',
  'card.showLess': 'Réduire',
  'card.why': 'Pourquoi c’est important',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'À faire aujourd’hui',
  'milestone.week': 'Cette semaine',
  'milestone.later': 'Plus tard',

  'badge.do-first.label': 'Fondation',
  'badge.do-first.hint': 'Les autres protections s’appuient sur celle-ci',
  'badge.best-value.label': 'Meilleur rapport',
  'badge.best-value.hint': 'Le plus de protection pour le temps passé',
  'badge.biggest-shield.label': 'Plus gros bouclier',
  'badge.biggest-shield.hint': 'Bloque le plus de risques de ta liste',
  'badge.easiest.label': 'Victoire facile',
  'badge.easiest.hint': 'Le moins d’effort de ta liste',

  'tier.name': 'Niveau {n} : {level}',
  'tier.level.0': 'Standard',
  'tier.level.1': 'Élevé',
  'tier.level.2': 'Ciblé',
  'tier.0.summary':
    'Tu fais face aux menaces du quotidien, comme tout le monde : arnaques, mots de passe réutilisés, appareils perdus. La bonne nouvelle : une courte liste de réflexes sans éclat en bloque presque tout. Tu peux ignorer sans risque les menaces exotiques.',
  'tier.1.summary':
    'Quelque chose te relie à de l’argent réel ou à une certaine visibilité publique : certains adversaires deviennent donc plus capables et plus tenaces. Ton plan ajoute de la redondance et de la confidentialité par-dessus les fondamentaux.',
  'tier.2.summary':
    'Ton profil signifie que certains adversaires sont capables, motivés et s’intéressent précisément à toi. Ton plan est structurel : des couches indépendantes, une séparation géographique et du durcissement, pas seulement de meilleures habitudes.',
  'tier.basis':
    'Déterminé par les sommes en jeu, ta visibilité, ton travail et tes voyages, ainsi que par tout SIM swap ou piratage de compte subi par le passé.',

  'persona.casual': 'Détenteur occasionnel',
  'persona.serious': 'Détenteur sérieux',
  'persona.high': 'Gros détenteur',
  'persona.investor': 'Investisseur',
  'persona.saver': 'Épargnant',
  'persona.retirement': 'Futur retraité',
  'persona.public': 'Personnalité publique',
  'persona.semi': 'Semi-public',
  'persona.risk': 'Profession à risque',
  'persona.traveler': 'Grand voyageur',
  'persona.family': 'Prévoyant pour ses proches',
  'persona.everyday': 'Utilisateur au quotidien',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Arnaques et faux support',
  'worry.hacking': 'Pirates qui s’introduisent dans mes comptes',
  'worry.banktakeover': 'Quelqu’un qui vide ma banque / mon courtier',
  'worry.investscam': 'Arnaques à l’investissement et faux conseillers',
  'worry.identity': 'Usurpation d’identité',
  'worry.simswap': 'SIM swap',
  'worry.malware': 'Logiciels malveillants et virus',
  'worry.theft': 'Vol d’appareils ou de sauvegardes',
  'worry.coercion': 'Agression physique',
  'worry.loss': 'Perdre moi-même l’accès',
  'worry.dataloss': 'Perdre mes photos et mes fichiers',
  'worry.vendor': 'Défaillance du fabricant de mon portefeuille',
  'worry.privacy': 'Que des gens découvrent ce que je possède',

  // ── Task detail (page + sheet) ─────────────────────────────
  'task.buildsOn': 'Cette tâche s’appuie sur',
  'task.buildsOnAfter': 'Fais-la d’abord, puis reviens ici.',
  'task.done': 'Terminé',
  'task.need': 'Il te faudra :',
  'task.why': 'Pourquoi c’est important',
  'task.warning': 'Attention.',
  'task.new': 'Nouveau sur le sujet ?',
  'task.tools': 'Outils',
  'task.builtIn': 'Options intégrées',
  'task.goodPick': 'Bon premier choix',
  'task.lookFor': 'Comment reconnaître un outil fiable',
  'task.stepByStep': 'Pas à pas',
  'task.howTo': 'Comment faire',
  'task.progress': '{done} sur {total}',
  'task.progressDone': '{done} sur {total} · tâche terminée',
  'task.shortVersion': 'En bref',
  'task.defends': 'Protège contre',

  'sheet.doneUndo': '✓ Terminé · annuler',
  'sheet.markDone': 'Marquer comme terminée',
  'sheet.close': 'Fermer',
  'sheet.progress': 'Progression de la tâche',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle': 'Copie une consigne à coller dans n’importe quel assistant IA pour en savoir plus',
  'promptbox.copied': 'Copié ✓',
  'promptbox.copyCompact': 'Copier la consigne IA',
  'promptbox.learn': 'En savoir plus avec l’IA',
  'promptbox.copy': 'Copier la consigne',
  'promptbox.help':
    'Colle-la dans ChatGPT, Claude, Gemini ou n’importe quelle IA de ton choix pour obtenir une explication adaptée aux débutants de cette tâche précise.',

  // The prompt itself. It is pasted into an AI assistant, so the translation
  // should be written in the target language: the AI then answers in it.
  'prompt.intro':
    'Je veux apprendre à réaliser correctement cette tâche de sécurité. Joue le rôle d’un coach en sécurité patient, qui s’exprime simplement, pour un débutant sans connaissances techniques. Réponds-moi en français.',
  'prompt.task': 'Ma tâche : « {title} » (temps nécessaire : {time}).',
  'prompt.why': 'Pourquoi c’est important : {why}',
  'prompt.steps': 'Les étapes que je prévois de suivre :',
  'prompt.warning': 'Avertissement important qu’on m’a donné : {warning}',
  'prompt.defends': 'Elle protège contre : {threats}.',
  'prompt.toolsHead': 'Les outils entre lesquels je dois choisir :',
  'prompt.toolsAsk':
    'Choisir le bon outil est le moment où je risque le plus de rester bloqué, alors aide-moi à décider : demande-moi quels appareils et quels systèmes d’exploitation j’utilise, si je préfère une option gratuite ou open source ou si cela ne me dérange pas de payer un peu pour des fonctions supplémentaires, et quelles fonctions comptent le plus pour moi (par exemple la simplicité d’utilisation, le partage en famille, la synchronisation entre appareils, les audits, l’assistance). Compare ensuite les options ci-dessus précisément sur ces points, recommande-moi celle qui me convient le mieux ainsi qu’une seconde option, et explique-moi comment démarrer avec ton choix.',
  'prompt.please': 'Merci de :',
  'prompt.ask.explain': 'M’expliquer en termes simples pourquoi cette tâche est importante et ce qui peut mal tourner sans elle.',
  'prompt.ask.pick':
    'M’aider à choisir le bon outil dans la liste (en me demandant d’abord mes appareils, mon budget et les fonctions indispensables).',
  'prompt.ask.walk': 'Me guider dans la tâche pas à pas, en partant du principe que je suis un parfait débutant.',
  'prompt.ask.mistakes': 'Me mettre en garde contre les 2 ou 3 erreurs les plus courantes dans ce domaine.',
  'prompt.ask.verify': 'Me dire comment vérifier que je l’ai bien faite une fois terminé.',
  'prompt.outro':
    'Pas de jargon, un ton encourageant, et moins de 400 mots environ. Pose-moi d’abord une question de clarification si mon appareil ou ma situation change les instructions (par exemple iPhone ou Android, Mac ou Windows).',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'Ta lanterne',
  'lantern.pointsSuffix': '/ {max} points',
  'lantern.next': '{points} pts avant « {name} »',
  'lantern.lit': 'en lumière',
  'lantern.dark': 'dans l’ombre',
  'lantern.stage.unlit.name': 'Éteinte',
  'lantern.stage.unlit.sub': 'Tous les risques sont encore dans le noir.',
  'lantern.stage.ember.name': 'Braise',
  'lantern.stage.ember.sub': 'Une première étincelle. Continue.',
  'lantern.stage.flickering.name': 'Vacillante',
  'lantern.stage.flickering.sub': 'La flamme a pris.',
  'lantern.stage.glowing.name': 'Rayonnante',
  'lantern.stage.glowing.sub': 'Tu vois maintenant les plus gros risques.',
  'lantern.stage.radiant.name': 'Éclatante',
  'lantern.stage.radiant.sub': 'Presque rien ne t’échappe.',
  'lantern.stage.full.name': 'Pleine lumière',
  'lantern.stage.full.sub': 'Toutes les tâches sont faites. Plus rien dans l’ombre.',

  'rail.label': 'Progression',
  'rail.unlock_one': 'Termine encore {n} tâche pour révéler ton score',
  'rail.unlock_other': 'Termine encore {n} tâches pour révéler ton score',
  'rail.unlocked': 'Score de sécurité débloqué',
  'rail.bannerPartial':
    'Seules les tâches terminées comptent : les étapes isolées n’ajoutent rien tant que la tâche entière n’est pas faite.',
  'rail.bannerAll': 'Tout ce qui figure sur ta liste est terminé.',
  'rail.gotIt': 'Compris',

  'cel.title': 'Pleine lumière.',
  'cel.aria': 'Score de {score} sur {score}',
  'cel.msg':
    'Toutes les tâches de ta liste sont terminées. Revois ton plan quand ta vie change : nouvel emploi, solde plus important, nouveau téléphone.',
  'cel.close': 'Retour au plan',
  'cel.save': 'Enregistrer le plan',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Niveau de risque · fais glisser le cadran',
  'dial.label': 'Niveau de risque',
  'dial.valueText': '{name}, {n} sur 3',
  'dial.mine': 'Voici ton résultat.',
  'dial.exploring': 'Tu explores « {name} ». Ton résultat reste {mine}.',
  'dial.backToMine': 'Revenir au mien',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Maintiens pour tout effacer',
  'erase.erased': 'Effacé',
  'erase.almost': 'Presque terminé…',
  'erase.keep': 'Continue à maintenir…',
  'erase.toast': 'Effacé de ce navigateur',
  'erase.hint':
    'Maintiens un instant pour effacer tes réponses et ta progression de ce navigateur. Cette action est irréversible.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Une erreur s’est produite',
  'error.text':
    'Une erreur inattendue est survenue. Tes réponses restent dans ce navigateur : recharge la page pour reprendre là où tu en étais.',
  'error.reload': 'Recharger',
  'notFound.title': 'Page introuvable',
  'notFound.text': 'Cette page n’existe pas. Ton plan et tes réponses sont toujours en sécurité dans ce navigateur.',
  'notFound.back': 'Retour en lieu sûr',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'Plan RiskLantern',
  'export.saved': 'Enregistré le {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} tâche',
  'export.tasks_other': '{n} tâches',
  'export.pts': '+{points} pts',
  'export.wtag.high': 'vrai risque',
  'export.wtag.mid': 'réel',
  'export.wtag.low': 'moindre',
  'export.worry.high': 'Oui, c’est le n° {rank} sur {total} pour toi. Elle mérite ton attention.',
  'export.worry.mid': 'Réelle, mais seulement n° {rank} sur {total} pour toi : derrière des risques plus probables.',
  'export.worry.low':
    'Moins grave que ce que la plupart des gens imaginent : n° {rank} sur {total}. Ton plan se concentre d’abord ailleurs.',
  'export.scoreSuffix': '/ {max} points',
  'export.progressNote':
    'Seules les tâches terminées comptent pour le score : cocher des étapes isolées ne change rien tant que toutes les étapes de la tâche ne sont pas faites. Ta progression est enregistrée par ce fichier dans le stockage de ton navigateur.',
  'export.scoreNote':
    'Les {max} points mesurent la part de ton propre plan que tu as terminée, pas ton niveau de sécurité dans l’absolu.',
  'export.reset': 'Tout décocher',
  'export.footer':
    'Conseils à but éducatif uniquement, ne constituant pas un conseil financier ni un avis professionnel en sécurité. Généré par RiskLantern.',
  'export.aiSummary': 'En savoir plus avec l’IA : copie cette consigne',
  'export.defends': 'Protège contre : {list}',
  'export.tools': 'Outils : {list}',
  'export.markDone': 'Marquer « {title} » comme terminée',
  // Used by the script inside the exported file
  'export.js.tasksDone': '{done} sur {total} tâches terminées.',
  'export.js.stepsDone': '{done} sur {total}',
  'export.js.complete': 'terminé',
  'export.js.locked_one':
    'Score de sécurité verrouillé : termine encore {n} tâche pour le révéler. Les étapes isolées ne comptent pas tant que la tâche entière n’est pas faite.',
  'export.js.locked_other':
    'Score de sécurité verrouillé : termine encore {n} tâches pour le révéler. Les étapes isolées ne comptent pas tant que la tâche entière n’est pas faite.',
  'export.js.confirm': 'Décocher tous les éléments de ce plan ?',
}
