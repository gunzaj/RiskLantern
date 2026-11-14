import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: 'Phishing e golpes de falsa identidade',
    blurb:
      'E-mails, mensagens, atendentes e sites falsos que enganam você para que entregue senhas ou a frase de recuperação. De longe, a forma mais comum de as pessoas perderem dinheiro e contas.',
  },
  'password-reuse': {
    name: 'Senhas repetidas e vazadas',
    blurb:
      'Um único site invadido entrega aos atacantes a senha que você usa em todos os outros. O “credential stuffing”, automatizado, testa senhas vazadas no seu e-mail, no seu banco e nas suas corretoras.',
  },
  'sim-swap': {
    name: 'Invasão por SIM swap',
    blurb:
      'Um atacante convence ou suborna a sua operadora a transferir o seu número para o chip dele, interceptando códigos por SMS e redefinições das suas contas mais importantes.',
  },
  'money-takeover': {
    name: 'Invasão de conta bancária ou de corretora',
    blurb:
      'Senhas roubadas, códigos por SMS interceptados ou uma redefinição pelo seu e-mail permitem que um atacante entre como se fosse você e tire o dinheiro. Funciona contra bancos, corretoras e contas de previdência.',
  },
  'investment-scams': {
    name: 'Golpes de investimento e falsos consultores',
    blurb:
      'Conversas do tipo “pig-butchering”, plataformas de trading falsas, “dicas de retorno garantido” e atendentes falsos. A forma que mais cresce de investidores comuns perderem dinheiro, sem precisar de nenhuma invasão.',
  },
  'identity-theft': {
    name: 'Roubo de identidade e fraude de crédito',
    blurb:
      'Dados pessoais vazados são reutilizados para abrir crédito, empréstimos ou planos de celular em seu nome. Em geral você recupera o dinheiro, mas limpar a bagunça leva semanas.',
  },
  'data-loss': {
    name: 'Perder fotos, arquivos e logins',
    blurb:
      'Um celular que morre, um ransomware ou uma senha esquecida sem caminho de recuperação. Não precisa de atacante, e para a maioria das pessoas isso é mais provável do que qualquer invasão direcionada.',
  },
  malware: {
    name: 'Malware e programas que trocam o que você copia',
    blurb:
      'Aplicativos infectados, programas piratas e extensões de navegador maliciosas podem roubar senhas, trocar endereços de carteira que você cola ou espionar tudo o que você faz.',
  },
  'remote-key-theft': {
    name: 'Chaves roubadas de um aparelho comprometido',
    blurb:
      'Se as suas chaves ou a sua frase de recuperação chegarem a tocar um computador conectado à internet, um malware pode copiá-las. É para evitar isso que existem as carteiras de hardware.',
  },
  'physical-theft': {
    name: 'Roubo físico de aparelhos ou backups',
    blurb:
      'Um celular ou notebook roubado, uma visita na sua casa, uma bolsa perdida com o seu backup dentro. O risco físico aumenta quando sabem que você tem cripto.',
  },
  coercion: {
    name: 'Coação física (“a chave inglesa de US$ 5”)',
    blurb:
      'Ser ameaçado ou atacado porque alguém sabe que você tem cripto. É real e está crescendo, mas se concentra entre detentores de alto valor e conhecidos publicamente.',
  },
  loss: {
    name: 'Perder o acesso (sem precisar de atacante)',
    blurb:
      'Incêndio, enchente, senhas esquecidas, notebooks jogados fora ou a morte sem um plano. Estatisticamente, uma das maiores causas de perda definitiva de cripto.',
  },
  'supply-chain': {
    name: 'Falha de fabricante, de firmware ou da cadeia de suprimentos',
    blurb:
      'Um bug ou uma porta dos fundos em uma carteira, aplicativo ou atualização em que você confiava. É raro, mas pode afetar muitos usuários de uma vez.',
  },
  targeting: {
    name: 'Ser identificado como alvo',
    blurb:
      'Posts públicos, bancos de dados vazados e a exposição dos seus dados ligam o seu nome ao que você tem, transformando todas as outras ameaças desta lista de aleatórias em direcionadas.',
  },
}
