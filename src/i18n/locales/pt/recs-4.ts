import type { RecText } from '../../content'

// Everyday tasks added for a general audience.
export const recs4: Record<string, RecText> = {
  'spot-scams': {
    title: "Aprenda os três sinais de uma mensagem de golpe",
    time: "~10 minutos",
    need: "Dez minutos de calma e o seu celular.",
    why: "A maioria das pessoas perde dinheiro por causa de uma mensagem que parecia verdadeira, não por causa de um hacker. Quase todo golpe mostra os mesmos três sinais: ele apressa você, pede um código, uma senha ou um pagamento, e é ele que entra em contato primeiro. Quando você conhece os sinais, percebe a maioria dos golpes em segundos.",
    steps: [
      "Aprenda os três sinais: pressa, um pedido de segredo ou de dinheiro, e o contato partiu deles.",
      "Quando uma mensagem mostrar um deles, pare e fale você mesmo com a empresa pelo aplicativo ou pelo número que está no seu cartão.",
      "Nunca dite nem digite um código porque alguém pediu por telefone ou por chat.",
    ],
    subtasks: [
      "Releia os três sinais: pressa, um pedido de código ou de dinheiro, e o contato partiu deles.",
      "Abra o seu e-mail ou as suas mensagens e ache uma que mostre pelo menos um sinal. Apague ou denuncie.",
      "Salve o telefone verdadeiro do seu banco nos contatos, para nunca precisar confiar em um número que veio em uma mensagem.",
      "Crie uma regra: você nunca clica em um link para fazer login. Você abre o aplicativo ou digita o endereço.",
      "Explique os três sinais para alguém da família. É o melhor jeito de não esquecer.",
    ],
    learn: [
      { q: "E se a mensagem for mesmo do meu banco?", a: "Então você não perde nada conferindo. Feche a mensagem e fale com o banco pelo aplicativo ou pelo número do cartão. Um banco de verdade nunca se incomoda." },
      { q: "Eles já sabem o meu nome e o meu endereço. Isso prova que é verdade?", a: "Não. Esses dados vazam de sites o tempo todo e são baratos de comprar. Saber disso não prova nada." },
    ],
  },
  'messenger-lock': {
    title: "Coloque um PIN no WhatsApp, no Signal ou no Telegram",
    time: "~5 minutos",
    need: "O seu celular com o aplicativo de mensagens aberto.",
    why: "Criminosos tomam contas de mensagens enganando você para repassar um código de 6 dígitos e depois pedem dinheiro à sua família e aos seus amigos em seu nome. Um PIN dentro do aplicativo, chamado confirmação em duas etapas, barra o golpe mesmo que eles consigam o código.",
    steps: [
      "Abra as configurações do aplicativo de mensagens e procure “Confirmação em duas etapas” ou “Bloqueio de registro”.",
      "Defina um PIN de que você vai se lembrar e cadastre um e-mail de recuperação, se houver a opção.",
      "Nunca repasse um código que chegou por SMS, não importa quem peça.",
    ],
    subtasks: [
      "WhatsApp: Configurações → Conta → Confirmação em duas etapas → ative e escolha um PIN.",
      "Signal: Configurações → Conta → ative o Bloqueio de registro. Telegram: Configurações → Privacidade e segurança → Verificação em duas etapas.",
      "Cadastre um e-mail de recuperação, se o aplicativo oferecer, para que um PIN esquecido não deixe você de fora.",
      "Salve o PIN no seu gerenciador de senhas ou anote em papel.",
      "Avise a família: se “você” pedir dinheiro por mensagem algum dia, é para ligarem antes.",
    ],
    learn: [
      { q: "Por que alguém ia querer a minha conta de mensagens?", a: "Para escrever para os seus contatos como se fosse você. “Oi, mãe, perdi o celular, pode me mandar um dinheiro?” funciona muito melhor quando vem da sua conta de verdade." },
    ],
  },
  'recovery-options': {
    title: "Confira como você voltaria a entrar no seu e-mail",
    time: "~15 minutos",
    need: "O login do seu e-mail, o seu celular, papel e caneta.",
    why: "Perder o celular ou esquecer a senha não deveria custar o seu e-mail, porque é pelo e-mail que todo o resto é redefinido. Telefones e e-mails de recuperação antigos também são uma porta dos fundos: quem estiver com eles consegue entrar.",
    steps: [
      "Abra as configurações de segurança do seu e-mail e veja o telefone e o e-mail de recuperação.",
      "Remova o que você não usa mais e cadastre algo que você usa.",
      "Imprima ou anote os códigos de backup e guarde em casa.",
    ],
    subtasks: [
      "Abra as configurações de segurança do seu provedor de e-mail e procure “Recuperação” ou “Formas de confirmar que é você”.",
      "Confira o telefone de recuperação. Remova se for antigo e corrija se estiver errado.",
      "Confira o e-mail de recuperação. Tem que ser uma conta que você ainda usa e em que consegue entrar.",
      "Gere códigos de backup, se o provedor oferecer, e anote em papel.",
      "Veja a lista de aparelhos conectados e desconecte os que você não reconhece.",
    ],
    learn: [
      { q: "O que são códigos de backup?", a: "Códigos de uso único que permitem entrar quando o celular foi perdido ou quebrou. Cada um funciona uma vez, então guarde a folha em um lugar seguro em casa." },
    ],
  },
}
