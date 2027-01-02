import type { RecText } from '../../content'

const authenticatorLearn = {
  what: {
    q: 'O que é um aplicativo autenticador?',
    a: 'Um aplicativo gratuito no celular que mostra um código novo de 6 dígitos a cada 30 segundos. Depois da senha, você digita o código do momento. Uma senha roubada, sozinha, já não basta para entrar.',
  },
  sms: {
    q: 'Por que não usar só mensagens de texto?',
    a: 'Os códigos por SMS podem ser desviados para o celular de um atacante (um “SIM swap”) ou arrancados de você em tempo real. Os códigos de um aplicativo nunca passam pela rede da operadora.',
  },
}

const authenticatorLook = [
  'Código aberto, ou de uma empresa com um longo histórico de segurança.',
  'Um jeito de fazer backup ou transferir seus códigos, para que perder o celular não seja um desastre.',
  'Sem anúncios e sem pressão de “teste grátis”.',
  'Instalado na loja oficial de aplicativos do seu celular ou no site do próprio fabricante, nunca por um anúncio ou resultado de busca.',
]

const authenticatorTools = [
  {
    tags: ['Grátis', 'Código aberto', 'iPhone e Android'],
    note: 'Gratuito e de código aberto, dos criadores do Proton Mail. Uma boa escolha se você não tem preferência.',
  },
  {
    tags: ['Grátis', 'Código aberto', 'Só Android'],
    note: 'Queridinho dos usuários de Android. Você mesmo pode salvar backups criptografados. Não existe para iPhone.',
  },
  {
    tags: ['Grátis', 'Código aberto', 'iPhone e Android'],
    note: 'Simples de usar, com backup criptografado opcional. Funciona nos dois tipos de celular.',
  },
]

export const recs1: Record<string, RecText> = {
  'password-manager': {
    title: 'Comece a usar um gerenciador de senhas',
    time: 'uma ou duas horas',
    need: 'Papel e caneta, seu celular, seu computador e uma ou duas horas. Não tente mudar tudo de uma vez.',
    warning:
      'Escreva sua senha-mestra no papel antes de digitá-la em qualquer lugar. A maioria dos gerenciadores não consegue redefini-la para você, e isso é de propósito.',
    toolsTitle: 'Escolha um gerenciador de senhas',
    learn: [
      {
        q: 'O que é um gerenciador de senhas?',
        a: 'Um cofre criptografado que cria e lembra uma senha longa diferente para cada site. Você só decora uma senha forte, a “senha-mestra”; o aplicativo faz o resto e preenche os logins para você.',
      },
      {
        q: 'Deixar tudo em um só lugar não é arriscado?',
        a: 'O cofre é criptografado, então uma cópia roubada é ilegível sem a sua senha-mestra. Repetir a mesma senha em vários sites é um risco muito maior.',
      },
      {
        q: 'E se eu esquecer a senha-mestra?',
        a: 'A maioria dos gerenciadores não consegue recuperá-la, e é isso que mantém o cofre seguro. Por isso você a escreve no papel e guarda em um lugar seguro em casa.',
      },
    ],
    lookFor: [
      'Código aberto, ou auditorias de segurança independentes com resultados publicados.',
      '“Zero-knowledge”: nem a própria empresa consegue ler o que está no seu cofre.',
      'Funciona no celular e no computador, com preenchimento automático no navegador.',
      'Instalado pelo site oficial ou pela loja de aplicativos do celular, nunca por um anúncio ou resultado de busca.',
    ],
    why: 'Senhas repetidas são o motivo de um único vazamento virar dez contas invadidas. Um gerenciador cria e lembra uma senha única para cada site, e o preenchimento automático se recusa a funcionar em domínios falsos parecidos com o original, o que também o torna uma ferramenta contra phishing. Um aviso honesto: a troca em si dá trabalho. Reserve uma ou duas horas para instalar, mudar suas senhas principais e se acostumar com o preenchimento automático.',
    steps: [
      'Escolha um: Bitwarden, Proton Pass, 1Password ou Heylogin.',
      'Instale a extensão do navegador e o aplicativo do celular, e crie o seu cofre.',
      'Troque primeiro a senha do e-mail, depois a de bancos e corretoras de cripto.',
      'A partir de agora, deixe o gerenciador gerar senhas longas e aleatórias.',
      'Ao longo da próxima semana, vá adicionando as contas conforme você as usa, em vez de tudo de uma vez.',
    ],
    subtasks: [
      'Abra o site do gerenciador que você escolheu (ferramentas acima).',
      'Crie uma conta. Escreva a senha-mestra no papel antes de digitá-la em qualquer lugar.',
      'Instale a extensão do navegador e entre uma vez.',
      'Instale o aplicativo no celular e entre.',
      'Use o gerador embutido para criar uma senha nova para a sua conta de e-mail e depois troque a senha no site do e-mail.',
      'Faça o mesmo com o seu banco.',
      'Faça o mesmo com qualquer conta de corretora de cripto ou de investimentos.',
      'Durante a próxima semana: sempre que entrar em qualquer outro lugar, salve o login no gerenciador em vez de no navegador.',
    ],
    tools: [
      { tags: ['Plano grátis', 'Código aberto', 'Todos os aparelhos'], note: 'Código aberto, e o plano grátis atende a maioria das pessoas. Uma boa primeira escolha.' },
      { tags: ['Plano grátis', 'Código aberto', 'Todos os aparelhos'], note: 'Da empresa de privacidade por trás do Proton Mail. Inclui aliases de e-mail, então serve também como ferramenta de privacidade.' },
      { tags: ['Pago', 'Refinado', 'Todos os aparelhos'], note: 'Muitas vezes o mais fácil para começar. É pago e não é de código aberto.' },
      { tags: ['Abordagem diferente', 'Código fechado'], note: 'Tem outra abordagem: você aprova os logins pelo celular em vez de digitar uma senha-mestra. Configure antes um aparelho de backup ou uma chave de recuperação.' },
    ],
  },
  'mfa-email': {
    title: 'Coloque uma segunda tranca na sua caixa de e-mail',
    time: '~10 minutos',
    need: 'Seu celular, o login do e-mail que você usa todo dia e papel e caneta para os códigos de backup.',
    warning:
      'Escreva os códigos de backup no papel antes de terminar. Se você perder o celular e não tiver os códigos, pode ficar sem acesso ao seu próprio e-mail.',
    toolsTitle: 'Escolha um aplicativo autenticador',
    learn: [authenticatorLearn.what, authenticatorLearn.sms],
    lookFor: authenticatorLook,
    why: 'Sua caixa de e-mail é a chave-mestra da sua vida: quem a controla consegue redefinir seu banco, suas corretoras e seu gerenciador de senhas. Um aplicativo autenticador acrescenta um código que fica no seu celular, e não em mensagens que um atacante pode interceptar.',
    steps: [
      'Abra as configurações de segurança do seu provedor de e-mail.',
      'Ative a verificação em duas etapas com um aplicativo autenticador (Proton Authenticator, Aegis ou 2FAS; não por SMS).',
      'Guarde os códigos de backup em um lugar seguro. Em papel, não em capturas de tela.',
    ],
    subtasks: [
      'Abra o seu provedor de e-mail e faça login (Gmail, Outlook, Proton, o que você usar).',
      'Vá até as configurações de segurança e encontre “verificação em duas etapas” ou “autenticação de dois fatores”.',
      'Escolha “aplicativo autenticador” como método, não mensagem de texto.',
      'Instale um dos aplicativos autenticadores acima no seu celular.',
      'Escaneie com o aplicativo autenticador o QR code que o seu provedor mostra.',
      'Digite na página do provedor o código de 6 dígitos mostrado no aplicativo, para confirmar.',
      'Baixe ou anote os códigos de backup e guarde-os em papel, não como captura de tela.',
      'Teste: saia do seu e-mail, entre de novo e digite um código do aplicativo.',
    ],
    tools: [
      authenticatorTools[0],
      authenticatorTools[1],
      authenticatorTools[2],
      {},
    ],
  },
  passkeys: {
    title: 'Troque os logins importantes por passkeys',
    time: '~30 minutos',
    need: 'Seu celular ou computador com desbloqueio por digital, rosto ou PIN, e os logins do seu e-mail e do seu banco.',
    learn: [
      {
        q: 'O que é uma passkey?',
        a: 'Um login guardado no seu aparelho e liberado com a sua digital, o seu rosto ou o seu PIN; alguns sites a chamam de “chave de acesso”. Ela só funciona no site verdadeiro, então um site falso não consegue roubá-la. Use uma sempre que o site oferecer.',
      },
      {
        q: 'E se eu perder o aparelho?',
        a: 'Por isso você mantém a senha antiga como reserva por enquanto. Muitos gerenciadores de senhas e contas de celular também conseguem deixar as passkeys disponíveis em um aparelho novo.',
      },
    ],
    why: 'As passkeys são vinculadas criptograficamente ao site verdadeiro, então um site falso simplesmente não consegue concluir o login. É a defesa contra phishing mais forte entre as amplamente disponíveis, mais forte do que qualquer código que você possa digitar.',
    steps: [
      'Veja nas configurações de segurança das suas contas principais se há “passkey”, “chave de acesso” ou “entrar com Face ID / digital”.',
      'Cadastre uma passkey nas contas que oferecem. Comece pelo e-mail e pelas contas de dinheiro.',
      'Mantenha a senha antiga como reserva; a passkey passa a ser apenas a sua primeira porta.',
    ],
    subtasks: [
      'Abra as configurações de segurança da sua conta de e-mail principal.',
      'Procure por “passkey”, “chave de acesso” ou “entrar com digital/rosto”.',
      'Se existir, cadastre uma passkey e siga as instruções (seu celular ou computador pede digital, rosto ou PIN).',
      'Repita na sua conta bancária.',
      'Repita em qualquer corretora de cripto ou de investimentos.',
      'Teste uma: saia da conta e entre de novo usando a passkey.',
      'Deixe a senha antiga ativada como reserva por enquanto.',
    ],
    tools: [{}],
  },
  'kill-sms-2fa': {
    title: "Pare de depender de códigos por SMS",
    time: '~15 minutos',
    need: 'Seu celular com um aplicativo autenticador instalado, além de papel e caneta.',
    warning:
      'Adicione primeiro o novo método e só depois desligue o SMS. Nunca desligue o SMS antes de o substituto funcionar, ou você pode ficar sem acesso.',
    toolsTitle: 'Escolha um aplicativo autenticador',
    learn: [
      authenticatorLearn.what,
      authenticatorLearn.sms,
      {
        q: 'O que é uma passkey?',
        a: 'Um login guardado no seu aparelho e liberado com a sua digital, o seu rosto ou o seu PIN; alguns sites a chamam de “chave de acesso”. Ela só funciona no site verdadeiro, então um site falso não consegue roubá-la. Use uma sempre que o site oferecer.',
      },
    ],
    lookFor: authenticatorLook,
    why: 'Os códigos por SMS falham de duas maneiras: SIM swap (o atacante assume o seu número) e golpes de phishing que repassam o código em tempo real. Qualquer aplicativo autenticador ou passkey supera qualquer configuração com SMS. É a correção de maior impacto contra o SIM swap.',
    steps: [
      'Liste onde o SMS é o seu segundo fator ou método de recuperação: banco, corretora, e-mail.',
      'Troque por um aplicativo autenticador (Proton Authenticator, Aegis, 2FAS) ou por uma passkey, onde houver.',
      'Onde não existir nada melhor, remova o número de telefone como opção de recuperação, se for possível.',
    ],
    subtasks: [
      'Pegue um papel e liste todas as contas em que você recebe códigos por mensagem de texto.',
      'Abra a primeira conta da lista e vá até as configurações de segurança dela.',
      'Adicione um aplicativo autenticador ou uma passkey como segundo fator.',
      'DESLIGUE a opção de mensagem de texto (SMS) dessa conta.',
      'Se o site listar o seu número de telefone como método de recuperação, remova-o.',
      'Risque a conta da lista e repita com a próxima.',
    ],
    tools: [authenticatorTools[0], authenticatorTools[1], authenticatorTools[2]],
  },
  'carrier-pin': {
    title: "Proteja o seu número com um PIN na sua operadora",
    time: '~10 minutos',
    need: 'O aplicativo ou o telefone de atendimento da sua operadora, e o login da sua conta ou o seu documento.',
    learn: [
      {
        q: 'O que é um SIM swap?',
        a: 'Um golpista convence a sua operadora a passar o seu número para um chip que ele controla. Aí ele recebe as suas ligações e mensagens, inclusive os códigos de login. Um PIN de portabilidade faz a operadora pedir antes um segredo que só você conhece.',
      },
      {
        q: 'Quem é a minha “operadora”?',
        a: 'A empresa que cobra pela sua linha de celular, ou seja, a sua operadora de telefonia móvel. Confira a sua última fatura ou as configurações do celular se não tiver certeza.',
      },
      { q: 'E o PIN do próprio chip?', a: 'É outra trava, diferente, e também vale a pena. Um PIN do chip impede que um ladrão coloque o seu chip em outro celular para receber as suas ligações e os seus códigos. Você ativa nas configurações do celular, em “Bloqueio do chip” ou “PIN do SIM”. Anote o PIN antes: depois de três tentativas erradas o chip é bloqueado, e só a sua operadora consegue desbloquear.' },
    ],
    why: 'Um PIN na operadora (ou bloqueio de portabilidade) dificulta muito que um golpista passe o seu número para o chip dele, que é o mecanismo por trás dos ataques de SIM swap. É uma ligação ou uma configuração de aplicativo de cinco minutos.',
    steps: [
      'Pesquise por “[sua operadora] PIN de portabilidade” ou “bloqueio de número”.',
      'Defina um PIN forte pelo aplicativo ou pelo atendimento.',
      'Peça que registrem na conta um alerta contra tentativas de engenharia social.',
    ],
    subtasks: [
      'Descubra qual operadora de celular você usa (veja na fatura ou nas configurações do celular).',
      'Pesquise na web por “[nome da operadora] PIN de portabilidade” ou “[nome da operadora] bloqueio de número”.',
      'Defina o PIN no aplicativo da operadora ou ligue para o atendimento e peça.',
      'Escolha um número aleatório, não uma data de aniversário, e salve no seu gerenciador de senhas.',
      'Já que está falando com eles (ou no chat): peça para adicionarem uma observação de que mudanças na conta exigem documento.',
    ],
  },
  'breach-check': {
    title: 'Confira quais das suas senhas já vazaram',
    time: '~10 minutos',
    need: 'Os seus endereços de e-mail e alguns minutos para ler os resultados.',
    learn: [
      {
        q: 'O que significa “vazada”?',
        a: 'Um site que você usava foi invadido e uma lista com os dados dos usuários vazou. Isso não quer dizer que a sua conta foi invadida, só que a senha antiga pode ser conhecida por criminosos.',
      },
      {
        q: 'É seguro digitar o meu e-mail nesse site?',
        a: 'A verificação só precisa do seu endereço de e-mail, nunca de uma senha. Não digite uma senha de verdade em nenhum verificador de vazamentos.',
      },
    ],
    why: 'Bilhões de credenciais de vazamentos do passado circulam livremente. Saber quais dos seus e-mails e senhas estão expostos mostra exatamente quais contas corrigir primeiro.',
    steps: [
      'Acesse haveibeenpwned.com e verifique os seus principais endereços de e-mail.',
      'Para cada conta vazada: troque a senha (única, gerada) e ative a verificação em duas etapas por aplicativo.',
    ],
    subtasks: [
      'Abra haveibeenpwned.com.',
      'Digite o seu e-mail pessoal principal na caixa de busca e clique em Check.',
      'Leia a lista: cada linha é um vazamento em que os seus dados apareceram.',
      'Repita a verificação para qualquer outro e-mail que você use ativamente.',
      'Para cada site vazado que você ainda usa: entre e troque a senha por uma nova e única.',
      'Já que está lá, troque a verificação em duas etapas do site para um aplicativo autenticador, se ele oferecer.',
    ],
    tools: [{}],
  },
  'separate-inbox': {
    title: 'Dê às contas de dinheiro um endereço de e-mail só delas',
    time: 'cerca de uma hora',
    why: 'O seu e-mail do dia a dia está em listas de marketing, em bases de vazamentos e é conhecido por todo mundo que você conhece. Um endereço separado, nunca compartilhado, para banco e corretoras tira você das listas dos spammers e rompe o vínculo entre a sua identidade e o seu dinheiro.',
    steps: [
      'Crie um endereço novo usado só para contas financeiras. Um provedor privado como Proton Mail ou Tuta funciona bem.',
      'Migre para ele o seu banco, as corretoras e o gerenciador de senhas.',
      'Nunca o use para cadastros, newsletters ou redes sociais.',
    ],
    subtasks: [
      'Escolha um provedor (Proton Mail ou Tuta, nas ferramentas acima).',
      'Crie a conta nova. Escolha um endereço que você nunca usou em nenhum outro lugar.',
      'Anote o endereço novo e a senha dele (no seu gerenciador de senhas, se tiver um).',
      'Entre no seu banco e troque o e-mail da conta para o endereço novo.',
      'Repita em qualquer corretora de cripto ou de investimentos.',
      'Se o seu gerenciador de senhas tiver um e-mail de recuperação, coloque este endereço também.',
      'Regra para o futuro: nunca dê este endereço a lojas, newsletters ou redes sociais.',
    ],
    toolsTitle: "Escolha um provedor de e-mail",
    tools: [
      { tags: ["Plano gratuito", "Suíça"], note: "Grátis para começar e fácil de usar, de uma empresa suíça de privacidade. Uma boa primeira escolha." },
      { tags: ["Plano gratuito", "Alemanha"], note: "Grátis para começar, da Alemanha. Criptografa a sua caixa de entrada, a agenda e os contatos." },
      { tags: ["Pago", "Países Baixos"], note: "Um provedor pago dos Países Baixos. Permite criar endereços extras para cadastros." },
      { tags: ["Pago", "Alemanha"], note: "Um provedor pago e barato da Alemanha, que existe há muitos anos." },
      { tags: ["Pago", "Alemanha"], note: "Cerca de um euro por mês, da Alemanha. Sem anúncios e sem rastreamento." },
    ],
  },
  'email-alias': {
    title: 'Use aliases de e-mail nos novos cadastros',
    time: '~15 minutos',
    why: 'Os aliases (Addy.io, SimpleLogin, Ocultar Meu E-mail da Apple) encaminham para a sua caixa de entrada verdadeira, mas mantêm o seu endereço real fora das bases de dados. Quando um alias recebe spam ou vaza, você sabe exatamente quem vazou e pode desligá-lo.',
    steps: [
      'Ative o Ocultar Meu E-mail (Apple) ou instale o Addy.io ou o SimpleLogin.',
      'Use um alias novo em cada cadastro novo.',
      'Mantenha o seu endereço principal, sem graça e bem protegido, para banco e família.',
    ],
    subtasks: [
      'Escolha um serviço nas ferramentas acima (ou use Ajustes → [seu nome] → iCloud → Ocultar Meu E-mail no iPhone).',
      'Crie a conta e permita o encaminhamento para a sua caixa de entrada normal.',
      'Instale a extensão do navegador, se o serviço tiver uma.',
      'Na próxima vez que um site pedir um endereço de e-mail: gere um alias novo em vez de digitar o seu verdadeiro.',
      'Dê um nome como “nomedaloja-data” para lembrar para quem ele era.',
      'Quando um alias começar a receber spam, desligue só esse alias. Todo o resto continua funcionando.',
    ],
    toolsTitle: "Escolha um serviço de alias",
    tools: [
      { tags: ["Plano gratuito", "Código aberto"], note: "De código aberto, da empresa por trás do Proton Mail. Grátis para começar. Uma boa primeira escolha." },
      { tags: ["Plano gratuito", "Código aberto"], note: "De código aberto, com um plano gratuito generoso." },
      { tags: ["Grátis"], note: "Grátis e o mais simples de configurar. Também remove rastreadores dos e-mails que você recebe." },
      { tags: ["Plano gratuito"], note: "Da Mozilla, criadora do Firefox. O plano gratuito cobre alguns poucos aliases." },
    ],
    builtIn: [{ name: "Ocultar Meu E-mail (iPhone, Mac)", note: "Já vem nos aparelhos da Apple para quem paga o iCloud+. Ajustes → [seu nome] → iCloud → Ocultar Meu E-mail.", tags: ["Integrado"] }],
  },
  'updates-on': {
    title: 'Ative as atualizações automáticas em todos os aparelhos',
    time: '~10 minutos',
    need: 'Seu celular e seu computador. Algumas atualizações levam alguns minutos, então deixe um carregador à mão.',
    learn: [
      {
        q: 'Por que as atualizações importam tanto?',
        a: 'Os fabricantes corrigem falhas de segurança nas atualizações, e os criminosos leem essas correções para descobrir o que atacar. Quanto mais você espera, mais falhas conhecidas deixa abertas.',
      },
      {
        q: 'Quais aparelhos contam?',
        a: 'Tudo o que você usa para fazer login ou acessar o banco: celular, computador e navegador. Se um aparelho não recebe mais nenhuma atualização, pare de usá-lo para lidar com dinheiro.',
      },
    ],
    why: 'A maioria dos ataques bem-sucedidos usa falhas conhecidas que foram corrigidas meses atrás. As atualizações automáticas são um dos hábitos de segurança de maior impacto que existem. Configure uma vez e fique protegido para sempre.',
    steps: [
      'Celular: Ajustes (iPhone) ou Configurações (Android) → Atualização de Software → Automática.',
      'Computador: ative as atualizações automáticas do sistema e do navegador.',
      'Aposente os aparelhos que não recebem mais atualizações, principalmente qualquer um que você use para banco ou investimentos.',
    ],
    subtasks: [
      'No celular: abra os Ajustes (iPhone) ou as Configurações (Android) e pesquise por “atualização de software”.',
      'Ative as atualizações automáticas do sistema operacional.',
      'Na mesma tela (ou nas configurações da loja de aplicativos): ative as atualizações automáticas dos aplicativos.',
      'No computador (Mac): Ajustes do Sistema → Geral → Atualização de Software → ative as atualizações automáticas.',
      'No computador (Windows): Configurações → Windows Update → ative “Obtenha as atualizações mais recentes assim que estiverem disponíveis”.',
      'A partir de agora: reinicie quando o aparelho pedir, em vez de clicar em “lembrar mais tarde”.',
    ],
  },
  'official-apps': {
    title: 'Instale aplicativos apenas de lojas oficiais',
    time: '~20 minutos',
    why: 'Aplicativos falsos de banco e de carteira e malwares disfarçados de “produtividade” costumam chegar por downloads diretos, anúncios e lojas de terceiros. As lojas oficiais não são perfeitas, mas filtram a maior parte do malware comum.',
    steps: [
      'Desinstale tudo o que você instalou por fora da loja ou de que não se lembra de ter instalado.',
      'Baixe aplicativos de banco, de investimento e de carteira apenas pelo link do site da própria empresa.',
      'Revise as extensões do navegador. Remova todas as que você não usa de verdade.',
    ],
    subtasks: [
      'Abra a lista de aplicativos do seu celular e role por ela com calma.',
      'Apague tudo de que você não se lembra de ter instalado, além de qualquer coisa instalada por fora da loja oficial.',
      'No navegador: abra o menu de extensões e remova todas as que você não usa de verdade.',
      'Se você removeu um aplicativo de banco, de investimento ou de carteira de que realmente precisa: reinstale-o por um link do site oficial da empresa.',
      'Salve esses sites oficiais nos favoritos. A partir de agora, acesse-os pelos favoritos, nunca por resultados de busca ou anúncios.',
    ],
  },
  'screen-lock': {
    title: "Confira se os seus aparelhos se bloqueiam e podem ser apagados à distância",
    time: '~10 minutos',
    why: 'Um celular roubado e desbloqueado é um kit de invasão de contas: e-mail, aplicativos autenticadores, sessões salvas. Nos celulares modernos, a proteção já vem pronta e quase não dá trabalho. Só precisa ser ativada.',
    steps: [
      'PIN de 6 dígitos ou mais, ou bloqueio biométrico, em celulares e notebooks.',
      'Ative o Buscar (Apple) / Encontre meu dispositivo (Google) e o apagamento remoto.',
      'Configure os aparelhos para bloquear rápido quando ficarem parados.',
    ],
    subtasks: [
      'No celular: Ajustes (iPhone) ou Configurações (Android) → pesquise “bloqueio de tela” ou “código”.',
      'Defina um PIN de 6 dígitos ou mais, ou ative o desbloqueio por digital/rosto com um PIN de reserva.',
      'Configure a tela para bloquear automaticamente em no máximo 1 minuto.',
      'Ative o Buscar (iPhone: Ajustes → [seu nome] → Buscar) ou o Encontre meu dispositivo (Android).',
      'Confira se o apagamento remoto está disponível para esse aparelho (está, assim que o Buscar estiver ligado).',
      'Notebook: configure para exigir a senha imediatamente após a suspensão ou o protetor de tela.',
      'Notebook: ative o FileVault (Mac) ou o BitLocker (Windows) e guarde a chave de recuperação offline.',
    ],
  },
  'lockdown-mode': {
    title: "Coloque o seu celular no modo de segurança mais rígido",
    time: '~15 minutos',
    why: 'Se você tem adversários capazes, o Modo de Isolamento da Apple desativa os caminhos de ataque usados por spywares mercenários. Foi feito exatamente para pessoas que são visadas por quem são.',
    steps: [
      'No iPhone/Mac: Ajustes → Privacidade e Segurança → Modo de Isolamento.',
      'Leia primeiro o que ele restringe. Ele troca um pouco de conveniência por uma proteção forte.',
      'Usuários de Android: mantenha as atualizações de segurança em dia, evite fontes de aplicativos fora da Play Store e considere um aparelho separado e limpo para trabalho sensível.',
    ],
    subtasks: [
      'Leia a página de suporte da Apple (ferramenta acima) para saber o que vai deixar de funcionar: algumas mensagens, anexos e sites são bloqueados.',
      'No iPhone: Ajustes → Privacidade e Segurança → Modo de Isolamento.',
      'Role para baixo, toque em “Ativar Modo de Isolamento” e confirme. O celular reinicia.',
      'Teste uma vez os aplicativos que você usa todo dia e anote o que deixou de funcionar; a maioria das pessoas consegue conviver com isso.',
      'Alternativa para Android, no lugar desta lista: confirme que está totalmente atualizado, remova todos os aplicativos de fora da Play Store e mantenha um aparelho comum e separado para trabalho sensível.',
    ],
    tools: [{}],
  },
}
