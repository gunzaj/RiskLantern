import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Onde você guarda suas senhas?',
    help: 'Um gerenciador de senhas é um aplicativo que lembra todas as suas senhas por você. Assim, cada conta pode ter uma senha diferente.',
    options: {
      all: { label: 'Em um gerenciador de senhas, para todas as minhas contas', hint: 'Bitwarden, 1Password, Chaves do iCloud…' },
      some: { label: 'Em um gerenciador de senhas, mas só para algumas contas' },
      browser: { label: 'Meu navegador salva as senhas para mim', hint: 'Chrome, Safari, Edge…' },
      none: { label: 'Eu decoro ou anoto', hint: 'De cabeça, no papel, em um aplicativo de notas' },
    },
  },
  email_mfa: {
    title: 'Além da senha, o que você precisa para entrar no seu e-mail principal?',
    help: 'Seu e-mail é a chave de todo o resto: quem entra nele consegue trocar as suas outras senhas. Muitas contas têm mais de uma destas opções ligadas. Marque todas as que você usa.',
    options: {
      none: { label: 'Mais nada, só a senha' },
      sms: { label: 'Um código enviado por mensagem de texto (SMS)' },
      app: { label: 'Um código de um aplicativo no meu celular', hint: 'É o chamado aplicativo autenticador: Google Authenticator, Authy…' },
      push: { label: 'Eu toco em “Sim, sou eu” no celular', hint: 'Um aviso do Google, da Microsoft ou da Apple que aparece na tela' },
      key: { label: 'Minha digital, meu rosto ou uma chave de segurança', hint: 'É a chamada passkey: Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  sms_money: {
    title: 'Seu banco, ou outra conta em que você tem dinheiro, manda códigos de acesso por mensagem de texto?',
    help: 'Banco, aplicativo de investimentos, corretora de cripto. Os códigos enviados por mensagem de texto são os mais fáceis de roubar.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  updates: {
    title: 'Seu celular e seu computador instalam as atualizações sozinhos?',
    help: 'As atualizações fecham falhas de segurança que os criminosos já conhecem. Celulares costumam se atualizar sozinhos; computadores muitas vezes esperam você clicar.',
    options: {
      yes: { label: 'Sim, todos os meus aparelhos', hint: 'Escolha esta também se você só tem celular' },
      phone: { label: 'Meu celular sim, meu computador não' },
      computer: { label: 'Meu computador sim, meu celular não' },
      no: { label: 'Nenhum dos dois. Eu deixo para depois ou nem faço' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  device_backup: {
    title: 'Se o seu celular quebrasse ou sumisse amanhã, você ainda teria suas fotos e arquivos?',
    help: 'Um backup é uma segunda cópia, salva automaticamente, por exemplo na internet ou em um computador.',
    options: {
      yes: { label: 'Sim, tudo é copiado automaticamente' },
      partial: { label: 'Algumas coisas, mas não tudo' },
      no: { label: 'Não, só existem no meu celular' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  past_incidents: {
    title: 'Alguma destas coisas já aconteceu com você?',
    help: 'Quem já foi vítima uma vez tem mais chance de virar alvo de novo.',
    options: {
      phished: { label: 'Caí em um golpe ou em uma mensagem falsa' },
      simswap: { label: 'Alguém tomou o meu número de celular', hint: 'É o chamado SIM swap' },
      hacked: { label: 'Alguém entrou em uma das minhas contas' },
      breach: { label: 'Uma empresa que eu uso teve meus dados roubados ou vazados', hint: 'É o chamado vazamento de dados' },
      stolen: { label: 'Roubaram meu celular, meu computador ou minha carteira' },
      nothing: { label: 'Não, nada disso' },
    },
  },
  incident_recent: {
    title: 'Quais destas coisas aconteceram nos últimos 30 dias?',
    help: 'Algo recente coloca passos urgentes no topo do seu plano. O que aconteceu há mais tempo continua contando para os seus riscos.',
    options: {
      phished: { label: 'Caí em um golpe ou em uma mensagem falsa' },
      hacked: { label: 'Alguém entrou em uma das minhas contas' },
      stolen: { label: 'Roubaram meu celular, meu computador ou minha carteira' },
      none: { label: 'Nenhuma delas, foi há mais tempo' },
    },
  },
  family: {
    title: 'Se algo acontecesse com você, outra pessoa precisaria ter acesso ao seu dinheiro ou às suas contas?',
    help: 'Por exemplo, seu companheiro ou companheira, seus filhos ou outros familiares.',
    options: {
      no: { label: 'Não, só eu' },
      yes: { label: 'Sim, alguém precisaria' },
    },
  },
  travel: {
    title: 'Quantas vezes por ano você viaja para outro país?',
    help: 'Conte toda viagem ao exterior, a trabalho ou a passeio. Fiscalizações na fronteira e redes Wi-Fi desconhecidas colocam seus aparelhos em mais risco.',
    options: {
      no: { label: 'Nunca, ou uma ou duas vezes por ano' },
      often: { label: 'Três vezes por ano ou mais' },
    },
  },
  public_profile: {
    title: 'Outras pessoas sabem que você tem cripto ou muito dinheiro?',
    help: 'Por exemplo, por causa de posts na internet, de um nome de usuário conhecido, de palestras em eventos ou porque você é dono de uma empresa.',
    options: {
      no: { label: 'Não, eu não conto para ninguém' },
      somewhat: { label: 'Algumas pessoas sabem', hint: 'Amigos, família, um post ou outro na internet' },
      yes: { label: 'Sim, é público', hint: 'Eu posto sobre isso ou sou conhecido por isso' },
    },
  },
  at_risk: {
    title: 'Seu trabalho ou seu ativismo pode fazer de você um alvo?',
    help: 'Por exemplo, jornalistas, ativistas, defensores de direitos humanos e executivos conhecidos.',
    options: {
      no: { label: 'Não' },
      yes: { label: 'Sim' },
    },
  },
  money_accounts: {
    title: 'Quais destes você tem?',
    help: 'Marque tudo o que você tem. As próximas perguntas dependem da sua resposta.',
    options: {
      bank: { label: 'Conta em banco ou poupança' },
      broker: { label: 'Investimentos: ações, fundos, ETFs', hint: 'Em um aplicativo de investimentos ou em uma corretora' },
      retirement: { label: 'Previdência ou plano de aposentadoria', hint: 'Previdência privada, fundo de pensão, plano da empresa' },
      crypto: { label: 'Cripto: Bitcoin, Ethereum ou outras moedas', hint: 'Em uma corretora, em um aplicativo ou em um aparelho' },
      none: { label: 'Nenhum destes' },
    },
  },
  invest_size: {
    title: 'Mais ou menos quanto você tem no banco e nos investimentos, somando tudo?',
    help: 'Não conte cripto, isso a gente pergunta depois. Um chute aproximado já serve. Só você vê esta resposta.',
    options: {
      small: { label: 'Menos de R$ 50.000' },
      medium: { label: 'De R$ 50.000 a R$ 500.000' },
      large: { label: 'Mais de R$ 500.000' },
    },
  },
  money_mfa: {
    title: 'Além da senha, o que você precisa para entrar na sua conta de dinheiro mais importante?',
    help: 'Pense na conta de banco ou de investimentos que você menos gostaria de perder. Marque tudo o que você usa.',
    options: {
      none: { label: 'Mais nada, só a senha' },
      sms: { label: 'Um código enviado por mensagem de texto (SMS)' },
      app: { label: 'Um código de um aplicativo no meu celular', hint: 'É o chamado aplicativo autenticador, ou um código do próprio aplicativo do banco' },
      push: { label: 'Eu confirmo o acesso no aplicativo do meu banco', hint: 'Aparece um aviso perguntando “É você?”' },
      key: { label: 'Minha digital, meu rosto ou uma chave de segurança', hint: 'É a chamada passkey: Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  money_alerts: {
    title: 'Você recebe um aviso na hora quando sai dinheiro da sua conta?',
    help: 'Uma notificação, um SMS ou um e-mail a cada pagamento, transferência ou novo acesso.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  worries: {
    title: 'O que mais preocupa você?',
    help: 'Marque tudo o que preocupa você, ou “Não tenho certeza”. Vamos comparar suas preocupações com o que realmente acontece com as pessoas.',
    options: {
      scams: { label: 'Golpes e ligações de falso suporte' },
      hackers: { label: 'Alguém invadir as minhas contas' },
      banktakeover: { label: 'Alguém esvaziar minha conta no banco ou meus investimentos' },
      investscam: { label: 'Investimentos falsos e falsos consultores' },
      identity: { label: 'Alguém se passar por mim', hint: 'Roubo de identidade' },
      simswap: { label: 'Alguém tomar o meu número de celular', hint: 'SIM swap' },
      malware: { label: 'Um vírus no meu celular ou computador' },
      theft: { label: 'Roubarem meus aparelhos ou meus backups' },
      violence: { label: 'Ser ameaçado ou assaltado pessoalmente' },
      losing: { label: 'Eu mesmo perder o acesso às minhas contas ou à minha cripto' },
      dataloss: { label: 'Perder minhas fotos e arquivos' },
      vendor: { label: 'A empresa da minha carteira de cripto quebrar' },
      privacy: { label: 'As pessoas descobrirem o que eu tenho' },
      unsure: { label: 'Não tenho certeza, me mostre o que importa' },
    },
  },
  crypto_holdings: {
    title: 'Mais ou menos quanto você tem em cripto?',
    help: 'Um chute aproximado já serve. Só você vê esta resposta.',
    options: {
      none: { label: 'Nada' },
      small: { label: 'Menos de R$ 5.000', hint: 'Um trocado' },
      medium: { label: 'De R$ 5.000 a R$ 250.000', hint: 'Uma economia importante' },
      large: { label: 'Mais de R$ 250.000', hint: 'Dinheiro que muda uma vida' },
    },
  },
  crypto_where: {
    title: 'Onde está a sua cripto?',
    help: 'Marque todos os lugares que você usa. Em uma corretora, uma empresa guarda a cripto para você. Em um aplicativo de carteira ou em uma carteira de hardware, quem guarda é você.',
    options: {
      exchange: { label: 'Com uma empresa, em uma corretora de cripto ou aplicativo de investimentos', hint: 'Eu entro com e-mail e senha: Coinbase, Binance, Kraken…' },
      hot: { label: 'Em um aplicativo de carteira no meu celular ou computador', hint: 'É a chamada carteira quente (hot wallet): MetaMask, Trust Wallet, Phantom…' },
      cold: { label: 'Em uma carteira de hardware', hint: 'Um aparelhinho à parte, a chamada carteira fria (cold wallet): Trezor, Ledger…' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  backup: {
    title: 'Onde você guarda suas palavras de recuperação?',
    help: 'As palavras de recuperação são as 12 a 24 palavras que a sua carteira mostrou quando você a configurou (também chamadas de frase de recuperação ou seed phrase). Com elas, você recupera sua cripto se perder o celular ou o aparelho. Marque todos os lugares onde existe uma cópia.',
    options: {
      'paper-one': { label: 'Em uma única folha de papel' },
      multi: { label: 'Em mais de uma cópia, em lugares diferentes' },
      metal: { label: 'Gravadas em metal', hint: 'Uma placa ou cápsula de aço' },
      digital: { label: 'Em uma foto ou captura de tela', hint: 'No meu celular ou computador' },
      cloud: { label: 'Em um armazenamento na internet, em um aplicativo de notas ou em um e-mail', hint: 'iCloud, Google Drive, Dropbox, Notas…' },
      pm: { label: 'No meu gerenciador de senhas', hint: 'Bitwarden, 1Password…' },
      none: { label: 'Em lugar nenhum, não tenho cópia' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  seed_handling: {
    title: 'Você já digitou suas palavras de recuperação em um celular, computador ou site?',
    help: 'As palavras de recuperação são as 12 a 24 palavras que apareceram quando você configurou a carteira. Quem vê essas palavras pode levar a sua cripto. Por isso, elas nunca devem ser digitadas, fotografadas nem enviadas para lugar nenhum.',
    options: {
      never: { label: 'Não, nunca' },
      typed: { label: 'Sim, pelo menos uma vez' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  seed_where: {
    title: 'Onde você digitou as palavras?',
    help: 'Marque todos os lugares que se aplicam. Se você não tem certeza de já ter digitado, marque onde isso pode ter acontecido. Configurar um aplicativo de carteira com as palavras dele mesmo é normal. Em qualquer outro lugar, não é.',
    options: {
      'hot-app': { label: 'No aplicativo de carteira ao qual essas palavras pertencem', hint: 'Para configurar ou restaurar uma carteira em aplicativo: MetaMask, Trust Wallet, Phantom…' },
      'hw-device': { label: 'As palavras da minha carteira de hardware, em um celular ou computador', hint: 'Por exemplo, para “importar” ou “sincronizar” a carteira em um aplicativo' },
      site: { label: 'Em um site, em um formulário ou em um chat', hint: 'Vale também para um chat de “suporte”, um e-mail ou uma janela pop-up' },
      shared: { label: 'Eu entreguei ou enviei as palavras para alguém', hint: 'Vale também para “atendentes de suporte” ou alguém que ofereceu ajuda' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  verify: {
    title: 'Antes de enviar cripto, onde você confere o endereço?',
    help: 'O endereço é o código comprido que diz para onde a sua cripto vai. Um vírus pode trocar esse código na sua tela sem você perceber.',
    options: {
      device: { label: 'Na tela da minha carteira de hardware' },
      computer: { label: 'Na tela do meu celular ou computador' },
      skip: { label: 'Eu não confiro de verdade' },
      na: { label: 'Eu nunca envio cripto' },
    },
  },
  passphrase: {
    title: 'Você adicionou uma passphrase à sua carteira de hardware?',
    help: 'A passphrase é uma palavra secreta a mais, que você mesmo escolhe e que se soma às suas palavras de recuperação (às vezes chamada de “25ª palavra”). Não é o seu PIN.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não' },
      unknown: { label: 'Não sei o que é isso' },
    },
  },
}
