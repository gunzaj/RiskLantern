import type { RecText } from '../../content'

export const recs3: Record<string, RecText> = {
  slip39: {
    title: 'Divide tu copia de seguridad en varias partes',
    time: 'una tarde',
    learn: [
      {
        q: '¿Qué significa dividir la copia de seguridad?',
        a: 'En lugar de una sola lista de palabras de recuperación, tu cartera crea varias listas, llamadas partes (en inglés, shares). Tú decides cuántas hacen falta para recuperar tus criptomonedas, por ejemplo 2 cualesquiera de 3. Una parte sola no le sirve de nada a un ladrón, y perder una no es un desastre.',
      },
      {
        q: '¿Qué son SLIP-39 y la copia Shamir?',
        a: 'Dos nombres para esta función. Busca cualquiera de los dos (el segundo suele aparecer como «Shamir backup») en los ajustes o en el manual de tu cartera de hardware.',
      },
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
    ],
    why: 'Una copia única tiene que sobrevivir a todo, y quien la encuentre se queda con todo. Divídela en tres partes de las que basten dos cualesquiera, y un incendio o un papel perdido ya no te arruinan. Ningún lugar guarda el secreto completo.',
    steps: [
      'Comprueba que tu cartera de hardware puede hacerlo. Busca «SLIP-39» o «Shamir backup» (muchos modelos de Trezor lo tienen).',
      'Crea 3 partes de las que basten 2 cualesquiera, y guárdalas en tres lugares seguros distintos.',
      'Escribe con palabras sencillas cómo funciona, para quien algún día tenga que recuperarlo.',
      'Hazlo sencillo. No inventes algo como 7 de 12: con los montajes complicados es como la gente acaba sin poder entrar.',
    ],
    subtasks: [
      'Abre el enlace de SLIP-39 de arriba o el manual de tu dispositivo y confirma que tu modelo admite la copia Shamir.',
      'En los ajustes del dispositivo, elige «Shamir backup» o «SLIP-39» y escoge 3 partes con 2 necesarias.',
      'Escribe a mano las tres partes, cada una en su propio papel o placa de metal.',
      'Marca cada parte solo con un número (1, 2, 3). Nunca con el lugar donde se guarda.',
      'Pon las tres partes en tres lugares seguros distintos en los que confíes.',
      'Actualiza tus instrucciones escritas, para que quien herede esto sepa que necesita 2 CUALESQUIERA de las 3 partes.',
    ],
    tools: [{}],
  },
  multisig: {
    title: 'Protege las cantidades grandes con varias claves (multisig)',
    time: 'medio día',
    learn: [
      {
        q: '¿Qué es multisig?',
        a: 'Es la forma corta de «multifirma». En lugar de una sola cartera de hardware que puede mover tus criptomonedas, configuras varias, y cada pago necesita que lo apruebe más de una, por ejemplo 2 cualesquiera de 3.',
      },
      {
        q: '¿Para quién es esto?',
        a: 'Para quien tiene una cantidad que le cambiaría la vida si la perdiera. Da más trabajo configurarlo y mantenerlo, así que solo compensa con sumas grandes.',
      },
      {
        q: '¿Qué es una cartera de hardware?',
        a: 'Un pequeño dispositivo aparte, del tamaño de una memoria USB, que guarda las claves secretas de tus criptomonedas. Como no es un teléfono ni una computadora, un virus no puede llegar a ellas. También se llama cartera fría (cold wallet).',
      },
    ],
    why: 'Con una sola cartera, basta un dispositivo que falle, una clave robada o una amenaza en tu puerta para perderlo todo. Con varias claves de fabricantes distintos, guardadas en lugares distintos, ningún fallo aislado es suficiente.',
    steps: [
      'Configura 3 carteras de hardware de las que 2 cualesquiera tengan que aprobar cada pago. Usa dispositivos de al menos dos fabricantes distintos.',
      'Guárdalas en lugares de verdad separados. Nunca guardes un dispositivo junto a sus palabras de recuperación.',
      'Escribe cómo recuperarlo todo, practícalo y deja las instrucciones a tus herederos.',
      'Hazlo solo si vas a mantenerlo al día. Un multisig descuidado es peor que una sola cartera de hardware buena.',
    ],
    subtasks: [
      'Instala una aplicación que gestione multisig (Sparrow o Nunchuk, mira la lista de abajo).',
      'Consigue tres carteras de hardware en total, de al menos dos fabricantes distintos.',
      'En la aplicación, crea una cartera «2 de 3» y añade los dispositivos uno por uno.',
      'Decide dónde vive cada dispositivo y anótalo. Nunca dos dispositivos en el mismo lugar.',
      'Envía una pequeña cantidad de prueba a la cartera nueva.',
      'Practica gastarla: aprueba con dos de los tres dispositivos hasta que el pago salga.',
      'Escribe en papel todos los pasos de recuperación: qué aplicación, qué dispositivos, en qué orden.',
      'Mueve cantidades grandes solo después de un ensayo completo sin errores.',
    ],
    tools: [{}, {}],
  },
  'inheritance-letter': {
    title: "Deja por escrito cómo recuperar tus criptomonedas",
    time: 'cerca de una hora',
    why: 'Sin instrucciones, tu heredero recibe confusión, no monedas. La carta explica qué existe y cómo empezar. Nunca debe contener los secretos en sí.',
    steps: [
      'Enumera qué carteras existen, más o menos dónde están las copias de seguridad y los primeros pasos a dar.',
      'Designa a una persona y define un proceso (abogado, carta con fecha de apertura, albacea de confianza).',
      'No pongas nunca palabras de recuperación ni frases de contraseña en la carta, ni en un testamento. Los testamentos pasan a ser documentos públicos.',
    ],
    subtasks: [
      'Abre un documento en blanco. Enumera por su nombre cada cartera que tengas.',
      'Junto a cada una, anota más o menos dónde se guarda su copia de seguridad (por ejemplo, «caja fuerte de casa») sin escribir el secreto en sí.',
      'Escribe los tres primeros pasos que debería dar alguien que heredara mañana.',
      'Decide quién es tu persona de confianza: pareja, familiar, amigo o abogado.',
      'Decide el mecanismo: decírselo en persona, una carta sellada con un notario/abogado, o un servicio de correo programado «de hombre muerto».',
      'Guarda la carta donde se vaya a encontrar cuando haga falta, y dile a esa persona que existe.',
      'Pon en tu calendario un recordatorio recurrente para actualizar la carta una vez al año.',
      'Añade una nota breve que explique a tu persona cómo usar el acceso de emergencia de tu gestor de contraseñas y dónde está configurado el contacto de legado de tu teléfono.',
      'Revisa una vez al año, junto con esta carta, tanto el contacto de emergencia como los ajustes de legado digital.',
    ],
  },
  'travel-protocol': {
    title: "Viaja con seguridad con tu cartera de hardware",
    time: '~30 minutos',
    why: 'Las fronteras y los trayectos añaden riesgo de confiscación y de robo. La regla básica: nunca lleves la cartera de hardware y su copia de seguridad en la misma bolsa. Idealmente, ni en el mismo viaje.',
    steps: [
      'Viaja con el dispositivo vacío o déjalo en casa; cruza las fronteras sin claves cuando sea posible.',
      'No lleves nunca el dispositivo y la copia juntos.',
      'Asume que cualquier dispositivo que haya salido de tu vista podría haber sido manipulado; verifícalo al volver.',
    ],
    subtasks: [
      'Antes de un viaje, decide con honestidad si la cartera de hardware tiene que venir contigo. Normalmente no.',
      'Si se queda en casa: comprueba que su copia de seguridad está en un lugar seguro y que no llevas ninguna clave encima.',
      'Si tiene que viajar: saca los fondos del dispositivo para cruzar la frontera con una cartera vacía.',
      'Lleva el dispositivo y su copia en bolsas distintas. Nunca en la misma bolsa.',
      'Lleva el dispositivo en el equipaje de mano, nunca en el facturado.',
      'Al volver: envía una pequeña transacción de prueba antes de volver a confiar en el dispositivo.',
    ],
  },
  'low-profile': {
    title: 'Mantén la discreción sobre lo que tienes',
    time: '~30 minutos',
    why: 'La mejor defensa contra los robos y las estafas dirigidas no cuesta nada: no seas localizable. Los atacantes eligen objetivos que pueden identificar. Cada publicación, alarde o filtración que une tu nombre con lo que tienes aumenta a la vez todos los riesgos físicos.',
    steps: [
      'Borra las publicaciones antiguas que muestren lo que tienes, tus ganancias o fotos de tu patrimonio.',
      'No hables de cuánto tienes en chats públicos, transmisiones en vivo ni con conocidos.',
      'Revisa qué aparece en una búsqueda de tu nombre en los corredores de datos; solicita la eliminación donde sea posible.',
    ],
    subtasks: [
      'Recorre tu propio historial de publicaciones en cada plataforma que uses y borra todo lo que muestre lo que tienes, ganancias o fotos de tu patrimonio.',
      'Revisa las biografías de tus perfiles en busca de pistas (palabras como «inversor» o «bitcoin», emojis de dinero o de carteras) y límpialas.',
      'Busca tu propio nombre más palabras como «inversor», «cripto» o tu empresa en una ventana de navegación privada. Anota lo que pueden ver los desconocidos.',
      'Deja de seguir o silencia las comunidades en las que antes publicabas sobre cantidades.',
      'Busca tu nombre en los principales sitios de corredores de datos y envía sus formularios de baja/eliminación donde se ofrezcan.',
      'De ahora en adelante: habla en público de precios y de tecnología, nunca de lo que tú personalmente tienes.',
    ],
  },
  'exchange-security': {
    title: "Protege tu cuenta del exchange de criptomonedas",
    time: "~20 minutos",
    need: "Tu usuario y contraseña del exchange y tu teléfono.",
    warning: "El exchange nunca te llamará ni te escribirá primero para pedirte un código, una contraseña o que «muevas tus criptomonedas a una cartera segura». Quien lo hace es un ladrón.",
    why: "En un exchange, una empresa guarda tus criptomonedas, y tu inicio de sesión es lo único que separa a un ladrón de tus monedas. Una vez enviadas, las criptomonedas no se pueden recuperar y ningún banco te las devuelve. Unos pocos ajustes hacen que vaciar la cuenta sea mucho más difícil.",
    steps: [
      "Protege el inicio de sesión con una llave de acceso (passkey) o con un código de una aplicación, no con mensajes de texto.",
      "Activa el ajuste que solo permite enviar criptomonedas a direcciones que tú has aprobado.",
      "Deja en el exchange solo lo que pienses comprar o vender pronto.",
    ],
    subtasks: [
      "Abre la aplicación o la web de tu exchange y entra en «Seguridad» dentro de los ajustes.",
      "Añade una llave de acceso (passkey) o una aplicación de autenticación para iniciar sesión. Si los códigos por mensaje de texto (SMS) están activados, desactívalos después.",
      "Busca «lista blanca de retiros», «libreta de direcciones» o «direcciones de confianza» y actívala.",
      "Si el exchange ofrece un «código antiphishing», crea uno. Los correos auténticos del exchange mostrarán entonces tu código.",
      "Activa los avisos para cada inicio de sesión y cada retiro.",
      "Decide cuánto necesita quedarse de verdad en el exchange. Los ahorros están más seguros en una cartera que guardas tú.",
    ],
    learn: [
      { q: "¿Qué es un exchange?", a: "Una empresa donde compras, vendes y guardas criptomonedas, como Coinbase, Binance o Kraken. Entras con correo y contraseña, y la empresa guarda las criptomonedas por ti. Si alguien se apodera de tu cuenta, o la empresa quiebra, puedes perderlas." },
      { q: "¿Qué es una lista blanca de retiros?", a: "Una lista de direcciones que tú has aprobado de antemano. Con ella activada, las criptomonedas solo se pueden enviar a esas direcciones, y añadir una nueva suele tardar un día o más. Un ladrón que entre en tu cuenta no puede enviárselo todo sin más." },
      { q: "¿Qué es un código antiphishing?", a: "Una palabra corta que eliges tú. El exchange la incluye en cada correo auténtico que te envía. Un correo sin tu palabra es falso." },
    ],
  },
}
