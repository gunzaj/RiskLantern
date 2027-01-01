import type { RecText } from '../../content'

export const recs3: Record<string, RecText> = {
  'get-hww': {
    title: 'Passe suas economias em cripto para uma carteira de hardware',
    time: 'uma noite, mais a entrega',
    need: 'Uma noite livre, papel e caneta para as palavras de recuperação e um lugar seguro para guardar esse papel.',
    warning:
      'A regra de ouro desde o primeiro dia: nunca digite suas palavras de recuperação em um celular, computador ou site. Nem para o suporte, nem para uma atualização, nem para “verificar” a sua carteira. Quem pede essas palavras é ladrão.',
    learn: [
      {
        q: 'O que é uma carteira de hardware?',
        a: 'Um aparelhinho à parte, mais ou menos do tamanho de um pen drive, que guarda as chaves secretas da sua cripto. Como não é um celular nem um computador, um vírus não consegue chegar até elas. Também é chamada de carteira fria (cold wallet).',
      },
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
      {
        q: 'Por que comprar só do fabricante?',
        a: 'Não dá para confiar em um aparelho que alguém abriu ou alterou no caminho até você. Comprar direto da empresa que o fabrica evita isso.',
      },
    ],
    why: 'Em um celular, em um computador ou em uma corretora, a sua cripto só está tão segura quanto aquele aparelho ou aquela empresa. Uma carteira de hardware guarda as chaves secretas dentro de um aparelho à parte, onde um vírus não chega, mesmo que o seu computador esteja infectado. É a melhoria de segurança que mais faz diferença para a cripto que você mesmo guarda.',
    steps: [
      'Compre no site do próprio fabricante. Nunca em marketplace nem em revendedor.',
      'Configure você mesmo, como um aparelho novo, com palavras de recuperação totalmente novas. Nunca restaure nele as suas palavras antigas. Se ele chegar com palavras já preenchidas, outra pessoa conhece essas palavras: devolva.',
      'Envie primeiro um valor pequeno de teste e depois o resto.',
      'Deixe só o dinheiro do dia a dia em aplicativos no celular ou no computador.',
    ],
    subtasks: [
      'Escolha um aparelho da lista acima e compre no site do próprio fabricante. Nada de Amazon, eBay ou revendedor.',
      'Quando a caixa chegar: confira se a embalagem não foi aberta.',
      'Conecte o aparelho e siga os passos de configuração na tela. Escolha “criar nova carteira”, e não “restaurar”.',
      'Se dentro da caixa vier uma folha com palavras de recuperação já escritas: pare. Outra pessoa conhece essas palavras. Devolva o aparelho.',
      'Durante a configuração, o aparelho mostra as suas palavras de recuperação. Escreva à mão, no papel. Nunca fotografe nem digite essas palavras.',
      'Instale o aplicativo do fabricante no seu computador ou celular.',
      'Envie um valor pequeno de teste (digamos R$ 100) para a nova carteira e confira se chegou.',
      'Passe o resto das suas economias para lá. Guarde a carteira antiga e as palavras de recuperação dela até tudo ter chegado em segurança. Só então apague todas as cópias digitais das palavras antigas.',
    ],
    toolsTitle: "Escolha uma carteira de hardware",
    tools: [
      { tags: ["Código aberto", "Muitas moedas"], note: "De código aberto e feita para iniciantes, com passos claros na própria tela. Uma boa primeira escolha." },
      { tags: ["Código aberto", "Muitas moedas"], note: "De código aberto, fabricada na Suíça e muito simples de configurar. Também é vendida em versão só para Bitcoin." },
      { tags: ["Código aberto", "Só Bitcoin"], note: "De código aberto e uma das boas opções mais baratas. Só para Bitcoin." },
      { tags: ["Código aberto", "Só Bitcoin"], note: "De código aberto, só para Bitcoin. Funciona sem cabo: ela se comunica com o seu celular por códigos QR." },
    ],
  },
  'verify-device-screen': {
    title: 'Confira o endereço na tela da sua carteira de hardware',
    time: '~10 minutos',
    learn: [
      {
        q: 'O que é um endereço?',
        a: 'O código comprido de letras e números que diz para onde a cripto vai, como o número de uma conta. Se ele estiver errado, a cripto vai para outra pessoa e não tem como pedir de volta.',
      },
      {
        q: 'Por que conferir no aparelho e não no computador?',
        a: 'Um vírus pode mudar o que o seu computador ou celular mostra para você. Ele não consegue mudar a telinha da carteira de hardware, então é nessa tela que você deve confiar.',
      },
    ],
    why: 'Alguns vírus trocam, sem você perceber, o endereço que você copiou pelo endereço de um ladrão, e o seu computador mostra o endereço falso como se nada tivesse acontecido. A tela da própria carteira de hardware mostra para onde a cripto vai de verdade. Conferir ali impede esse tipo de roubo.',
    steps: [
      'Ao receber: peça para a carteira mostrar o endereço no aparelho e compare com o do aplicativo.',
      'Ao enviar: leia o endereço inteiro e o valor na tela do aparelho antes de aprovar.',
      'Ao enviar para alguém pela primeira vez, mande antes um valor pequeno de teste.',
    ],
    subtasks: [
      'Abra o seu aplicativo de carteira e escolha “receber”.',
      'Procure o botão com um nome parecido com “mostrar no aparelho” ou “verificar no aparelho”.',
      'Compare o endereço na tela da carteira de hardware com o do aplicativo, caractere por caractere (pelo menos os 6 primeiros e os 6 últimos).',
      'Faça isso uma vez agora, como treino, para saber onde fica o botão.',
      'A partir de agora, ao enviar: sempre leia o endereço INTEIRO e o valor na tela do aparelho antes de apertar aprovar.',
      'Para qualquer pessoa a quem você nunca enviou: mande antes um valor pequeno de teste e espere chegar antes de enviar mais.',
    ],
  },
  'backup-fix': {
    title: 'Faça uma cópia segura das suas palavras de recuperação',
    time: '~45 minutos',
    warning:
      'Quem vê essas palavras pode levar a sua cripto. Faça tudo em particular e guarde tudo logo em seguida. As palavras ficam só em papel ou metal. Nunca digite essas palavras em um aparelho ou site: nenhuma empresa de verdade vai pedir por elas.',
    learn: [
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
      {
        q: 'Por que não uma foto, uma anotação ou o meu gerenciador de senhas?',
        a: 'Tudo o que está em um celular, em um computador ou em uma conta na internet pode ser alcançado por um vírus ou por alguém que invada essa conta. Papel e metal não podem ser hackeados.',
      },
    ],
    why: 'Fogo, água e simples perda destroem mais cripto do que os hackers roubam, e nem precisa de ladrão. Já uma cópia no celular, em um armazenamento na internet ou em um gerenciador de senhas pode ser roubada sem você perceber. Uma cópia limpa em papel, guardada em um lugar seguro, resolve as duas coisas.',
    steps: [
      'Se existe uma cópia em foto, em anotação, em um armazenamento na internet ou em um gerenciador de senhas: primeiro faça uma cópia em papel, depois apague todas as digitais.',
      'Escreva as palavras à mão, com letra clara e na ordem certa. Confira com a tela da sua carteira.',
      'Guarde o papel em um lugar seguro e longe da própria carteira, por exemplo em um cofre ou na casa de uma pessoa de confiança.',
      'Nunca guarde as palavras em nada que se conecte à internet.',
    ],
    subtasks: [
      'Escolha um momento e um lugar em que você esteja sozinho. Sem câmeras e sem tela virada para uma janela.',
      'Pegue a sua carteira (o aplicativo ou a carteira de hardware) e uma folha de papel em branco.',
      'Nas configurações da carteira, procure “backup”, “frase de recuperação” ou “seed phrase” e abra.',
      'Escreva as palavras à mão, numeradas de 1 a 12 ou de 1 a 24, em ordem.',
      'Compare o seu papel com a tela, palavra por palavra. Depois confira mais uma vez.',
      'Guarde o papel em um lugar seguro e longe da carteira: outro cômodo, um cofre ou com alguém de confiança.',
      'Se você já teve uma cópia digital: apague as fotos, as anotações e os arquivos na internet, e esvazie também a lixeira.',
    ],
  },
  'wallet-migrate': {
    title: 'Passe sua cripto para uma carteira nova, com palavras de recuperação novas',
    time: 'cerca de uma hora',
    need: 'Papel e caneta, a sua carteira atual e um segundo aparelho para configurar como a carteira nova.',
    warning:
      'Gere palavras de recuperação totalmente novas. Nunca restaure as antigas na carteira nova. Guarde as palavras antigas até toda a cripto ter chegado em segurança.',
    learn: [
      {
        q: 'Por que não posso simplesmente trocar uma senha?',
        a: 'Uma carteira não tem uma senha que dê para trocar. As palavras de recuperação são a própria chave. Se outra pessoa pode ter visto essas palavras, a única saída segura é uma carteira nova, com palavras novas.',
      },
      {
        q: 'Por que não restaurar as minhas palavras antigas na carteira nova?',
        a: 'Restaurar recria a mesma carteira, com a mesma chave. Quem tiver as suas palavras antigas continuaria com acesso total.',
      },
    ],
    why: 'Palavras de recuperação que foram digitadas em um celular ou computador, ou que existem em foto ou em arquivo, podem já ter sido copiadas por um vírus ou por alguém que entrou naquela conta. Não há como conferir se isso aconteceu. Uma carteira nova, com palavras que nunca passaram por uma tela, resolve a questão.',
    steps: [
      'Configure uma carteira nova que gere palavras de recuperação totalmente novas. Nunca restaure as antigas.',
      'Escreva as palavras novas só no papel. Sem foto, sem arquivo.',
      'Envie um valor pequeno de teste da carteira antiga para a nova e depois o resto.',
      'Guarde as palavras de recuperação antigas até toda a cripto ter chegado em segurança. Depois apague todas as cópias digitais das palavras antigas.',
    ],
    subtasks: [
      'Arrume uma segunda carteira de hardware para ser a carteira nova. Se você só tem um aparelho: peça emprestado ou compre um segundo. Ou deixe a cripto por um tempo em uma conta de corretora que você já tem, zere o aparelho, configure-o como carteira nova e mande a cripto de volta.',
      'Escolha “criar nova carteira”. Nunca “restaurar”, e nunca digite as palavras antigas.',
      'Escreva as novas palavras de recuperação à mão, no papel. Não fotografe nem digite essas palavras.',
      'Peça para a carteira nova mostrar um endereço de recebimento na própria tela.',
      'Envie um valor pequeno de teste da carteira antiga e espere chegar.',
      'Passe o resto e confira se chegou tudo.',
      'Guarde as palavras de recuperação antigas até toda a cripto ter chegado em segurança.',
      'Depois apague todas as fotos, arquivos, anotações e registros no gerenciador de senhas que contenham as palavras antigas, e esvazie a lixeira.',
    ],
  },
  'seed-compromised': {
    title: 'Passe sua cripto para uma carteira nova agora',
    time: '~30 minutos',
    need: 'Seu celular ou computador, papel e caneta e a carteira em que está a sua cripto.',
    warning:
      'Não espere uma carteira de hardware chegar. Use um aplicativo de carteira novo hoje e mude de novo mais tarde. Nunca restaure as suas palavras antigas na carteira nova: isso copiaria o problema.',
    learn: [
      {
        q: 'Por que não posso simplesmente trocar uma senha?',
        a: 'Uma carteira não tem uma senha que dê para trocar. As palavras de recuperação são a própria chave. Se outra pessoa pode ter visto essas palavras, a única saída segura é uma carteira nova, com palavras novas.',
      },
      {
        q: 'Por que não restaurar as minhas palavras antigas na carteira nova?',
        a: 'Restaurar recria a mesma carteira, com a mesma chave. Quem tiver as suas palavras antigas continuaria com acesso total.',
      },
    ],
    why: 'Palavras de recuperação que foram digitadas em um site, em um formulário ou em um chat, ou entregues a outra pessoa, não são mais secretas. Quem estiver com elas pode levar tudo a qualquer momento, e não tem como pedir de volta. A única solução é uma carteira nova, com palavras novas.',
    steps: [
      'Crie uma carteira totalmente nova hoje. Por enquanto, um aplicativo de carteira novo serve.',
      'Deixe que ela gere palavras de recuperação totalmente novas. Nunca restaure as antigas.',
      'Escreva as palavras novas no papel. Sem foto, sem arquivo, sem mensagem.',
      'Envie tudo da carteira antiga para a nova: primeiro um valor pequeno de teste, depois o resto.',
      'Guarde as palavras de recuperação antigas até toda a cripto ter chegado em segurança. Depois disso, nunca mais use a carteira antiga.',
    ],
    subtasks: [
      'Instale um aplicativo de carteira conhecido pela loja oficial de aplicativos, ou use uma segunda carteira de hardware, se você já tiver uma.',
      'Escolha “criar nova carteira”. Nunca “restaurar” nem “importar”, e nunca digite as palavras antigas.',
      'Escreva as novas palavras de recuperação à mão, no papel, e confira uma vez.',
      'Na carteira nova, escolha “receber” e copie o endereço.',
      'Da carteira antiga, envie um valor pequeno de teste para esse endereço e espere chegar.',
      'Envie o resto, moeda por moeda, e confira se cada uma chegou.',
      'Guarde as palavras de recuperação antigas até tudo ter chegado em segurança. Depois, pare de usar a carteira antiga de vez.',
      'Apague todas as fotos, anotações e mensagens que contenham as palavras antigas.',
    ],
  },
  'test-recovery': {
    title: 'Teste se as suas palavras de recuperação funcionam mesmo',
    time: 'cerca de uma hora',
    warning:
      'Nunca digite suas palavras de recuperação em um aplicativo de celular, em um programa de computador ou em um site para “testar”. Só em uma carteira de hardware.',
    learn: [
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
      {
        q: 'O que quer dizer “restaurar”?',
        a: 'Colocar as suas palavras de recuperação em uma carteira vazia para que ela vire uma cópia da antiga. É o que você faria depois de perder o aparelho, então vale a pena treinar uma vez enquanto está tudo bem.',
      },
    ],
    why: 'Uma cópia que você nunca testou é uma esperança, não uma garantia. Uma palavra faltando, uma letra difícil de ler ou a ordem errada só aparecem na hora em que você tenta usar. Testar uma vez, enquanto está tudo bem, tira a dúvida de vez.',
    steps: [
      'Arrume uma segunda carteira de hardware ou zere uma que esteja sobrando.',
      'Restaure usando só as palavras de recuperação que você escreveu. Não copie nada do seu aparelho principal.',
      'Confira se ela mostra o mesmo endereço de recebimento da sua carteira principal e depois zere o segundo aparelho.',
    ],
    subtasks: [
      'Arrume uma segunda carteira de hardware: peça uma emprestada, compre um modelo barato ou planeje zerar a sua principal e restaurá-la depois.',
      'Comece a configuração e escolha “restaurar carteira” ou “recuperar carteira”.',
      'Coloque as palavras só a partir da cópia em PAPEL, usando os botões ou a tela do próprio aparelho.',
      'Quando terminar: peça para ele mostrar um endereço de recebimento.',
      'Compare esse endereço com um da sua carteira principal. Eles têm que ser exatamente iguais.',
      'Quando tudo bater, zere de novo o aparelho de teste.',
    ],
  },
  'metal-backup': {
    title: 'Grave suas palavras de recuperação em metal',
    time: '~30 minutos, mais a entrega',
    learn: [
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
    ],
    why: 'O papel não resiste a um incêndio em casa nem a uma enchente. Palavras marcadas ou gravadas em aço resistem. Para um valor que importa para você, isso elimina um dos jeitos mais prováveis de perder tudo.',
    steps: [
      'Compre uma placa de aço ou um kit de punções de letras de um vendedor em quem você confia.',
      'Copie as palavras para o metal e confira letra por letra.',
      'Guarde em um lugar onde ela resistiria a um incêndio que destruiria o papel.',
    ],
    subtasks: [
      'Encomende uma placa de aço para as palavras (veja a lista acima) ou um kit de punções de letras em uma loja de ferragens.',
      'Quando chegar: libere uma mesa, acenda uma boa luz e coloque na sua frente as palavras de recuperação escritas à mão.',
      'Marque ou grave as palavras uma por uma. Vá devagar: erro em metal é difícil de consertar.',
      'Confira letra por letra com a sua cópia escrita à mão.',
      'Guarde a placa onde um incêndio em casa não chegaria, e longe da própria carteira.',
    ],
    tools: [{}, {}],
  },
  'split-hot-cold': {
    title: 'Guarde o dinheiro do dia a dia e as economias em carteiras separadas',
    time: 'cerca de uma hora',
    learn: [
      {
        q: 'O que é uma carteira quente (hot wallet)?',
        a: 'Um aplicativo de carteira no seu celular ou computador, como MetaMask ou Trust Wallet. É prático para valores pequenos, mas fica em um aparelho conectado à internet o dia inteiro, então um vírus ou um aplicativo falso pode esvaziá-lo.',
      },
      {
        q: 'O que é uma carteira de hardware?',
        a: 'Um aparelhinho à parte, mais ou menos do tamanho de um pen drive, que guarda as chaves secretas da sua cripto. Como não é um celular nem um computador, um vírus não consegue chegar até elas. Também é chamada de carteira fria (cold wallet).',
      },
    ],
    why: 'Trate a cripto como dinheiro vivo: um pouco no aplicativo de carteira do celular para o dia a dia, o resto em uma carteira de hardware. Assim, um vírus, um celular roubado ou um erro só conseguem alcançar o valor pequeno.',
    steps: [
      'Deixe menos de uns R$ 5.000, ou o que você levaria em dinheiro vivo, no aplicativo de carteira do celular.',
      'Todo o resto vai para a carteira de hardware.',
      'Reponha o aplicativo quando o saldo ficar baixo, em vez de deixar mais dinheiro ali.',
    ],
    subtasks: [
      'Defina o seu valor de “dinheiro vivo”: uma quantia que você poderia perder sem que doesse (por exemplo, menos de R$ 5.000).',
      'Configure, ou mantenha, um aplicativo de carteira no celular só para os gastos do dia a dia.',
      'Peça para a sua carteira de hardware mostrar um endereço de recebimento.',
      'Envie para esse endereço tudo o que passar do seu valor de dinheiro vivo.',
      'Confira na carteira de hardware se o valor chegou antes de dar a tarefa por concluída.',
      'A partir de agora, reponha o aplicativo quando o saldo ficar baixo, em vez de guardar economias ali.',
    ],
  },
  passphrase: {
    title: 'Adicione uma passphrase à sua carteira de hardware',
    time: 'cerca de uma hora',
    warning:
      'Se você esquecer a passphrase, a cripto está perdida para sempre. Ninguém consegue redefini-la para você. Se existe a chance de você esquecer, não use isto.',
    learn: [
      {
        q: 'O que é uma passphrase?',
        a: 'Um segredo a mais, que você mesmo escolhe e que se soma às suas palavras de recuperação. Às vezes é chamada de “25ª palavra”. Não é o seu PIN nem a senha de um aplicativo. Quem encontrar suas palavras de recuperação continua sem nada se não tiver a passphrase.',
      },
      {
        q: 'O que é uma carteira oculta?',
        a: 'Cada passphrase abre uma carteira própria, separada. Sem a passphrase, ninguém consegue ver que essa carteira existe.',
      },
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
    ],
    why: 'Com uma passphrase, as palavras de recuperação sozinhas não bastam mais: um ladrão que encontre a sua cópia em papel continua sem conseguir chegar à cripto. Ela também protege você caso o fabricante do aparelho tenha cometido algum erro ao criar as suas palavras de recuperação.',
    steps: [
      'Ative a função de passphrase na carteira de hardware. Digite a passphrase no próprio aparelho, nunca no computador.',
      'Escolha algo comprido que você nunca vai esquecer.',
      'Antes de mover qualquer cripto, teste se as palavras de recuperação mais a passphrase trazem de volta a mesma carteira.',
      'Guarde uma dica para você mesmo em um lugar diferente do das palavras de recuperação. Nunca juntas.',
    ],
    subtasks: [
      'Nas configurações da sua carteira de hardware, procure “passphrase” (às vezes chamada de “25ª palavra”) e ative.',
      'Pense em uma frase comprida: quatro ou mais palavras sem relação entre si funcionam bem. Tem que ser algo que você nunca vai esquecer.',
      'Treine digitá-la NO PRÓPRIO APARELHO, nunca no teclado de um computador.',
      'Aprenda como o seu aplicativo de carteira abre a carteira oculta (em geral, ele pede a passphrase depois que você conecta o aparelho).',
      'Escreva uma DICA que só faça sentido para você. Guarde em um lugar diferente do das palavras de recuperação.',
      'Antes de mover dinheiro de verdade, faça um teste: zere um aparelho, coloque as palavras de recuperação mais a passphrase e confira se os endereços são os mesmos.',
    ],
  },
  slip39: {
    title: 'Divida a sua cópia de segurança em várias partes',
    time: 'uma tarde',
    learn: [
      {
        q: 'O que quer dizer dividir a cópia de segurança?',
        a: 'Em vez de uma única lista de palavras de recuperação, a sua carteira cria várias listas, chamadas de partes (shares). Você decide quantas são necessárias para recuperar a sua cripto, por exemplo 2 quaisquer de 3. Uma parte sozinha não serve de nada para um ladrão, e perder uma não é um desastre.',
      },
      {
        q: 'O que são SLIP-39 e backup Shamir?',
        a: 'Dois nomes para essa mesma função. Procure qualquer um deles nas configurações ou no manual da sua carteira de hardware.',
      },
      {
        q: 'O que são as palavras de recuperação?',
        a: 'As 12 a 24 palavras que a sua carteira mostrou quando você a configurou, também chamadas de frase de recuperação ou seed phrase. Elas são a chave mestra: com elas, qualquer pessoa consegue recriar a sua carteira em outro aparelho e levar tudo. Sem elas, se o aparelho for perdido ou quebrar, a cripto está perdida.',
      },
    ],
    why: 'Uma cópia única precisa resistir a tudo, e quem a encontra fica com tudo. Divida em três partes, das quais duas quaisquer bastam, e um incêndio ou um papel perdido deixam de ser o fim. Nenhum lugar sozinho guarda o segredo inteiro.',
    steps: [
      'Confira se a sua carteira de hardware faz isso. Procure “SLIP-39” ou “backup Shamir” (muitos modelos da Trezor têm).',
      'Crie 3 partes das quais 2 quaisquer bastam e guarde cada uma em um lugar seguro diferente.',
      'Escreva em palavras simples como funciona, para quem um dia precisar fazer a recuperação.',
      'Não complique. Não invente algo como 7 de 12: é com esquemas complicados que as pessoas acabam trancadas do lado de fora.',
    ],
    subtasks: [
      'Abra o link do SLIP-39 acima ou o manual do seu aparelho e confirme que o seu modelo aceita backup Shamir.',
      'Nas configurações do aparelho, escolha “backup Shamir” ou “SLIP-39” e defina 3 partes, com 2 necessárias.',
      'Escreva as três partes à mão, cada uma em um papel ou em uma placa de metal própria.',
      'Identifique cada parte só com um número (1, 2, 3). Nunca com o lugar onde ela fica.',
      'Guarde as três partes em três lugares seguros diferentes, em que você confia.',
      'Atualize as suas instruções por escrito, para que quem herdar saiba que precisa de 2 QUAISQUER das 3 partes.',
    ],
    tools: [{}],
  },
  multisig: {
    title: 'Proteja valores grandes com várias chaves (multisig)',
    time: 'meio dia',
    learn: [
      {
        q: 'O que é multisig?',
        a: 'É a forma curta de “multiassinatura”. Em vez de uma única carteira de hardware capaz de mover a sua cripto, você configura várias, e cada pagamento precisa da aprovação de mais de uma delas, por exemplo 2 quaisquer de 3.',
      },
      {
        q: 'Para quem é isto?',
        a: 'Para quem guarda um valor que mudaria a sua vida se fosse perdido. Dá mais trabalho para configurar e para manter, então só compensa para quantias grandes.',
      },
      {
        q: 'O que é uma carteira de hardware?',
        a: 'Um aparelhinho à parte, mais ou menos do tamanho de um pen drive, que guarda as chaves secretas da sua cripto. Como não é um celular nem um computador, um vírus não consegue chegar até elas. Também é chamada de carteira fria (cold wallet).',
      },
    ],
    why: 'Com uma carteira só, basta um aparelho com defeito, uma chave roubada ou uma ameaça na sua porta para você perder tudo. Com várias chaves de fabricantes diferentes, guardadas em lugares diferentes, nenhuma falha sozinha é suficiente.',
    steps: [
      'Configure 3 carteiras de hardware das quais 2 quaisquer precisam aprovar cada pagamento. Use aparelhos de pelo menos dois fabricantes diferentes.',
      'Guarde cada uma em um lugar realmente separado. Nunca deixe um aparelho junto com as palavras de recuperação dele.',
      'Escreva como recuperar tudo, treine e deixe as instruções para os seus herdeiros.',
      'Só faça isso se você for manter em dia. Um multisig abandonado é pior do que uma boa carteira de hardware.',
    ],
    subtasks: [
      'Instale um aplicativo que gerencia multisig (Sparrow ou Nunchuk, veja a lista abaixo).',
      'Arrume três carteiras de hardware no total, de pelo menos dois fabricantes diferentes.',
      'No aplicativo, crie uma carteira “2 de 3” e adicione os aparelhos um de cada vez.',
      'Decida onde cada aparelho vai ficar e anote. Nunca dois aparelhos no mesmo lugar.',
      'Envie um valor pequeno de teste para a nova carteira.',
      'Treine gastar esse valor: aprove com dois dos três aparelhos até o pagamento ser concluído.',
      'Escreva no papel todos os passos da recuperação: qual aplicativo, quais aparelhos, em que ordem.',
      'Só mova valores grandes depois de um treino completo, sem nenhum erro.',
    ],
    tools: [{}, {}],
  },
  'inheritance-letter': {
    title: "Deixe por escrito como recuperar as suas criptos",
    time: 'cerca de uma hora',
    why: 'Sem instruções, o seu herdeiro recebe confusão, não moedas. A carta explica o que existe e por onde começar. Ela nunca deve conter os segredos em si.',
    steps: [
      'Liste quais carteiras existem, mais ou menos onde ficam os backups e os primeiros passos a seguir.',
      'Indique uma pessoa e um processo (advogado, carta com data para abrir, inventariante de confiança).',
      'Nunca ponha palavras da frase de recuperação ou passphrases na carta, nem em um testamento. Testamentos se tornam registro público.',
    ],
    subtasks: [
      'Abra um documento em branco. Liste cada carteira que você tem pelo nome.',
      'Ao lado de cada uma, anote mais ou menos onde o backup fica (por exemplo, “cofre em casa”), sem escrever o segredo em si.',
      'Escreva os três primeiros passos que alguém deveria dar se herdasse amanhã.',
      'Decida quem será a sua pessoa de confiança: cônjuge, parente, amigo ou advogado.',
      'Decida o mecanismo: contar pessoalmente, uma carta lacrada com um tabelião/advogado ou um serviço de e-mail programado para o caso de você não dar sinal de vida.',
      'Guarde a carta onde ela será encontrada quando for preciso e avise essa pessoa de que ela existe.',
      'Coloque um lembrete recorrente na sua agenda para atualizar a carta uma vez por ano.',
      'Acrescente uma nota curta explicando à sua pessoa como usar o acesso de emergência do gerenciador de senhas e onde está configurado o contato de legado do celular.',
      'Confira uma vez por ano, junto com esta carta, tanto o contato de emergência quanto as configurações de legado digital.',
    ],
  },
  'travel-protocol': {
    title: "Viaje com segurança com a sua carteira de hardware",
    time: '~30 minutos',
    why: 'Fronteiras e deslocamentos aumentam o risco de apreensão e de roubo. A regra central: nunca leve a carteira de hardware e o backup dela na mesma bolsa. O ideal é nem na mesma viagem.',
    steps: [
      'Viaje com o aparelho vazio ou deixe-o em casa; atravesse fronteiras sem chaves sempre que possível.',
      'Nunca leve aparelho + backup juntos.',
      'Parta do princípio de que qualquer aparelho que saiu da sua vista pode ter sido adulterado; confira na volta.',
    ],
    subtasks: [
      'Antes de uma viagem, decida com honestidade se a carteira de hardware precisa mesmo ir junto. Em geral, não precisa.',
      'Se ela ficar em casa: confira de novo se o backup está em um lugar seguro e se você não leva nenhuma chave consigo.',
      'Se ela precisar viajar: tire os fundos do aparelho para atravessar a fronteira com uma carteira vazia.',
      'Guarde o aparelho e o backup em bolsas diferentes. Nunca na mesma bolsa.',
      'Leve o aparelho na bagagem de mão, nunca na bagagem despachada.',
      'Depois de voltar: envie uma pequena transação de teste antes de voltar a confiar no aparelho.',
    ],
  },
  'low-profile': {
    title: 'Seja discreto sobre o que você tem',
    time: '~30 minutos',
    why: 'A melhor defesa contra assaltos e golpes direcionados não custa nada: não seja fácil de encontrar. Os atacantes escolhem alvos que conseguem identificar. Todo post, ostentação ou vazamento que liga o seu nome ao que você tem aumenta todos os riscos físicos de uma vez.',
    steps: [
      'Apague posts antigos que mostrem patrimônio, ganhos ou fotos das suas moedas.',
      'Não fale de quanto você tem em chats públicos, transmissões ao vivo ou com conhecidos.',
      'Veja o que uma busca pelo seu nome em corretores de dados (data brokers) revela; peça a remoção onde for viável.',
    ],
    subtasks: [
      'Percorra o seu próprio histórico de publicações em cada plataforma que usa e apague tudo o que mostre patrimônio, ganhos ou fotos das suas moedas.',
      'Confira as biografias dos seus perfis em busca de pistas (palavras como “investidor” ou “bitcoin”, emojis de dinheiro ou de carteira) e limpe.',
      'Pesquise o seu nome junto com palavras como “investidor”, “cripto” ou a sua empresa em uma janela privada do navegador. Anote o que estranhos conseguem ver.',
      'Deixe de seguir ou silencie as comunidades em que você já postou valores.',
      'Procure o seu nome nos grandes sites de corretores de dados e envie os formulários de exclusão/remoção onde forem oferecidos.',
      'Daqui para frente: fale de preços e de tecnologia em público, nunca sobre o que você mesmo tem.',
    ],
  },
  'exchange-security': {
    title: "Proteja sua conta na corretora de cripto",
    time: "~20 minutos",
    need: "Seu login da corretora e seu celular.",
    warning: "A corretora nunca vai ligar nem mandar mensagem primeiro para pedir um código, uma senha ou para você “mover sua cripto para uma carteira segura”. Quem faz isso é um ladrão.",
    why: "Em uma corretora, uma empresa guarda sua cripto, e o seu login é a única coisa entre um ladrão e as suas moedas. Depois de enviada, a cripto não volta, e nenhum banco devolve o valor. Alguns ajustes deixam a conta muito mais difícil de esvaziar.",
    steps: [
      "Proteja o login com uma passkey ou com um código de um aplicativo, não com mensagens de texto.",
      "Ative o ajuste que só permite enviar cripto para endereços que você mesmo aprovou.",
      "Deixe na corretora só o que você pretende negociar ou vender em breve.",
    ],
    subtasks: [
      "Abra o aplicativo ou o site da sua corretora e vá em “Segurança”, nas configurações.",
      "Adicione uma passkey ou um aplicativo autenticador para entrar. Se os códigos por mensagem de texto (SMS) estiverem ativados, desative-os em seguida.",
      "Procure por “lista de endereços permitidos”, “agenda de endereços” ou “endereços confiáveis” e ative.",
      "Se a corretora oferecer um “código antiphishing”, crie um. Os e-mails verdadeiros da corretora passam a mostrar o seu código.",
      "Ative os alertas para cada login e cada saque.",
      "Decida quanto realmente precisa ficar na corretora. Suas economias ficam mais seguras em uma carteira que você mesmo guarda.",
    ],
    learn: [
      { q: "O que é uma corretora de cripto?", a: "Uma empresa onde você compra, vende e guarda cripto, como Coinbase, Binance ou Kraken. Você entra com e-mail e senha, e a empresa guarda a cripto para você. Se alguém tomar a sua conta, ou se a empresa quebrar, sua cripto pode sumir." },
      { q: "O que é uma lista de endereços permitidos?", a: "Uma lista de endereços que você aprovou antes. Com ela ativada, a cripto só pode ser enviada para esses endereços, e incluir um novo costuma levar um dia ou mais. Um ladrão que entrar na sua conta não consegue simplesmente mandar tudo para si mesmo." },
      { q: "O que é um código antiphishing?", a: "Uma palavra curta que você escolhe. A corretora passa a colocá-la em todo e-mail verdadeiro que envia. Um e-mail sem a sua palavra é falso." },
    ],
  },
}
