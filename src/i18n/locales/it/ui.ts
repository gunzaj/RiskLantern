import type { UiKey } from '../en'

export const ui: Record<UiKey, string> = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern: scopri i tuoi rischi reali, proteggi ciò che conta',
  'meta.description':
    'RiskLantern ti aiuta a capire quali minacce alla sicurezza ti riguardano davvero, poi ti dà un piano breve e ordinato per priorità: cosa fare e cosa puoi tranquillamente saltare. Pensato soprattutto per chi custodisce da sé le proprie crypto. Gratuito, privato, nulla esce dal tuo browser.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Lingua',
  'brand.home': 'Home di RiskLantern',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Inizia →',
  'landing.eyebrow': 'Gratuito · Privato · Circa 3 minuti',
  'landing.title': 'Il tuo piano di sicurezza personale.',
  'landing.lead':
    'Rispondi a poche domande sui tuoi conti, i tuoi risparmi e le tue crypto. RiskLantern ti mostra quali minacce ti riguardano davvero, cosa sistemare per primo e cosa puoi tranquillamente saltare.',
  'landing.ctaResume': 'Riprendi la valutazione',
  'landing.ctaStart': 'Inizia la valutazione',
  'landing.ctaPlan': 'Torna al tuo piano',
  'landing.retake': 'Rifai la valutazione',
  'landing.trust': 'Nessun account · Nessun tracciamento · Le risposte restano nel tuo browser',
  'landing.sample': 'Vuoi solo dare un’occhiata? Guarda un piano di esempio →',
  'landing.how': 'Scopri come funziona',
  'landing.stepsLabel': 'Come funziona',
  'landing.step1.title': 'Rispondi a poche domande',
  'landing.step1.text':
    'Sui tuoi conti, la banca, gli investimenti e le crypto. Ricevi solo le domande che ti riguardano.',
  'landing.step2.title': 'Scopri cosa ti minaccia davvero',
  'landing.step2.text':
    'Truffe, attacchi informatici, perdita di accesso: in ordine di probabilità per te, non in base ai titoli allarmistici.',
  'landing.step3.title': 'Segui una breve lista di cose da fare',
  'landing.step3.text':
    'Al massimo una dozzina di passaggi, ciascuno con il tempo stimato. Spuntali fino a 1000 punti.',
  'landing.why.title': 'Non devi fare tutto.',
  'landing.why.text':
    'La maggior parte dei consigli di sicurezza ti dice di fare tutto. Ma ogni protezione risponde a una minaccia precisa, e non tutte le minacce ti riguardano. RiskLantern fa le domande che fanno i professionisti: cosa possiedi, chi lo vorrebbe e quanto è probabile un attacco? Poi sceglie solo i passaggi adatti a te.',
  'landing.why.quote':
    '«Se una protezione è fastidiosa e l’attacco che blocca è più raro degli errori che la protezione stessa provoca, è la protezione sbagliata.»',
  'landing.why.cite': 'La regola d’oro del threat modeling, secondo Shostack, OWASP ed EFF',
  'landing.privacy.title': 'Privato fin dalla progettazione',
  'landing.privacy.text':
    'Nessun server, nessun account, nessuna statistica di utilizzo. Le tue risposte vengono salvate solo in questo browser, finché non le cancelli dal tuo piano.',
  'landing.footer':
    'Solo a scopo educativo. Si basa sulle indicazioni pubbliche di NCSC, CISA, EFF e NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Valutazione',
  'assessment.back': '← Indietro',
  'assessment.sections': 'Sezioni',
  'assessment.progress': 'Avanzamento della valutazione',
  'assessment.groupPos': '{group} · {n} di {total}',
  'assessment.questionOf': 'domanda {n} di ~{total}',
  'assessment.hintSingle': 'Scegline una, oppure salta se non ti riguarda',
  'assessment.hintMulti': 'Scegli tutte quelle che ti riguardano',
  'assessment.examples.show': 'Altri esempi',
  'assessment.examples.hide': 'Nascondi esempi',
  'assessment.examples.label': 'Esempi: {label}',
  'assessment.skipShow': 'Salta e mostra il mio piano',
  'assessment.show': 'Mostra il mio piano',
  'assessment.skip': 'Salta →',
  'assessment.continue': 'Continua →',
  'group.basics': 'Le basi',
  'group.about': 'Su di te',
  'group.money': 'Soldi',
  'group.worries': 'Preoccupazioni',
  'group.crypto': 'Crypto',

  // ── Build screen ───────────────────────────────────────────
  'build.step1': 'Ordino le tue risposte',
  'build.step2': 'Valuto le minacce per una persona come te',
  'build.step3': 'Preparo un piano breve che puoi finire',
  'build.title.running': 'Sto costruendo il tuo piano',
  'build.title.sealing': 'Sto mettendo tutto al sicuro…',
  'build.title.done': 'È tutto pronto',
  'build.sub.running': 'Tutto resta su questo dispositivo.',
  'build.sub.done': 'Il tuo piano è pronto.',
  'build.skip': 'Salta',
  'build.show': 'Mostra il mio piano →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Il tuo piano',
  'plan.samplePageTitle': 'Piano di esempio',
  'plan.editAnswers': 'Modifica le risposte',
  'plan.startOwn': 'Crea il tuo',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Stampa o salva come PDF',
  'plan.sampleBanner': 'Questo è un piano di esempio: esplora liberamente, non viene salvato nulla.',
  'plan.backHome': '← Torna alla home',
  'plan.startOwnAssessmentLink': 'Inizia la tua valutazione →',
  'plan.heading': 'I tuoi rischi, in ordine.',
  'plan.covered': 'Coperto',
  'plan.addressedBy': 'Affrontato da',
  'plan.noTask': 'Nessuna attività nella tua lista lo affronta direttamente, per ora.',
  'plan.worries.title': 'E le tue preoccupazioni?',
  'plan.worries.count_one': '{n} selezionata',
  'plan.worries.count_other': '{n} selezionate',
  'plan.worries.high': 'N. {rank} per te. Vale la pena preoccuparsene.',
  'plan.worries.mid': 'N. {rank} per te. Reale, ma dietro a cose più grandi.',
  'plan.worries.low': 'N. {rank} per te. Più in basso di quanto molti si aspettino.',
  'plan.yourPlan': 'Il tuo piano',
  'plan.tasksDone': '{done} attività su {total} completate · contano solo quelle finite',
  'plan.startWith': 'Parti da qui',
  'plan.bucketCount': '{done} attività su {total}',
  'plan.footer': 'Finire vale più che essere perfetti. Salva il tuo piano e rifallo quando la vita cambia.',
  'plan.save': 'Salva il piano come file',
  'plan.startOwnAssessment': 'Inizia la tua valutazione',
  'plan.tweak': 'Ritocca le risposte',
  'plan.erase': 'Ricomincia e cancella tutto',

  // Task card on the plan page
  'card.doneLabel': 'Fatto: {title}',
  'card.meta': '{time} · +{points} pt',
  'card.steps': '{done}/{total} passaggi',
  'card.doFirst': 'Prima fai «{title}» →',
  'card.showLess': 'Mostra meno',
  'card.why': 'Perché è importante',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'Da fare oggi',
  'milestone.week': 'Questa settimana',
  'milestone.later': 'Più avanti',

  'badge.do-first.label': 'Fondamenta',
  'badge.do-first.hint': 'Le altre protezioni si appoggiano a questa',
  'badge.best-value.label': 'Miglior resa',
  'badge.best-value.hint': 'La massima protezione per il tempo che richiede',
  'badge.biggest-shield.label': 'Scudo più grande',
  'badge.biggest-shield.hint': 'Blocca più rischi di tutti nella tua lista',
  'badge.easiest.label': 'Vittoria facile',
  'badge.easiest.hint': 'Il minimo sforzo nella tua lista',

  'tier.name': 'Livello {n}: {level}',
  'tier.level.0': 'Standard',
  'tier.level.1': 'Elevato',
  'tier.level.2': 'Mirato',
  'tier.0.summary':
    'Affronti le minacce di tutti i giorni, quelle che riguardano chiunque: truffe, password riutilizzate, dispositivi smarriti. La buona notizia: poche abitudini noiose bloccano quasi tutto. Puoi ignorare senza problemi le cose esotiche.',
  'tier.1.summary':
    'Qualcosa ti collega a denaro vero o a una certa visibilità pubblica, quindi alcuni avversari diventano più capaci e più insistenti. Il tuo piano aggiunge ridondanza e riservatezza alle basi.',
  'tier.2.summary':
    'Il tuo profilo fa sì che alcuni avversari siano capaci, motivati e interessati proprio a te. Il tuo piano è strutturale: livelli indipendenti, separazione geografica e rafforzamento, non solo abitudini migliori.',
  'tier.basis':
    'Stabilito in base a quanto denaro è in gioco, a quanto sei visibile, al tuo lavoro e ai tuoi viaggi, e a eventuali SIM swap o furti di account già subiti.',

  'persona.casual': 'Chi detiene per hobby',
  'persona.serious': 'Chi detiene sul serio',
  'persona.high': 'Chi detiene grandi somme',
  'persona.investor': 'Investitore',
  'persona.saver': 'Risparmiatore',
  'persona.retirement': 'Chi pianifica la pensione',
  'persona.public': 'Personaggio pubblico',
  'persona.semi': 'Semi-pubblico',
  'persona.risk': 'Professione a rischio',
  'persona.traveler': 'Viaggiatore frequente',
  'persona.family': 'Chi pianifica per la famiglia',
  'persona.everyday': 'Utente di tutti i giorni',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Truffe e finta assistenza',
  'worry.hacking': 'Hacker che entrano nei miei account',
  'worry.banktakeover': 'Qualcuno che svuota il mio conto in banca o presso il broker',
  'worry.investscam': 'Truffe sugli investimenti e finti consulenti',
  'worry.identity': 'Furto d’identità',
  'worry.simswap': 'SIM swap',
  'worry.malware': 'Malware e virus',
  'worry.theft': 'Furto di dispositivi o backup',
  'worry.coercion': 'Aggressione fisica',
  'worry.loss': 'Perdere l’accesso per colpa mia',
  'worry.dataloss': 'Perdere foto e file',
  'worry.vendor': 'Che l’azienda del mio wallet mi deluda',
  'worry.privacy': 'Che la gente scopra cosa possiedo',

  // ── Task detail (page + sheet) ─────────────────────────────
  'task.buildsOn': 'Questa attività si basa su',
  'task.buildsOnAfter': 'Fai prima quella, poi torna qui.',
  'task.done': 'Fatto',
  'task.need': 'Ti servirà:',
  'task.why': 'Perché è importante',
  'task.warning': 'Attenzione.',
  'task.new': 'Sei alle prime armi?',
  'task.tools': 'Strumenti',
  'task.builtIn': 'Opzioni già integrate',
  'task.goodPick': 'Buona prima scelta',
  'task.lookFor': 'Come riconoscerne uno affidabile',
  'task.stepByStep': 'Passo dopo passo',
  'task.howTo': 'Come si fa',
  'task.progress': '{done} di {total}',
  'task.progressDone': '{done} di {total} · attività completata',
  'task.shortVersion': 'In breve',
  'task.defends': 'Ti difende da',

  'sheet.doneUndo': '✓ Fatto · annulla',
  'sheet.markDone': 'Segna come fatta',
  'sheet.close': 'Chiudi',
  'sheet.progress': 'Avanzamento dell’attività',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle': 'Copia un prompt da incollare in qualsiasi assistente AI per saperne di più',
  'promptbox.copied': 'Copiato ✓',
  'promptbox.copyCompact': 'Copia il prompt per l’AI',
  'promptbox.learn': 'Approfondisci con l’AI',
  'promptbox.copy': 'Copia il prompt',
  'promptbox.help':
    'Incollalo in ChatGPT, Claude, Gemini o qualsiasi AI preferisci per avere una guida adatta ai principianti proprio su questa attività.',

  // The prompt itself. It is pasted into an AI assistant, so the translation
  // should be written in the target language: the AI then answers in it.
  'prompt.intro':
    'Voglio imparare a svolgere correttamente questa attività di sicurezza. Comportati come un coach della sicurezza paziente, che parla in modo semplice, per un principiante senza competenze tecniche. Rispondimi in italiano.',
  'prompt.task': 'La mia attività: «{title}» (tempo necessario: {time}).',
  'prompt.why': 'Perché è importante: {why}',
  'prompt.steps': 'I passaggi che intendo seguire:',
  'prompt.warning': 'Avvertenza importante che mi è stata data: {warning}',
  'prompt.defends': 'Mi difende da: {threats}.',
  'prompt.toolsHead': 'Gli strumenti tra cui sto scegliendo:',
  'prompt.toolsAsk':
    'Scegliere lo strumento giusto è il punto in cui rischio di più di bloccarmi, quindi aiutami a decidere: chiedimi che dispositivi e sistemi operativi uso, se preferisco un’opzione gratuita o open source oppure se non mi dispiace pagare un po’ per avere funzioni in più, e quali funzioni contano di più per me (per esempio facilità d’uso, condivisione in famiglia, sincronizzazione tra piattaforme, audit, assistenza). Poi confronta le opzioni qui sopra proprio su questi punti, consigliami quella più adatta a me più una seconda scelta, e spiegami come iniziare con quella che scegli.',
  'prompt.please': 'Per favore:',
  'prompt.ask.explain': 'Spiegami in parole semplici perché questa attività è importante e cosa può andare storto senza.',
  'prompt.ask.pick':
    'Aiutami a scegliere lo strumento giusto dall’elenco (prima chiedimi dei miei dispositivi, del budget e delle funzioni imprescindibili).',
  'prompt.ask.walk': 'Guidami nell’attività passo dopo passo, come se fossi un principiante assoluto.',
  'prompt.ask.mistakes': 'Avvertimi dei 2-3 errori più comuni che la gente fa in questo caso.',
  'prompt.ask.verify': 'Dimmi come verificare di aver fatto tutto correttamente quando ho finito.',
  'prompt.outro':
    'Evita il gergo, sii incoraggiante e usa meno di ~400 parole. Se il mio dispositivo o la mia situazione cambiano le istruzioni (per esempio iPhone o Android, Mac o Windows), prima fammi una domanda per chiarire.',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'La tua lanterna',
  'lantern.pointsSuffix': '/ {max} punti',
  'lantern.next': 'Mancano {points} pt a «{name}»',
  'lantern.lit': 'in luce',
  'lantern.dark': 'al buio',
  'lantern.stage.unlit.name': 'Spenta',
  'lantern.stage.unlit.sub': 'Ogni rischio è ancora al buio.',
  'lantern.stage.ember.name': 'Brace',
  'lantern.stage.ember.sub': 'Una prima scintilla. Continua così.',
  'lantern.stage.flickering.name': 'Tremolante',
  'lantern.stage.flickering.sub': 'La fiamma ha preso.',
  'lantern.stage.glowing.name': 'Luminosa',
  'lantern.stage.glowing.sub': 'Ora vedi i rischi più grandi.',
  'lantern.stage.radiant.name': 'Raggiante',
  'lantern.stage.radiant.sub': 'Ormai quasi nulla ti sfugge.',
  'lantern.stage.full.name': 'Tutta accesa',
  'lantern.stage.full.sub': 'Ogni attività è fatta. Non resta nulla al buio.',

  'rail.label': 'Avanzamento',
  'rail.unlock_one': 'Completa ancora {n} attività per scoprire il tuo punteggio',
  'rail.unlock_other': 'Completa ancora {n} attività per scoprire il tuo punteggio',
  'rail.unlocked': 'Punteggio di sicurezza sbloccato',
  'rail.bannerPartial':
    'Contano solo le attività finite: i singoli passaggi non aggiungono nulla finché l’intera attività non è completata.',
  'rail.bannerAll': 'Tutto ciò che c’è nella tua lista è fatto.',
  'rail.gotIt': 'Ho capito',

  'cel.title': 'Tutta accesa.',
  'cel.aria': 'Punteggio {score} su {score}',
  'cel.msg':
    'Ogni attività della tua lista è fatta. Riguarda il tuo piano quando la vita cambia: un nuovo lavoro, un saldo più alto, un telefono nuovo.',
  'cel.close': 'Torna al piano',
  'cel.save': 'Salva il piano',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Livello di rischio · trascina il selettore',
  'dial.label': 'Livello di rischio',
  'dial.valueText': '{name}, {n} su 3',
  'dial.mine': 'Questo è il tuo risultato.',
  'dial.exploring': 'Stai esplorando «{name}». Il tuo risultato resta {mine}.',
  'dial.backToMine': 'Torna al mio',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Tieni premuto per cancellare tutto',
  'erase.erased': 'Cancellato',
  'erase.almost': 'Quasi sparito…',
  'erase.keep': 'Continua a tenere premuto…',
  'erase.toast': 'Cancellato da questo browser',
  'erase.hint':
    'Tieni premuto per un momento per cancellare da questo browser le tue risposte e i tuoi progressi. Non si può annullare.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Qualcosa è andato storto',
  'error.text':
    'Si è verificato un errore imprevisto. Le tue risposte restano in questo browser, quindi ricarica la pagina per riprendere da dove avevi lasciato.',
  'error.reload': 'Ricarica',
  'notFound.title': 'Pagina non trovata',
  'notFound.text': 'Questa pagina non esiste. Il tuo piano e le tue risposte sono ancora al sicuro in questo browser.',
  'notFound.back': 'Torna al sicuro',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'Piano RiskLantern',
  'export.saved': 'Salvato il {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} attività',
  'export.tasks_other': '{n} attività',
  'export.pts': '+{points} pt',
  'export.wtag.high': 'rischio reale',
  'export.wtag.mid': 'reale',
  'export.wtag.low': 'più basso',
  'export.worry.high': 'Sì, per te è il n. {rank} su {total}. Vale la pena preoccuparsene.',
  'export.worry.mid': 'Reale, ma per te solo il n. {rank} su {total}: dietro a cose più probabili.',
  'export.worry.low':
    'Più basso di quanto la gente pensi: n. {rank} su {total}. Il tuo piano si concentra prima su altro.',
  'export.scoreSuffix': '/ {max} punti',
  'export.progressNote':
    'Per il punteggio contano solo le attività finite: spuntare singoli passaggi non serve a nulla finché ogni passaggio di quell’attività non è fatto. I tuoi progressi sono salvati nella memoria del browser di questo file.',
  'export.scoreNote':
    'I {max} punti misurano quanto del tuo piano hai completato, non quanto sei al sicuro in assoluto.',
  'export.reset': 'Deseleziona tutto',
  'export.footer':
    'Solo indicazioni a scopo educativo, non sono consulenza finanziaria né professionale sulla sicurezza. Generato da RiskLantern.',
  'export.aiSummary': 'Approfondisci con l’AI: copia questo prompt',
  'export.defends': 'Ti difende da: {list}',
  'export.tools': 'Strumenti: {list}',
  'export.markDone': 'Segna «{title}» come fatta',
  // Used by the script inside the exported file
  'export.js.tasksDone': '{done} attività su {total} completate.',
  'export.js.stepsDone': '{done} di {total}',
  'export.js.complete': 'fatto',
  'export.js.locked_one':
    'Punteggio di sicurezza bloccato: completa ancora {n} attività per scoprirlo. I singoli passaggi non contano finché l’intera attività non è fatta.',
  'export.js.locked_other':
    'Punteggio di sicurezza bloccato: completa ancora {n} attività per scoprirlo. I singoli passaggi non contano finché l’intera attività non è fatta.',
  'export.js.confirm': 'Deselezionare ogni voce di questo piano?',
}
