import type { UiKey } from '../en'

// Português do Brasil (pt-BR), tratamento por "você".
export const ui: Record<UiKey, string> = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern: descubra seus riscos reais e proteja o que importa',
  'meta.description':
    'O RiskLantern ajuda você a descobrir quais ameaças de segurança realmente se aplicam ao seu caso e entrega um plano curto e priorizado do que fazer e do que dá para ignorar com segurança. Feito principalmente para quem guarda as próprias criptomoedas. Grátis, privado, nada sai do seu navegador.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Idioma',
  'brand.home': 'Página inicial do RiskLantern',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Começar →',
  'landing.eyebrow': 'Grátis · Privado · Cerca de 3 minutos',
  'landing.title': 'Seu plano de segurança pessoal.',
  'landing.lead':
    'Responda a algumas perguntas sobre suas contas, economias e criptomoedas. O RiskLantern mostra quais ameaças realmente se aplicam a você, o que resolver primeiro e o que você pode deixar de lado sem medo.',
  'landing.ctaResume': 'Retomar a avaliação',
  'landing.ctaStart': 'Começar a avaliação',
  'landing.ctaPlan': 'Voltar ao seu plano',
  'landing.retake': 'Refazer a avaliação',
  'landing.trust': 'Sem conta · Sem rastreamento · As respostas ficam no seu navegador',
  'landing.sample': 'Só dando uma olhada? Veja um plano de exemplo →',
  'landing.how': 'Veja como funciona',
  'landing.stepsLabel': 'Como funciona',
  'landing.step1.title': 'Responda a algumas perguntas',
  'landing.step1.text':
    'Sobre suas contas, banco, investimentos e criptomoedas. Você só recebe as perguntas que se aplicam a você.',
  'landing.step2.title': 'Veja o que realmente ameaça você',
  'landing.step2.text':
    'Golpes, invasões, perda de acesso: em ordem de probabilidade para você, não pelo medo das manchetes.',
  'landing.step3.title': 'Siga uma lista curta de tarefas',
  'landing.step3.text':
    'No máximo uma dúzia de passos, cada um com estimativa de tempo. Marque cada um até chegar a 1000 pontos.',
  'landing.why.title': 'Você não precisa fazer tudo.',
  'landing.why.text':
    'A maioria dos conselhos de segurança manda fazer tudo. Mas cada proteção responde a uma ameaça específica, e nem toda ameaça é sua. O RiskLantern faz as perguntas que os profissionais fazem: o que você tem, quem iria querer isso e qual a chance de um ataque? Depois escolhe só os passos que servem para você.',
  'landing.why.quote':
    '“Se uma proteção é incômoda e o ataque que ela impede é mais raro do que os erros que ela provoca, é a proteção errada.”',
  'landing.why.cite': 'A regra de ouro da modelagem de ameaças, segundo Shostack, OWASP e EFF',
  'landing.privacy.title': 'Privado desde a concepção',
  'landing.privacy.text':
    'Sem servidor, sem conta, sem análise de uso. Suas respostas ficam salvas apenas neste navegador, até você apagá-las do seu plano.',
  'landing.footer':
    'Apenas orientação educativa. Baseado em orientações públicas do NCSC, da CISA, da EFF e do NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Avaliação',
  'assessment.back': '← Voltar',
  'assessment.sections': 'Seções',
  'assessment.progress': 'Progresso da avaliação',
  'assessment.groupPos': '{group} · {n} de {total}',
  'assessment.questionOf': 'pergunta {n} de ~{total}',
  'assessment.hintSingle': 'Escolha uma ou pule se não se aplicar',
  'assessment.hintRequired': 'Escolha uma',
  'assessment.hintMulti': 'Marque todas as que se aplicam',
  'assessment.examples.show': 'Mais exemplos',
  'assessment.examples.hide': 'Ocultar exemplos',
  'assessment.examples.label': 'Exemplos de {label}',
  'assessment.skipShow': 'Pular e ver meu plano',
  'assessment.show': 'Ver meu plano',
  'assessment.skip': 'Pular →',
  'assessment.continue': 'Continuar →',
  'group.basics': 'Básico',
  'group.about': 'Sobre você',
  'group.money': 'Dinheiro',
  'group.worries': 'Preocupações',
  'group.crypto': 'Cripto',

  // ── Build screen ───────────────────────────────────────────
  'build.title.running': 'Estamos montando o seu plano',
  'build.title.sealing': 'Finalizando…',
  'build.title.done': 'Tudo pronto',
  'build.sub.running': 'Tudo fica neste dispositivo.',
  'build.sub.done': 'Seu plano está pronto.',
  'build.skip': 'Pular',
  'build.show': 'Ver meu plano →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Seu plano',
  'plan.samplePageTitle': 'Plano de exemplo',
  'plan.editAnswers': 'Editar respostas',
  'plan.startOwn': 'Comece o seu',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Imprimir ou salvar como PDF',
  'plan.sampleBanner': 'Este é um plano de exemplo. Explore à vontade, nada é salvo.',
  'plan.backHome': '← Voltar ao início',
  'plan.startOwnAssessmentLink': 'Comece a sua própria avaliação →',
  'plan.heading': 'Seus riscos, em ordem.',
  'plan.covered': 'Sob controle',
  'plan.addressedBy': 'Tratado por',
  'plan.noTask': 'Ainda não há nenhuma tarefa na sua lista que trate disso diretamente.',
  'plan.worries.title': 'E as suas preocupações?',
  'plan.worries.count_one': '{n} marcada',
  'plan.worries.count_other': '{n} marcadas',
  'plan.worries.high': 'nº {rank} para você. Vale a preocupação.',
  'plan.worries.mid': 'nº {rank} para você. É real, mas fica atrás de coisas maiores.',
  'plan.worries.low': 'nº {rank} para você. Menor do que a maioria imagina.',
  'plan.yourPlan': 'Seu plano',
  'plan.tasksDone': '{done} de {total} tarefas concluídas · só tarefas concluídas pontuam',
  'plan.startWith': 'Comece por esta',
  'plan.bucketCount': '{done} de {total} tarefas',
  'plan.footer':
    'Terminar vale mais do que ser perfeito. Salve seu plano e refaça a avaliação quando sua vida mudar.',
  'plan.save': 'Salvar plano em arquivo',
  'plan.startOwnAssessment': 'Comece a sua própria avaliação',
  'plan.tweak': 'Ajustar respostas',
  'plan.erase': 'Recomeçar e apagar tudo',

  // Task card on the plan page
  'card.doneLabel': 'Concluída: {title}',
  'card.meta': '{time} · +{points} pts',
  'card.steps': '{done}/{total} passos',
  'card.doFirst': 'Faça “{title}” primeiro →',
  'card.showLess': 'Mostrar menos',
  'card.why': 'Por que isso importa',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'Fazer hoje',
  'milestone.week': 'Esta semana',
  'milestone.later': 'Depois',

  'badge.do-first.label': 'Base',
  'badge.do-first.hint': 'Outras proteções dependem desta',
  'badge.best-value.label': 'Melhor custo-benefício',
  'badge.best-value.hint': 'Mais proteção pelo tempo que leva',
  'badge.biggest-shield.label': 'Maior escudo',
  'badge.biggest-shield.hint': 'Bloqueia o maior número de riscos da sua lista',
  'badge.easiest.label': 'Vitória fácil',
  'badge.easiest.hint': 'Menor esforço da sua lista',

  'tier.name': "Nível de risco: {level}",
  'tier.level.0': "Cotidiano",
  'tier.level.1': "Médio",
  'tier.level.2': "Alto",
  'tier.0.summary':
    'Você enfrenta as ameaças do dia a dia que todo mundo enfrenta: golpes, senhas repetidas, aparelhos perdidos. A boa notícia: uma lista curta de hábitos simples bloqueia quase tudo isso. Você pode ignorar com segurança as coisas exóticas.',
  'tier.1.summary': "Você tem dinheiro de verdade em jogo ou é mais fácil de encontrar do que a maioria, então os criminosos têm mais motivo para se esforçar. Seu plano acrescenta cópias de segurança e privacidade ao básico.",
  'tier.2.summary': "Por quem você é ou pelo que você tem, alguns atacantes podem ir atrás de você em particular, com habilidade e paciência. Seu plano vai além dos bons hábitos: várias camadas de proteção separadas, guardadas em lugares diferentes.",
  'tier.basis': "Definido por quanto dinheiro está em jogo, pela sua visibilidade, pelo seu trabalho e pelas suas viagens, e por já terem tomado o seu número de celular ou uma conta.",

  'persona.casual': 'Detentor casual',
  'persona.serious': 'Detentor sério',
  'persona.high': 'Detentor de alto valor',
  'persona.investor': 'Investidor',
  'persona.saver': 'Poupador',
  'persona.retirement': 'Planejador de aposentadoria',
  'persona.public': 'Figura pública',
  'persona.semi': 'Semipúblico',
  'persona.risk': 'Profissão de risco',
  'persona.traveler': 'Viajante frequente',
  'persona.family': 'Planejador familiar',
  'persona.everyday': 'Usuário comum',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Golpes e falso suporte',
  'worry.hacking': 'Hackers invadindo contas',
  'worry.banktakeover': 'Alguém esvaziando meu banco ou corretora',
  'worry.investscam': 'Golpes de investimento e falsos consultores',
  'worry.identity': 'Roubo de identidade',
  'worry.simswap': "Alguém assumir o meu número",
  'worry.malware': 'Malware e vírus',
  'worry.theft': 'Roubo de aparelhos ou backups',
  'worry.coercion': "Ser ameaçado ou roubado",
  'worry.loss': 'Eu mesmo perder o acesso',
  'worry.dataloss': 'Perder fotos e arquivos',
  'worry.vendor': 'A empresa da minha carteira me deixar na mão',
  'worry.privacy': 'Pessoas descobrindo o que eu tenho',

  // ── Task detail (page + sheet) ─────────────────────────────
  'task.buildsOn': 'Esta tarefa se baseia em',
  'task.buildsOnAfter': 'Faça essa primeiro e depois volte aqui.',
  'task.done': 'Concluída',
  'task.need': 'Você vai precisar de:',
  'task.why': 'Por que isso importa',
  'task.warning': 'Atenção.',
  'task.new': 'Primeira vez com isso?',
  'task.tools': 'Ferramentas',
  'task.builtIn': 'Opções já incluídas no aparelho',
  'task.goodPick': 'Boa primeira escolha',
  'task.lookFor': 'Como reconhecer uma opção confiável',
  'task.stepByStep': 'Passo a passo',
  'task.howTo': 'Como fazer',
  'task.progress': '{done} de {total}',
  'task.progressDone': '{done} de {total} · tarefa concluída',
  'task.shortVersion': 'Resumindo',
  'task.defends': 'Protege contra',

  'sheet.doneUndo': '✓ Concluída · desfazer',
  'sheet.markDone': 'Marcar como concluída',
  'sheet.close': 'Fechar',
  'sheet.progress': 'Progresso da tarefa',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle':
    'Copie um prompt para colar em qualquer assistente de IA e aprender mais',
  'promptbox.copied': 'Copiado ✓',
  'promptbox.copyCompact': 'Copiar prompt de IA',
  'promptbox.learn': 'Aprenda mais com IA',
  'promptbox.copy': 'Copiar prompt',
  'promptbox.help':
    'Cole isto no ChatGPT, no Claude, no Gemini ou em qualquer IA que você preferir para receber um passo a passo para iniciantes desta tarefa específica.',

  'prompt.intro':
    'Quero aprender a fazer esta tarefa de segurança direito. Atue como um instrutor de segurança paciente, que usa linguagem simples, para um iniciante sem conhecimento técnico. Responda em português.',
  'prompt.task': 'Minha tarefa: "{title}" (tempo necessário: {time}).',
  'prompt.why': 'Por que ela importa: {why}',
  'prompt.steps': 'Os passos que pretendo seguir:',
  'prompt.warning': 'Aviso importante que recebi: {warning}',
  'prompt.defends': 'Ela protege contra: {threats}.',
  'prompt.toolsHead': 'Ferramentas entre as quais estou escolhendo:',
  'prompt.toolsAsk':
    'Escolher a ferramenta certa é onde tenho mais chance de travar, então ajude-me a decidir: pergunte quais aparelhos e sistemas operacionais eu uso, se prefiro uma opção gratuita ou de código aberto ou se não me importo de pagar um pouco por recursos extras, e quais recursos mais importam para mim (por exemplo, facilidade de uso, compartilhamento com a família, sincronização entre plataformas, auditorias, suporte). Depois compare as opções acima exatamente nesses pontos, recomende a melhor para mim e mais uma alternativa, e explique como começar com a sua escolha.',
  'prompt.please': 'Por favor:',
  'prompt.ask.explain':
    'Explique em termos simples por que esta tarefa importa e o que dá errado sem ela.',
  'prompt.ask.pick':
    'Ajude-me a escolher a ferramenta certa da lista (antes, pergunte sobre meus aparelhos, meu orçamento e os recursos indispensáveis).',
  'prompt.ask.walk':
    'Guie-me pela tarefa passo a passo, supondo que sou um iniciante completo.',
  'prompt.ask.mistakes': 'Avise-me sobre os 2 ou 3 erros mais comuns que as pessoas cometem nisso.',
  'prompt.ask.verify': 'Diga-me como conferir se fiz tudo certo quando terminar.',
  'prompt.outro':
    'Use uma linguagem sem jargões, encorajadora, com no máximo cerca de 400 palavras. Se o meu aparelho ou a minha situação mudar as instruções (por exemplo, iPhone ou Android, Mac ou Windows), faça primeiro uma pergunta para esclarecer.',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'Sua lanterna',
  'lantern.pointsSuffix': '/ {max} pontos',
  'lantern.next': '{points} pts para {name}',
  'lantern.lit': 'à luz',
  'lantern.dark': 'no escuro',
  'lantern.stage.unlit.name': 'Apagada',
  'lantern.stage.unlit.sub': 'Todos os riscos ainda estão no escuro.',
  'lantern.stage.ember.name': 'Brasa',
  'lantern.stage.ember.sub': 'Uma primeira faísca. Continue.',
  'lantern.stage.flickering.name': 'Tremulando',
  'lantern.stage.flickering.sub': 'A chama pegou.',
  'lantern.stage.glowing.name': 'Brilhando',
  'lantern.stage.glowing.sub': 'Agora você já enxerga os maiores riscos.',
  'lantern.stage.radiant.name': 'Radiante',
  'lantern.stage.radiant.sub': 'Quase nada se esconde de você.',
  'lantern.stage.full.name': 'Totalmente acesa',
  'lantern.stage.full.sub': 'Todas as tarefas concluídas. Nada mais no escuro.',

  'rail.label': 'Progresso',
  'rail.unlock_one': 'Conclua mais {n} tarefa para revelar sua pontuação',
  'rail.unlock_other': 'Conclua mais {n} tarefas para revelar sua pontuação',
  'rail.unlocked': 'Pontuação de segurança liberada',
  'rail.bannerPartial':
    'Só contam as tarefas concluídas: passos isolados não somam nada até a tarefa inteira ficar pronta.',
  'rail.bannerAll': 'Tudo na sua lista está concluído.',
  'rail.gotIt': 'Entendi',

  'cel.title': 'Totalmente acesa.',
  'cel.aria': 'Pontuação {score} de {score}',
  'cel.msg':
    'Todas as tarefas da sua lista estão concluídas. Revise seu plano quando sua vida mudar: um novo emprego, um saldo maior, um celular novo.',
  'cel.close': 'Voltar ao plano',
  'cel.save': 'Salvar plano',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Nível de risco · arraste o seletor',
  'dial.label': 'Nível de risco',
  'dial.valueText': '{name}, {n} de 3',
  'dial.mine': 'Este é o seu resultado.',
  'dial.exploring': 'Explorando “{name}”. Seu resultado continua sendo {mine}.',
  'dial.backToMine': 'Voltar ao meu',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Segure para apagar tudo',
  'erase.erased': 'Apagado',
  'erase.almost': 'Quase lá…',
  'erase.keep': 'Continue segurando…',
  'erase.toast': 'Apagado deste navegador',
  'erase.hint':
    'Segure por um instante para apagar suas respostas e seu progresso deste navegador. Isso não pode ser desfeito.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Algo deu errado',
  'error.text':
    'Ocorreu um erro inesperado. Suas respostas ficam neste navegador, então recarregue a página para continuar de onde parou.',
  'error.reload': 'Recarregar',
  'notFound.title': 'Página não encontrada',
  'notFound.text':
    'Essa página não existe. Seu plano e suas respostas continuam seguros neste navegador.',
  'notFound.back': 'Voltar para um lugar seguro',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'Plano do RiskLantern',
  'export.saved': 'Salvo em {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} tarefa',
  'export.tasks_other': '{n} tarefas',
  'export.pts': '+{points} pts',
  'export.wtag.high': 'risco real',
  'export.wtag.mid': 'real',
  'export.wtag.low': 'menor',
  'export.worry.high': 'Sim, este é o nº {rank} de {total} para você. Vale a preocupação.',
  'export.worry.mid':
    'É real, mas só o nº {rank} de {total} para você, atrás de coisas mais prováveis.',
  'export.worry.low':
    'Menor do que a maioria das pessoas imagina: nº {rank} de {total}. Seu plano foca primeiro em outras coisas.',
  'export.scoreSuffix': '/ {max} pontos',
  'export.progressNote':
    'Só as tarefas concluídas contam para a pontuação: marcar passos isolados não faz nada até que todos os passos daquela tarefa estejam feitos. Seu progresso é salvo no armazenamento do navegador deste arquivo.',
  'export.scoreNote':
    'Os {max} pontos medem quanto do seu próprio plano você concluiu, não o quanto você está seguro em termos absolutos.',
  'export.reset': 'Desmarcar tudo',
  'export.footer':
    'Apenas orientação educativa, não é aconselhamento financeiro nem profissional de segurança. Gerado pelo RiskLantern.',
  'export.aiSummary': 'Aprenda mais com IA: copie este prompt',
  'export.defends': 'Protege contra: {list}',
  'export.tools': 'Ferramentas: {list}',
  'export.markDone': 'Marcar "{title}" como concluída',
  // Used by the script inside the exported file
  'export.js.tasksDone': '{done} de {total} tarefas concluídas.',
  'export.js.stepsDone': '{done} de {total}',
  'export.js.complete': 'concluída',
  'export.js.locked_one':
    'Pontuação de segurança bloqueada: conclua mais {n} tarefa para revelá-la. Passos isolados não contam até a tarefa inteira ficar pronta.',
  'export.js.locked_other':
    'Pontuação de segurança bloqueada: conclua mais {n} tarefas para revelá-la. Passos isolados não contam até a tarefa inteira ficar pronta.',
  'export.js.confirm': 'Desmarcar todos os itens deste plano?',

  // Plain-language and plan page additions
  'plan.skip.title': "O que você pode pular sem medo",
  'plan.skip.intro': "Conselhos que você vai ouvir muito e por que não estão na sua lista.",
  'plan.skip.antivirus': "Pagar por antivírus. A proteção que já vem no celular e no computador basta para a maioria das pessoas.",
  'plan.skip.vpn': "Uma VPN para navegar no dia a dia. Ela não impede golpes nem roubo de senhas.",
  'plan.skip.rotate': "Trocar as senhas a cada poucos meses. Uma senha usada em um lugar só precisa ser trocada apenas depois de um vazamento.",
  'plan.skip.level': "Não é necessário no seu nível de risco:",
  'plan.have.title': "O que você já faz bem",
  'plan.have.intro': "Suas respostas mostram que isto já está resolvido, por isso não está na sua lista:",
  'plan.more.show_one': "Mostrar mais {n} passo",
  'plan.more.show_other': "Mostrar mais {n} passos",
  'plan.more.hide': "Voltar ao plano curto",
  'plan.more.note': "Seu plano começa pelos passos que mais importam. Tem mais, se você quiser.",
  'plan.help.title': "Acha que foi hackeado ou caiu em um golpe?",
  'plan.help.1': "Troque a senha da conta afetada e a do seu e-mail, a partir de um aparelho em que você confia.",
  'plan.help.2': "Se houver dinheiro envolvido, ligue na hora para o seu banco ou a operadora do cartão, no número impresso no cartão.",
  'plan.help.3': "Desconecte todos os outros aparelhos nas configurações de segurança dessa conta.",
  'plan.help.4': "Nunca pague a quem oferece recuperar o seu dinheiro. É um segundo golpe.",
  'plan.likely': "Provável",
  'plan.harm': "Dano",
  'plan.meterLabel': "Probabilidade: {l} de 3. Dano: {h} de 3.",
  'plan.level': "Seu nível de risco · {level}",
  'plan.levelWhy': "O que isso significa",
  'plan.tasksShort': "{done} de {total} tarefas",
  'card.open': "Passos, ferramentas e ajuda →",
  'plan.donePile_one': "Feito · {n} tarefa",
  'plan.donePile_other': "Feito · {n} tarefas",
  'plan.bucketCleared': "“{name}” concluído. Bom trabalho.",
  'plan.stageToast': "Sua lanterna: {name}",
  'assessment.sectionDone': "{group}: concluído",
  'assessment.minLeft': "Faltam uns {n} min",
  'build.fact.risks_one': "risco que se aplica a você",
  'build.fact.risks_other': "riscos que se aplicam a você",
  'build.fact.steps_one': "passo a dar",
  'build.fact.steps_other': "passos a dar",
  'build.fact.skips_one': "coisa que você pode pular",
  'build.fact.skips_other': "coisas que você pode pular",
  'landing.demo.sub': "Passos rápidos para hoje",
  'answers.title': "Suas respostas",
  'answers.lead': "Altere o que já não estiver certo. Seu plano é atualizado quando você salva.",
  'answers.backToPlan': "← Voltar ao meu plano",
  'answers.save': "Salvar e atualizar meu plano",
  'answers.cancel': "Cancelar",
  'answers.changes': "Alterações: {n}",
  'answers.noChanges': "Nenhuma alteração ainda",
  'answers.missing': "Ainda por responder: {n}",
  'answers.pick': "Escolha uma resposta",
  'answers.new': "Pergunta nova",
  'answers.oneByOne': "Percorrer as perguntas uma a uma",
}
