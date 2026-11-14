import type { RecText } from '../../content'

export const recs2: Record<string, RecText> = {
  'money-mfa': {
    title: 'Proteja suas contas de dinheiro com verificação em duas etapas por aplicativo',
    time: '~15 minutos por conta',
    need: 'Seu celular com um aplicativo autenticador, os logins do banco e da corretora, e papel para os códigos de backup.',
    toolsTitle: 'Escolha um aplicativo autenticador',
    learn: [
      {
        q: 'MFA, 2FA, verificação em duas etapas: é tudo a mesma coisa?',
        a: 'Quase. Todos significam “uma segunda prova além da sua senha”. Cada site usa um nome diferente para a mesma ideia.',
      },
      {
        q: 'O que é um aplicativo autenticador?',
        a: 'Um aplicativo gratuito no celular que mostra um código novo de 6 dígitos a cada 30 segundos. Depois da senha, você digita o código do momento. Uma senha roubada, sozinha, já não basta para entrar.',
      },
      {
        q: 'Por que não usar só mensagens de texto?',
        a: 'Os códigos por SMS podem ser desviados para o celular de um atacante (um “SIM swap”) ou arrancados de você em tempo real. Os códigos de um aplicativo nunca passam pela rede da operadora.',
      },
      {
        q: 'O que é uma passkey?',
        a: 'Um login guardado no seu aparelho e liberado com a sua digital, o seu rosto ou o seu PIN; alguns sites a chamam de “chave de acesso”. Ela só funciona no site verdadeiro, então um site falso não consegue roubá-la.',
      },
    ],
    lookFor: [
      'Código aberto, ou de uma empresa com um longo histórico de segurança.',
      'Um jeito de fazer backup ou transferir seus códigos, para que perder o celular não seja um desastre.',
      'Sem anúncios e sem pressão de “teste grátis”.',
      'Instalado na loja oficial de aplicativos do seu celular ou no site do próprio fabricante, nunca por um anúncio ou resultado de busca.',
    ],
    why: 'Os logins de banco, corretora e previdência valem mais do que o seu e-mail, mas a maioria das pessoas os protege menos: uma senha repetida mais códigos por SMS que um atacante pode interceptar. Um aplicativo autenticador ou uma passkey nessas contas é a defesa de maior impacto para o seu dinheiro.',
    steps: [
      'Liste as suas contas de dinheiro: banco, corretora, previdência.',
      'Em cada uma, troque o segundo fator de SMS para um aplicativo autenticador ou uma passkey.',
      'Guarde os códigos de backup/recuperação em papel, não como capturas de tela.',
    ],
    subtasks: [
      'Anote todas as contas de dinheiro em que você faz login (banco, corretora, previdência, portal do fundo de pensão).',
      'Abra a primeira e vá até as configurações de segurança / login dela.',
      'Adicione um aplicativo autenticador ou uma passkey como segundo fator.',
      'DESLIGUE os códigos por mensagem de texto (SMS) dessa conta.',
      'Guarde os códigos de backup em papel, em um lugar seguro.',
      'Repita em cada conta de dinheiro que restar.',
      'Saia de uma conta e entre de novo para confirmar que o novo método funciona.',
    ],
    tools: [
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
    ],
  },
  'money-alerts': {
    title: 'Ative os alertas em todas as contas de dinheiro',
    time: '~15 minutos',
    need: 'Os aplicativos do seu banco, da corretora e da previdência, com login feito no celular.',
    learn: [
      {
        q: 'Por que ativar os alertas?',
        a: 'A maioria das invasões só é descoberta semanas depois, no extrato. Um alerta instantâneo permite bloquear a conta enquanto o estrago ainda pode ser desfeito.',
      },
    ],
    why: 'A maioria das invasões de conta é descoberta semanas depois, pelo extrato. Alertas instantâneos de logins, transferências e saques fazem de você o seu próprio departamento de fraude: você vê o ataque enquanto ele ainda é reversível.',
    steps: [
      'Em cada aplicativo de banco, corretora e previdência, abra as notificações ou alertas.',
      'Ative alertas para acessos à conta, transferências, saques e novos favorecidos.',
      'Escolha notificação + e-mail, para que um canal que falhe não deixe você no silêncio.',
    ],
    subtasks: [
      'Abra o aplicativo do seu banco e encontre Alertas ou Notificações nas configurações.',
      'Ative alertas para acessos à conta, transferências, saques e novos favorecidos.',
      'Ative o envio por notificação e por e-mail, se for oferecido.',
      'Repita no aplicativo da sua corretora.',
      'Repita no portal da previdência, se ele oferecer alertas.',
      'Faça uma transferência de teste para si mesmo ou use o botão “enviar alerta de teste”, se houver.',
    ],
  },
  'credit-freeze': {
    title: 'Congele os seus cadastros de crédito',
    time: '~20 minutos',
    need: 'Alguns dados pessoais (nome, endereço, número do documento) e o seu gerenciador de senhas aberto, para salvar cada PIN.',
    learn: [
      {
        q: 'O que é um congelamento de crédito?',
        a: 'Impede que qualquer pessoa, inclusive você, abra novo crédito em seu nome até que você o libere. Liberar leva minutos, e é assim que você pede um empréstimo mais tarde.',
      },
      {
        q: 'O congelamento prejudica a minha pontuação de crédito?',
        a: 'Não. O congelamento não muda a sua pontuação nem as suas contas existentes. Ele só impede que novos credores consultem o seu cadastro.',
      },
    ],
    why: 'O congelamento tranca a porta por onde os ladrões de identidade entram: ninguém consegue abrir crédito em seu nome enquanto ele estiver ativo, nem você, até liberá-lo temporariamente, o que leva minutos. É gratuito, reversível e a melhor defesa contra fraudes de abertura de contas novas.',
    steps: [
      'Faça o congelamento em cada grande birô (Equifax, Experian, TransUnion, mais os equivalentes do seu país).',
      'Salve cada PIN ou login de conta no seu gerenciador de senhas.',
      'Adicione um alerta de fraude gratuito ou um aviso de monitoramento de crédito, onde for oferecido.',
    ],
    subtasks: [
      'Procure a página oficial de congelamento de cada birô de crédito do seu país.',
      'Peça o congelamento em cada um e confirme que recebeu uma confirmação.',
      'Salve cada PIN ou login no seu gerenciador de senhas.',
      'Veja se o seu banco oferece monitoramento de crédito gratuito e ative.',
      'Anote como liberar temporariamente um congelamento, para a próxima vez que pedir crédito.',
    ],
    tools: [{}, {}, {}],
  },
  'scam-rules': {
    title: 'Defina regras pessoais para movimentar dinheiro',
    time: '~15 minutos',
    why: 'Os golpes de investimento não invadem nada: eles convencem você a mandar o dinheiro por conta própria, muitas vezes ao longo de dias de conversa simpática. Algumas regras combinadas antecipadamente (nunca ter pressa, sempre confirmar por um segundo canal) bloqueiam a categoria inteira, porque toda versão do golpe precisa que você as ignore.',
    steps: [
      'Adote uma regra de 24 horas para qualquer investimento inesperado ou transferência urgente.',
      'Confirme cada novo favorecido por um segundo canal em que você confia.',
      'Decida desde já que você nunca vai instalar software de acesso remoto para um “suporte”.',
    ],
    subtasks: [
      'Escreva a sua regra: nenhum investimento ou transferência é decidido no mesmo dia em que foi proposto.',
      'Escreva a sua regra de confirmação: todo novo destinatário é confirmado por um canal separado e confiável (aplicativo oficial, telefone conhecido, pessoalmente).',
      'Conte as suas regras a mais uma pessoa, para que ela possa cobrar você.',
      'Apague ou denuncie uma mensagem suspeita de investimento que você recebeu, como treino.',
      'Salve nos favoritos os sites oficiais do seu banco e da sua corretora e acesse-os só pelos favoritos a partir de agora.',
    ],
  },
  'device-backup': {
    title: 'Faça backup do seu celular e do seu computador',
    time: '~45 minutos',
    need: 'Seu celular e seu computador. Um HD externo ajuda se você faz o backup do computador em casa.',
    toolsTitle: 'Opções de backup já incluídas',
    learn: [
      {
        q: 'Sincronizar com a nuvem não é a mesma coisa que um backup?',
        a: 'Não. A sincronização espelha toda mudança, inclusive exclusões e danos de ransomware. Um backup guarda cópias mais antigas às quais você pode voltar.',
      },
      {
        q: 'De quanto armazenamento eu preciso?',
        a: 'Veja quanto o seu celular e o seu computador usam (Ajustes ou Configurações → Armazenamento). Os planos gratuitos na nuvem são pequenos, então muita gente precisa de um plano pago barato ou de um HD externo.',
      },
    ],
    builtIn: [
      {
        name: 'Backup do iCloud (iPhone)',
        note: 'Ajustes → [seu nome] → iCloud → Backup do iCloud. O armazenamento grátis é pequeno, então talvez você precise de um plano pago barato.',
        tags: ['Já incluído'],
      },
      {
        name: 'Backup do Google (Android)',
        note: 'Configurações → Google → Backup. Cobre aplicativos, configurações e mensagens. Para as fotos, confira também se o backup do Google Fotos está ligado.',
        tags: ['Já incluído'],
      },
      {
        name: 'Time Machine (Mac)',
        note: 'Conecte um HD externo e siga a instrução em Ajustes do Sistema → Geral → Time Machine.',
        tags: ['Já incluído'],
      },
      {
        name: 'Histórico de Arquivos / OneDrive (Windows)',
        note: 'Pesquise “Histórico de Arquivos” ou “backup do OneDrive” nas Configurações e ative.',
        tags: ['Já incluído'],
      },
    ],
    why: 'Celulares são perdidos, roubados e deixam de funcionar; ransomware tranca computadores de famílias todos os dias. Um backup automático transforma um desastre em uma tarde de restauração. É o equivalente fora do mundo cripto do backup da frase de recuperação: chato, barato e a coisa de que mais gente se arrepende de ter pulado.',
    steps: [
      'Ative o backup automático na nuvem do seu celular (iCloud ou Google One).',
      'Ative o backup automático do seu computador (Time Machine, Histórico de Arquivos ou um drive na nuvem).',
      'Confira se fotos, documentos e exportações do gerenciador de senhas estão incluídos.',
    ],
    subtasks: [
      'No celular: abra as configurações de backup e confirme que o backup automático está LIGADO.',
      'Veja a data do último backup bem-sucedido: se estiver antiga ou ausente, faça um agora.',
      'No computador: ative o backup embutido (Time Machine no Mac, Histórico de Arquivos ou OneDrive no Windows).',
      'Confirme que a sua pasta mais importante (fotos, documentos) está dentro do backup, e não fora dele.',
      'Anote onde o backup fica e como você o restauraria.',
    ],
  },
  'money-inheritance': {
    title: 'Escreva como o seu dinheiro pode ser encontrado',
    time: 'cerca de uma hora',
    need: 'Um documento em branco ou uma folha de papel, e uma pessoa de confiança em mente.',
    warning:
      'Nunca coloque senhas, PINs ou números completos de conta nesta carta. Ela só diz o que existe e para quem ligar.',
    learn: [
      {
        q: 'É seguro escrever isso?',
        a: 'Sim, porque a carta não guarda segredos: só os nomes das instituições, onde ficam os extratos e quem deve agir. Quem a encontrar não consegue entrar em nada.',
      },
      {
        q: 'Onde a carta deve ficar?',
        a: 'Em um lugar que a sua pessoa de confiança consiga alcançar depois que algo acontecer com você: com um advogado, em um cofre em casa ou lacrada com um inventariante de confiança. Avise que ela existe.',
      },
    ],
    why: 'Sem um mapa, os seus herdeiros recebem uma caça ao tesouro: contas desconhecidas, logins desconhecidos, consultores desconhecidos. Uma carta em linguagem simples, listando o que existe e para quem ligar, sem nenhuma senha, é o que transforma contas em herança.',
    steps: [
      'Liste cada conta de banco, corretora e previdência apenas pelo nome da instituição.',
      'Indique a sua pessoa de confiança e onde a carta fica (advogado, cofre, envelope lacrado).',
      'Nunca ponha senhas, PINs ou números completos de conta na carta.',
    ],
    subtasks: [
      'Abra um documento em branco e liste cada instituição financeira pelo nome (sem logins, sem números).',
      'Anote mais ou menos onde ficam os extratos ou como se recuperaria o acesso.',
      'Indique a pessoa que deve agir e uma segunda pessoa de reserva.',
      'Decida o mecanismo: carta lacrada com um advogado, cofre em casa ou inventariante de confiança.',
      'Guarde a carta onde ela será encontrada e avise essa pessoa de que ela existe.',
      'Coloque um lembrete anual na sua agenda para atualizá-la.',
    ],
  },
}
