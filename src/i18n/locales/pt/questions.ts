import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: 'Como você gerencia suas senhas?',
    options: {
      all: { label: 'Gerenciador de senhas em tudo', hint: 'Bitwarden, 1Password, Chaves do iCloud…' },
      some: { label: 'Gerenciador de senhas em algumas contas' },
      none: { label: 'Na cabeça, no navegador ou em anotações' },
    },
  },
  email_mfa: {
    title: 'O que protege o seu e-mail principal além da senha?',
    help: 'Sua caixa de entrada é a chave-mestra: quem controla o e-mail consegue redefinir quase todo o resto.',
    options: {
      none: { label: 'Nada, só a senha' },
      sms: { label: 'Códigos por mensagem de texto (SMS)' },
      app: { label: 'Aplicativo autenticador', hint: 'Google Authenticator, Authy…' },
      key: { label: 'Passkey ou chave de segurança', hint: 'Face ID, YubiKey…' },
    },
  },
  sms_money: {
    title: 'Alguma conta de dinheiro depende de códigos por SMS?',
    help: 'Banco, corretora de cripto, corretora de valores. Qualquer lugar em que mensagens de texto sejam seu segundo fator ou seu método de recuperação.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  updates: {
    title: 'Seu celular e seu computador instalam as atualizações automaticamente?',
    options: {
      yes: { label: 'Sim, automaticamente' },
      no: { label: 'Não, eu adio' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  device_backup: {
    title: 'Se o seu celular parasse de funcionar amanhã, suas fotos e arquivos estariam salvos?',
    help: 'Backups automáticos na nuvem ou no computador, não apenas fotos guardadas no próprio aparelho.',
    options: {
      yes: { label: 'Sim, com backup automático' },
      partial: { label: 'Algumas coisas, não tudo' },
      no: { label: 'Sem backup' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  past_incidents: {
    title: 'Algo disso já aconteceu com você?',
    help: 'Incidentes passados são o melhor indicador de uma nova tentativa.',
    options: {
      phished: { label: 'Caí em phishing ou em um golpe' },
      simswap: { label: 'Meu número de telefone sofreu SIM swap' },
      hacked: { label: 'Uma conta minha foi invadida' },
      breach: { label: 'Meu e-mail ou outros dados pessoais apareceram em um vazamento de dados' },
      stolen: { label: 'Roubaram um aparelho ou uma carteira minha' },
      nothing: { label: 'Não, nada disso' },
    },
  },
  family: {
    title: 'Alguém precisaria ter acesso aos seus bens se algo acontecesse com você?',
    help: 'Cônjuge, família, herdeiros. A questão aqui é disponibilidade, não atacantes.',
    options: {
      no: { label: 'Não, só eu' },
      yes: { label: 'Sim, mais cedo ou mais tarde' },
    },
  },
  travel: {
    title: 'Você viaja para o exterior com frequência?',
    help: 'Travessias de fronteira e redes desconhecidas mudam o cálculo para aparelhos e backups.',
    options: {
      no: { label: 'Raramente ou nunca' },
      often: { label: 'Sim, com regularidade' },
    },
  },
  public_profile: {
    title: 'Você tem ligação pública com cripto ou com patrimônio?',
    help: 'Pense em: postar sobre o que você tem, ter um perfil público conhecido, palestrar em eventos, aparecer como proprietário ou fundador.',
    options: {
      no: { label: 'Não, mantenho em sigilo' },
      somewhat: { label: 'Mais ou menos', hint: 'Posts ocasionais, círculos pequenos sabem' },
      yes: { label: 'Sim, abertamente', hint: 'Figura pública, perfil conhecido, dados expostos' },
    },
  },
  at_risk: {
    title: 'Seu trabalho ou seu ativismo coloca você em risco elevado?',
    help: 'Jornalistas, ativistas, defensores de direitos humanos e executivos de grande visibilidade enfrentam adversários mais capazes.',
    options: {
      no: { label: 'Não' },
      yes: { label: 'Sim' },
    },
  },
  money_accounts: {
    title: 'Você tem alguma destas contas de dinheiro?',
    help: 'Banco, investimentos, previdência, cripto. Marque todas as que se aplicam: as próximas perguntas se adaptam ao que você escolher.',
    options: {
      bank: { label: 'Banco / conta poupança' },
      broker: { label: 'Corretora / ações / ETFs', hint: 'Aplicativo de trading, corretora, plataforma de fundos' },
      retirement: { label: 'Aposentadoria / previdência', hint: 'Previdência privada, fundo de pensão, plano da empresa' },
      crypto: { label: 'Cripto (autocustódia ou corretora)' },
      none: { label: 'Nenhuma destas' },
    },
  },
  invest_size: {
    title: 'Mais ou menos quanto suas contas bancárias e de investimento guardam, somadas?',
    help: 'Sem contar cripto, que perguntamos à parte. Só faixas aproximadas, ninguém vê isso além de você.',
    options: {
      small: { label: 'Menos de US$ 10.000' },
      medium: { label: 'De US$ 10.000 a US$ 100.000' },
      large: { label: 'Mais de US$ 100.000' },
    },
  },
  money_mfa: {
    title: 'O que protege a sua conta de dinheiro mais importante além da senha?',
    help: 'Banco, corretora ou previdência: aquela que você menos gostaria de perder.',
    options: {
      none: { label: 'Nada, só a senha' },
      sms: { label: 'Códigos por mensagem de texto (SMS)' },
      app: { label: 'Aplicativo autenticador' },
      key: { label: 'Passkey ou chave de segurança' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  money_alerts: {
    title: 'Você recebe alertas instantâneos quando o dinheiro se movimenta?',
    help: 'Alertas por notificação, SMS ou e-mail para logins, transferências e saques.',
    options: {
      yes: { label: 'Sim, com alertas ativados' },
      no: { label: 'Não' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  worries: {
    title: 'O que tira o seu sono?',
    help: 'Marque tudo o que preocupa você, inclusive “não sei”. Vamos comparar suas respostas com o que realmente acontece com as pessoas.',
    options: {
      scams: { label: 'Golpes e falso suporte' },
      hackers: { label: 'Hackers invadindo contas' },
      banktakeover: { label: 'Alguém esvaziando meu banco ou corretora' },
      investscam: { label: 'Golpes de investimento e falsos consultores' },
      identity: { label: 'Roubo de identidade' },
      simswap: { label: 'SIM swap' },
      malware: { label: 'Malware e vírus' },
      theft: { label: 'Roubo de aparelhos ou backups' },
      violence: { label: 'Confronto físico' },
      losing: { label: 'Eu mesmo perder o acesso' },
      dataloss: { label: 'Perder fotos e arquivos' },
      vendor: { label: 'A empresa da minha carteira me deixar na mão' },
      privacy: { label: 'Pessoas descobrindo o que eu tenho' },
      unsure: { label: 'Não sei, mostre o que importa' },
    },
  },
  crypto_holdings: {
    title: 'Você tem criptomoedas?',
    help: 'Só faixas aproximadas. Ninguém vê isso além de você.',
    options: {
      none: { label: 'Nenhuma cripto' },
      small: { label: 'Sim, menos de US$ 1.000', hint: 'Trocado' },
      medium: { label: 'Sim, de US$ 1.000 a US$ 50.000', hint: 'Uma economia relevante' },
      large: { label: 'Sim, mais de US$ 50.000', hint: 'Dinheiro que muda uma vida' },
    },
  },
  hww: {
    title: 'Você usa uma carteira de hardware?',
    help: 'Um pequeno dispositivo dedicado (Trezor, Ledger, Coldcard…) que mantém suas chaves longe do computador.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não, só aplicativo ou corretora' },
      unknown: { label: 'Não sei o que é isso' },
    },
  },
  seed_handling: {
    title: 'As suas palavras de recuperação já tiveram contato com um computador ou celular?',
    help: 'Digitadas em um site, salvas como foto, coladas em anotações ou em um documento na nuvem.',
    options: {
      never: { label: 'Nunca, só papel ou metal' },
      typed: { label: 'Sim, pelo menos uma vez' },
      unsure: { label: 'Não tenho certeza' },
    },
  },
  backup: {
    title: 'Onde fica o backup da sua frase de recuperação?',
    help: 'Marque todas as que se aplicam. É comum ter várias cópias em lugares diferentes.',
    options: {
      'paper-one': { label: 'Uma cópia em papel' },
      metal: { label: 'Backup em metal' },
      multi: { label: 'Várias cópias, em lugares separados' },
      digital: { label: 'Foto, anotação ou arquivo na nuvem' },
      none: { label: 'Sem backup' },
    },
  },
  verify: {
    title: 'Quando você envia cripto, como confere o endereço?',
    options: {
      device: { label: 'Na tela da carteira de hardware' },
      computer: { label: 'Na tela do meu computador ou celular' },
      na: { label: 'Eu não envio transações' },
    },
  },
  passphrase: {
    title: 'Você usa uma passphrase (a “25ª palavra”) na sua carteira?',
    help: 'Uma palavra extra que só você conhece, que cria carteiras ocultas além da frase de recuperação.',
    options: {
      yes: { label: 'Sim' },
      no: { label: 'Não' },
      unknown: { label: 'Nunca ouvi falar' },
    },
  },
}
