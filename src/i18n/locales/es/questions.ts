import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: '¿Dónde guardas tus contraseñas?',
    help: 'Un gestor de contraseñas es una aplicación que recuerda todas tus contraseñas por ti, para que cada cuenta pueda tener una distinta.',
    options: {
      all: { label: 'En un gestor de contraseñas, para todas mis cuentas', hint: 'Bitwarden, 1Password, Llavero de iCloud…' },
      some: { label: 'En un gestor de contraseñas, pero solo para algunas cuentas' },
      browser: { label: 'Mi navegador las guarda por mí', hint: 'Chrome, Safari, Edge…' },
      none: { label: 'Las recuerdo o las apunto', hint: 'En mi cabeza, en papel, en una aplicación de notas' },
    },
  },
  email_mfa: {
    title: '¿Qué necesitas para entrar en tu correo principal, además de la contraseña?',
    help: 'Tu correo es la llave de todo lo demás: quien entre en él puede cambiar tus otras contraseñas. Muchas cuentas tienen más de una de estas opciones activada. Marca todas las que uses.',
    options: {
      none: { label: 'Nada más, solo la contraseña' },
      sms: { label: 'Un código que me llega por mensaje de texto (SMS)' },
      app: { label: 'Un código de una aplicación en mi teléfono', hint: 'Se llama aplicación de autenticación: Google Authenticator, Authy…' },
      push: { label: 'Toco «Sí, soy yo» en mi teléfono', hint: 'Un aviso de Google, Microsoft o Apple' },
      key: { label: 'Mi huella, mi cara o una llave de seguridad', hint: 'Se llama llave de acceso (passkey): Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'No lo sé' },
    },
  },
  sms_money: {
    title: '¿Tu banco, o alguna otra cuenta de dinero, te envía códigos por mensaje de texto para entrar?',
    help: 'Banco, aplicación de inversión, exchange de criptomonedas. Los códigos que llegan por mensaje de texto son los que más fácil lo tienen los delincuentes para robar.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No' },
      unsure: { label: 'No lo sé' },
    },
  },
  updates: {
    title: '¿Tu teléfono y tu computadora instalan las actualizaciones solos?',
    help: 'Las actualizaciones cierran fallos de seguridad que los delincuentes ya conocen. Los teléfonos suelen actualizarse solos; las computadoras a menudo esperan a que hagas clic.',
    options: {
      yes: { label: 'Sí, todos mis dispositivos', hint: 'Elige esto también si solo tienes un teléfono' },
      phone: { label: 'Mi teléfono sí, mi computadora no' },
      computer: { label: 'Mi computadora sí, mi teléfono no' },
      no: { label: 'Ninguno. Lo dejo para más tarde o no lo hago' },
      unsure: { label: 'No lo sé' },
    },
  },
  device_backup: {
    title: 'Si mañana se te rompiera o perdieras el teléfono, ¿seguirías teniendo tus fotos y archivos?',
    help: 'Una copia de seguridad es una segunda copia que se guarda sola, por ejemplo en internet o en una computadora.',
    options: {
      yes: { label: 'Sí, todo se copia solo' },
      partial: { label: 'Algunas cosas, pero no todo' },
      no: { label: 'No, solo están en mi teléfono' },
      unsure: { label: 'No lo sé' },
    },
  },
  past_incidents: {
    title: '¿Te ha pasado alguna vez algo de esto?',
    help: 'A quien ya le pasó una vez es más probable que lo intenten atacar de nuevo.',
    options: {
      phished: { label: 'Me engañaron con una estafa o un mensaje falso' },
      simswap: { label: 'Alguien se quedó con mi número de teléfono', hint: 'Se llama SIM swap' },
      hacked: { label: 'Alguien entró en una de mis cuentas' },
      breach: { label: 'A una empresa que uso le robaron o se le filtraron mis datos', hint: 'Se llama filtración de datos' },
      stolen: { label: 'Me robaron el teléfono, la computadora o la cartera' },
      nothing: { label: 'No, nada de esto' },
    },
  },
  incident_recent: {
    title: '¿Cuáles de estas cosas pasaron en los últimos 30 días?',
    help: 'Lo reciente pone pasos urgentes al principio de tu plan. Los incidentes más antiguos siguen contando para tus riesgos.',
    options: {
      phished: { label: 'Me engañaron con una estafa o un mensaje falso' },
      hacked: { label: 'Alguien entró en una de mis cuentas' },
      stolen: { label: 'Me robaron el teléfono, la computadora o la cartera' },
      none: { label: 'Ninguna, fue hace más tiempo' },
    },
  },
  family: {
    title: 'Si te pasara algo, ¿otra persona tendría que poder acceder a tu dinero o a tus cuentas?',
    help: 'Por ejemplo tu pareja, tus hijos u otros familiares.',
    options: {
      no: { label: 'No, solo yo' },
      yes: { label: 'Sí, alguien tendría que poder' },
    },
  },
  travel: {
    title: '¿Con qué frecuencia viajas a otro país?',
    help: 'Cuenta cada viaje al extranjero, por trabajo o por vacaciones. Los controles en las fronteras y las redes wifi desconocidas ponen tus dispositivos en más riesgo.',
    options: {
      no: { label: 'Nunca, o una o dos veces al año' },
      often: { label: 'Tres veces al año o más' },
    },
  },
  public_profile: {
    title: '¿Otras personas saben que tienes criptomonedas o mucho dinero?',
    help: 'Por ejemplo por publicaciones en internet, por un nombre de usuario que la gente conoce, por charlas en eventos o porque tienes una empresa.',
    options: {
      no: { label: 'No, no se lo cuento a nadie' },
      somewhat: { label: 'Lo saben unas pocas personas', hint: 'Amigos, familia, alguna publicación suelta en internet' },
      yes: { label: 'Sí, es público', hint: 'Publico sobre ello o se me conoce por eso' },
    },
  },
  at_risk: {
    title: '¿Tu trabajo o tu activismo podrían ponerte en el punto de mira?',
    help: 'Por ejemplo periodistas, activistas, defensores de derechos humanos y directivos conocidos.',
    options: {
      no: { label: 'No' },
      yes: { label: 'Sí' },
    },
  },
  money_accounts: {
    title: '¿Cuáles de estas cosas tienes?',
    help: 'Marca todo lo que tengas. Las siguientes preguntas dependen de tu respuesta.',
    options: {
      bank: { label: 'Una cuenta bancaria o de ahorros' },
      broker: { label: 'Inversiones: acciones, fondos, ETF', hint: 'En una aplicación de inversión o con un broker' },
      retirement: { label: 'Una cuenta de jubilación o un plan de pensiones', hint: '401(k), IRA, plan de pensiones de la empresa' },
      crypto: { label: 'Criptomonedas: Bitcoin, Ethereum u otras', hint: 'En un exchange, en una aplicación o en un dispositivo' },
      none: { label: 'Ninguna de estas' },
    },
  },
  invest_size: {
    title: 'Más o menos, ¿cuánto tienes entre tus cuentas bancarias y de inversión?',
    help: 'No cuentes las criptomonedas: eso lo preguntamos después. Basta con un cálculo aproximado. Esto solo lo ves tú.',
    options: {
      small: { label: 'Menos de 10.000 USD' },
      medium: { label: 'De 10.000 a 100.000 USD' },
      large: { label: 'Más de 100.000 USD' },
    },
  },
  money_mfa: {
    title: '¿Qué necesitas para entrar en tu cuenta de dinero más importante, además de la contraseña?',
    help: 'Piensa en la cuenta bancaria o de inversión que menos querrías perder. Marca todo lo que uses.',
    options: {
      none: { label: 'Nada más, solo la contraseña' },
      sms: { label: 'Un código que me llega por mensaje de texto (SMS)' },
      app: { label: 'Un código de una aplicación en mi teléfono', hint: 'Se llama aplicación de autenticación, o un código de la propia aplicación de mi banco' },
      push: { label: 'Confirmo el acceso en la aplicación de mi banco', hint: 'Un aviso me pregunta «¿Eres tú?»' },
      key: { label: 'Mi huella, mi cara o una llave de seguridad', hint: 'Se llama llave de acceso (passkey): Face ID, Windows Hello, YubiKey…' },
      unsure: { label: 'No lo sé' },
    },
  },
  money_alerts: {
    title: '¿Te llega un mensaje al momento cuando sale dinero de tu cuenta?',
    help: 'Una notificación, un mensaje de texto o un correo por cada pago, transferencia o nuevo inicio de sesión.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No' },
      unsure: { label: 'No lo sé' },
    },
  },
  worries: {
    title: '¿Qué es lo que más te preocupa?',
    help: 'Marca todo lo que te preocupe, o «No lo sé». Comparamos tus preocupaciones con lo que de verdad le pasa a la gente.',
    options: {
      scams: { label: 'Estafas y llamadas de falso soporte técnico' },
      hackers: { label: 'Que alguien entre en mis cuentas' },
      banktakeover: { label: 'Que alguien vacíe mi cuenta bancaria o de inversión' },
      investscam: { label: 'Inversiones falsas y falsos asesores' },
      identity: { label: 'Que alguien se haga pasar por mí', hint: 'Robo de identidad' },
      simswap: { label: 'Que alguien se quede con mi número de teléfono', hint: 'SIM swap' },
      malware: { label: 'Un virus en mi teléfono o computadora' },
      theft: { label: 'Que me roben los dispositivos o las copias de seguridad' },
      violence: { label: 'Que me amenacen o me roben en persona' },
      losing: { label: 'Quedarme yo sin poder entrar en mis cuentas o mis criptomonedas' },
      dataloss: { label: 'Perder mis fotos y archivos' },
      vendor: { label: 'Que quiebre la empresa de mi cartera de criptomonedas' },
      privacy: { label: 'Que la gente se entere de lo que tengo' },
      unsure: { label: 'No lo sé, muéstrame lo que importa' },
    },
  },
  crypto_holdings: {
    title: 'Más o menos, ¿cuántas criptomonedas tienes?',
    help: 'Basta con un cálculo aproximado. Esto solo lo ves tú.',
    options: {
      none: { label: 'Ninguna' },
      small: { label: 'Menos de 1.000 USD', hint: 'Dinero de bolsillo' },
      medium: { label: 'De 1.000 a 50.000 USD', hint: 'Ahorros importantes' },
      large: { label: 'Más de 50.000 USD', hint: 'Dinero que cambia la vida' },
    },
  },
  crypto_where: {
    title: '¿Dónde están tus criptomonedas?',
    help: 'Marca todos los sitios que uses. En un exchange, una empresa guarda tus criptomonedas por ti. En una aplicación de cartera o en una cartera de hardware, las guardas tú.',
    options: {
      exchange: { label: 'En una empresa, en un exchange o una aplicación de inversión', hint: 'Entro con correo y contraseña: Coinbase, Binance, Kraken…' },
      hot: { label: 'En una aplicación de cartera en mi teléfono o computadora', hint: 'Se llama cartera caliente (hot wallet): MetaMask, Trust Wallet, Phantom…' },
      cold: { label: 'En una cartera de hardware', hint: 'Un pequeño dispositivo aparte, también llamado cartera fría (cold wallet): Trezor, Ledger…' },
      unsure: { label: 'No lo sé' },
    },
  },
  backup: {
    title: '¿Dónde guardas tus palabras de recuperación?',
    help: 'Las palabras de recuperación son las 12 a 24 palabras que tu cartera te mostró cuando la configuraste (también se llaman frase semilla). Con ellas recuperas tus criptomonedas si pierdes el teléfono o el dispositivo. Marca todos los sitios donde haya una copia.',
    options: {
      'paper-one': { label: 'En una sola hoja de papel' },
      multi: { label: 'Más de una copia, en sitios distintos' },
      metal: { label: 'Grabadas en metal', hint: 'Una placa o cápsula de acero' },
      digital: { label: 'En una foto o captura de pantalla', hint: 'En mi teléfono o computadora' },
      cloud: { label: 'En la nube, en una aplicación de notas o en un correo', hint: 'iCloud, Google Drive, Dropbox, Notas…' },
      pm: { label: 'En mi gestor de contraseñas', hint: 'Bitwarden, 1Password…' },
      none: { label: 'En ningún sitio, no tengo copia' },
      unsure: { label: 'No lo sé' },
    },
  },
  seed_handling: {
    title: '¿Has escrito alguna vez tus palabras de recuperación en un teléfono, una computadora o una página web?',
    help: 'Las palabras de recuperación son las 12 a 24 palabras de cuando configuraste tu cartera. Cualquiera que las vea puede llevarse tus criptomonedas, así que nunca hay que teclearlas, fotografiarlas ni enviarlas a ningún sitio.',
    options: {
      never: { label: 'No, nunca' },
      typed: { label: 'Sí, al menos una vez' },
      unsure: { label: 'No lo sé' },
    },
  },
  seed_where: {
    title: '¿Dónde las tecleaste?',
    help: 'Marca todos los sitios que correspondan. Si no sabes con seguridad si alguna vez las tecleaste, marca dónde pudo haber pasado. Configurar una aplicación de cartera con sus propias palabras es normal. En cualquier otro sitio, no lo es.',
    options: {
      'hot-app': { label: 'En la aplicación de cartera a la que pertenecen esas palabras', hint: 'Para configurar o restaurar una cartera en una aplicación: MetaMask, Trust Wallet, Phantom…' },
      'hw-device': { label: 'Las palabras de mi cartera de hardware, en un teléfono o una computadora', hint: 'Por ejemplo, para «importarla» o «sincronizarla» en una aplicación' },
      site: { label: 'En un sitio web, un formulario o un chat', hint: 'También un chat de «soporte», un correo o una ventana emergente' },
      shared: { label: 'Se las di o se las envié a alguien', hint: 'También al «personal de soporte» o a alguien que se ofreció a ayudar' },
      unsure: { label: 'No lo sé' },
    },
  },
  verify: {
    title: 'Antes de enviar criptomonedas, ¿dónde compruebas la dirección?',
    help: 'La dirección es el código largo que indica adónde van tus criptomonedas. Un virus puede cambiarla en tu pantalla sin que te des cuenta.',
    options: {
      device: { label: 'En la pantalla de mi cartera de hardware' },
      computer: { label: 'En la pantalla de mi teléfono o computadora' },
      skip: { label: 'La verdad es que no la compruebo' },
      na: { label: 'Nunca envío criptomonedas' },
    },
  },
  passphrase: {
    title: '¿Le añadiste una frase de contraseña a tu cartera de hardware?',
    help: 'Una frase de contraseña es una palabra secreta extra que eliges tú, además de tus palabras de recuperación (a veces se la llama «la palabra 25»). No es tu PIN.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No' },
      unknown: { label: 'No sé qué es eso' },
    },
  },
}
