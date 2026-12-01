import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: "Golpes e mensagens falsas",
    blurb:
      'E-mails, mensagens, atendentes e sites falsos que enganam você para que entregue senhas ou a frase de recuperação. De longe, a forma mais comum de as pessoas perderem dinheiro e contas.',
  },
  'password-reuse': {
    name: "Senhas repetidas e vazadas",
    blurb: "Um site invadido entrega aos criminosos a senha que você usa em todo lugar. Depois eles testam essa senha automaticamente no seu e-mail, no seu banco e na sua corretora.",
  },
  'sim-swap': {
    name: "Alguém assumir o seu número de celular",
    blurb:
      'Um atacante convence ou suborna a sua operadora a transferir o seu número para o chip dele, interceptando códigos por SMS e redefinições das suas contas mais importantes.',
  },
  'money-takeover': {
    name: "Alguém entrar na sua conta do banco ou de investimentos",
    blurb:
      'Senhas roubadas, códigos por SMS interceptados ou uma redefinição pelo seu e-mail permitem que um atacante entre como se fosse você e tire o dinheiro. Funciona contra bancos, corretoras e contas de previdência.',
  },
  'investment-scams': {
    name: "Golpes de investimento e falsos consultores",
    blurb: "Longas conversas amigáveis que terminam em um investimento falso, plataformas de trading falsas, gente prometendo “retorno garantido” e falsos atendentes de suporte. É o jeito que mais cresce de pessoas comuns perderem dinheiro, sem precisar invadir nada.",
  },
  'identity-theft': {
    name: "Alguém usar a sua identidade",
    blurb:
      'Dados pessoais vazados são reutilizados para abrir crédito, empréstimos ou planos de celular em seu nome. Em geral você recupera o dinheiro, mas limpar a bagunça leva semanas.',
  },
  'data-loss': {
    name: "Perder fotos, arquivos e acessos",
    blurb:
      'Um celular que morre, um ransomware ou uma senha esquecida sem caminho de recuperação. Não precisa de atacante, e para a maioria das pessoas isso é mais provável do que qualquer invasão direcionada.',
  },
  malware: {
    name: "Vírus e aplicativos maliciosos",
    blurb:
      'Aplicativos infectados, programas piratas e extensões de navegador maliciosas podem roubar senhas, trocar endereços de carteira que você cola ou espionar tudo o que você faz.',
  },
  'remote-key-theft': {
    name: "Chaves de cripto roubadas do seu celular ou computador",
    blurb:
      'Se as suas chaves ou a sua frase de recuperação chegarem a tocar um computador conectado à internet, um malware pode copiá-las. É para evitar isso que existem as carteiras de hardware.',
  },
  'physical-theft': {
    name: "Roubo de aparelhos ou backups",
    blurb:
      'Um celular ou notebook roubado, uma visita na sua casa, uma bolsa perdida com o seu backup dentro. O risco físico aumenta quando sabem que você tem cripto.',
  },
  coercion: {
    name: "Ser ameaçado ou roubado por causa das suas criptos",
    blurb:
      'Ser ameaçado ou atacado porque alguém sabe que você tem cripto. É real e está crescendo, mas se concentra entre detentores de alto valor e conhecidos publicamente.',
  },
  loss: {
    name: "Ficar trancado para fora de vez",
    blurb:
      'Incêndio, enchente, senhas esquecidas, notebooks jogados fora ou a morte sem um plano. Estatisticamente, uma das maiores causas de perda definitiva de cripto.',
  },
  'supply-chain': {
    name: "Uma carteira, um aplicativo ou uma atualização de confiança que falha",
    blurb:
      'Um bug ou uma porta dos fundos em uma carteira, aplicativo ou atualização em que você confiava. É raro, mas pode afetar muitos usuários de uma vez.',
  },
  targeting: {
    name: "Outras pessoas descobrirem o que você tem",
    blurb:
      'Posts públicos, bancos de dados vazados e a exposição dos seus dados ligam o seu nome ao que você tem, transformando todas as outras ameaças desta lista de aleatórias em direcionadas.',
  },
}
