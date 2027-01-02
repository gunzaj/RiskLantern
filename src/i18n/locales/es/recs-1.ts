import type { RecText } from '../../content'

export const recs1: Record<string, RecText> = {
  'password-manager': {
    title: 'Empieza a usar un gestor de contraseñas',
    time: 'una o dos horas',
    need: 'Papel y bolígrafo, tu teléfono y tu computadora, y una o dos horas. No intentes moverlo todo de golpe.',
    warning:
      'Escribe tu contraseña maestra en papel antes de teclearla en ningún sitio. La mayoría de los gestores no pueden restablecértela, y es a propósito.',
    toolsTitle: 'Elige un gestor de contraseñas',
    learn: [
      {
        q: '¿Qué es un gestor de contraseñas?',
        a: 'Una caja fuerte cifrada que crea y recuerda una contraseña larga y distinta para cada sitio. Tú solo recuerdas una contraseña «maestra» fuerte; la aplicación hace el resto y rellena los inicios de sesión por ti.',
      },
      {
        q: '¿No es arriesgado ponerlo todo en un solo lugar?',
        a: 'La caja fuerte está cifrada, así que una copia robada no se puede leer sin tu contraseña maestra. Repetir una misma contraseña en muchos sitios es un riesgo mucho mayor.',
      },
      {
        q: '¿Y si olvido la contraseña maestra?',
        a: 'La mayoría de los gestores no pueden recuperarla, y eso es lo que mantiene segura la caja fuerte. Por eso la escribes en papel y la guardas en un lugar seguro de tu casa.',
      },
    ],
    lookFor: [
      'Código abierto, o auditorías de seguridad independientes con resultados publicados.',
      '«Conocimiento cero»: la propia empresa no puede leer lo que hay en tu caja fuerte.',
      'Funciona tanto en tu teléfono como en tu computadora, con autocompletado en el navegador.',
      'Instalado desde el sitio web oficial o la tienda de aplicaciones de tu teléfono, nunca desde un anuncio ni un resultado de búsqueda.',
    ],
    why: 'Las contraseñas repetidas son la razón por la que una base de datos filtrada se convierte en diez cuentas vulneradas. Un gestor crea y recuerda una contraseña única para cada sitio, y su autocompletado se niega a rellenar en dominios falsos que imitan a los reales, así que también es una herramienta contra el phishing. Aviso sincero: el cambio en sí es trabajo de verdad. Calcula una o dos horas para instalarlo, cambiar tus contraseñas clave y acostumbrarte al autocompletado.',
    steps: [
      'Elige uno: Bitwarden, Proton Pass, 1Password o Heylogin.',
      'Instala la extensión del navegador y la aplicación del teléfono, y crea tu caja fuerte.',
      'Cambia primero la contraseña de tu correo, y después las de bancos y exchanges.',
      'A partir de ahora, deja que el gestor genere contraseñas largas y aleatorias.',
      'Durante la próxima semana, añade las cuentas conforme las uses en lugar de hacerlo todo de una vez.',
    ],
    subtasks: [
      'Abre el sitio web del gestor que elegiste (herramientas de arriba).',
      'Crea una cuenta. Escribe la contraseña maestra en papel antes de teclearla en ningún sitio.',
      'Instala la extensión del navegador e inicia sesión una vez.',
      'Instala la aplicación del teléfono e inicia sesión.',
      'Usa el generador integrado para crear una contraseña nueva para tu cuenta de correo y luego cámbiala en el sitio del correo.',
      'Haz lo mismo con tu banco.',
      'Haz lo mismo con las cuentas de exchange o de bolsa.',
      'Durante la próxima semana: cada vez que inicies sesión en cualquier otro sitio, guárdalo en el gestor en lugar de en el navegador.',
    ],
    tools: [
      { note: 'Código abierto, y el plan gratuito sirve para la mayoría de las personas. Una buena primera opción.', tags: ['Plan gratuito', 'Código abierto', 'Todos los dispositivos'] },
      { note: 'De la empresa de privacidad que hay detrás de Proton Mail. Incluye alias de correo, así que también sirve como herramienta de privacidad.', tags: ['Plan gratuito', 'Código abierto', 'Todos los dispositivos'] },
      { note: 'A menudo el más fácil para empezar. De pago y no es de código abierto.', tags: ['De pago', 'Muy pulido', 'Todos los dispositivos'] },
      { note: 'Tiene un enfoque distinto: apruebas los inicios de sesión desde tu teléfono en lugar de teclear una contraseña maestra. Configura antes un dispositivo de respaldo o una clave de recuperación.', tags: ['Enfoque distinto', 'Código cerrado'] },
    ],
  },
  'mfa-email': {
    title: 'Ponle un segundo candado a tu bandeja de correo',
    time: '~10 minutos',
    need: 'Tu teléfono, el acceso al correo que usas cada día, y papel y bolígrafo para los códigos de respaldo.',
    warning:
      'Escribe los códigos de respaldo en papel antes de terminar. Si pierdes el teléfono y no tienes los códigos, puedes quedarte sin acceso a tu propio correo.',
    toolsTitle: 'Elige una aplicación de autenticación',
    learn: [
      {
        q: '¿Qué es una aplicación de autenticación?',
        a: 'Una aplicación gratuita en tu teléfono que muestra un código nuevo de 6 dígitos cada 30 segundos. Después de la contraseña, escribes el código actual. Una contraseña robada, por sí sola, ya no basta para entrar.',
      },
      {
        q: '¿Por qué no usar simplemente mensajes de texto?',
        a: 'Los códigos por mensaje pueden redirigirse al teléfono de un atacante (un «SIM swap») o sacártelos en tiempo real con engaños. Los códigos de una aplicación nunca viajan por la red telefónica.',
      },
    ],
    lookFor: [
      'Código abierto, o de una empresa con una larga trayectoria en seguridad.',
      'Una forma de respaldar o mover tus códigos, para que perder el teléfono no sea un desastre.',
      'Sin anuncios y sin presión para una «prueba gratuita».',
      'Instalada desde la tienda oficial de aplicaciones de tu teléfono o desde el sitio web del fabricante, nunca desde un anuncio ni un resultado de búsqueda.',
    ],
    why: 'Tu bandeja de entrada es la llave maestra de tu vida: quien la controla puede restablecer tu banco, tu exchange y tu gestor de contraseñas. Una aplicación de autenticación añade un código que vive en tu teléfono, no en mensajes que un atacante puede interceptar.',
    steps: [
      'Abre los ajustes de seguridad de tu proveedor de correo.',
      'Activa la verificación en 2 pasos con una aplicación de autenticación (Proton Authenticator, Aegis o 2FAS; no por SMS).',
      'Guarda los códigos de respaldo en un lugar seguro. En papel, no en capturas de pantalla.',
    ],
    subtasks: [
      'Abre tu proveedor de correo e inicia sesión (Gmail, Outlook, Proton, el que uses).',
      'Ve a los ajustes de seguridad y busca «verificación en 2 pasos» o «autenticación de dos factores».',
      'Elige «aplicación de autenticación» como método, no el mensaje de texto.',
      'Instala en tu teléfono una de las aplicaciones de autenticación de arriba.',
      'Escanea con la aplicación de autenticación el código QR que te muestra tu proveedor.',
      'Escribe en la página del proveedor el código de 6 dígitos de la aplicación para confirmar.',
      'Descarga o anota los códigos de respaldo y guárdalos en papel, no como captura de pantalla.',
      'Pruébalo: cierra sesión en tu correo, vuelve a entrar e introduce un código de la aplicación.',
    ],
    tools: [
      { note: 'Gratuita y de código abierto, de los creadores de Proton Mail. Una buena opción por defecto si no tienes preferencia.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
      { note: 'Una favorita entre los usuarios de Android. Puedes guardar tú mismo copias de seguridad cifradas. No está disponible en iPhone.', tags: ['Gratis', 'Código abierto', 'Solo Android'] },
      { note: 'Sencilla de usar, con copia de seguridad cifrada opcional. Funciona en los dos tipos de teléfono.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
      {},
    ],
  },
  passkeys: {
    title: 'Cambia tus inicios de sesión importantes a llaves de acceso',
    time: '~30 minutos',
    need: 'Tu teléfono o computadora con desbloqueo por huella, rostro o PIN, y tus accesos al correo y al banco.',
    learn: [
      {
        q: '¿Qué es una llave de acceso?',
        a: 'Un inicio de sesión guardado en tu dispositivo y que se desbloquea con tu huella, tu rostro o tu PIN. Solo funciona en el sitio web real, así que un sitio falso no puede robarlo. Úsala siempre que un sitio te la ofrezca.',
      },
      {
        q: '¿Y si pierdo el dispositivo?',
        a: 'Por eso, de momento, conservas la contraseña antigua como alternativa. Muchos gestores de contraseñas y cuentas de teléfono también pueden mantener tus llaves de acceso disponibles en un dispositivo nuevo.',
      },
    ],
    why: 'Las llaves de acceso están vinculadas criptográficamente al sitio web real, así que un sitio falso literalmente no puede completar el inicio de sesión. Son la defensa contra el phishing más fuerte de las que están ampliamente disponibles, más fuerte que cualquier código que puedas teclear.',
    steps: [
      'Revisa los ajustes de seguridad de tus cuentas principales en busca de «llave de acceso» o «inicio de sesión con Face ID / huella».',
      'Registra una llave de acceso en las cuentas que la ofrezcan. Empieza por el correo y las cuentas de dinero.',
      'Conserva la contraseña antigua como alternativa; la llave de acceso pasa a ser simplemente tu primera puerta.',
    ],
    subtasks: [
      'Abre los ajustes de seguridad de tu cuenta de correo principal.',
      'Busca «llave de acceso», «llaves de acceso» o «iniciar sesión con huella/rostro».',
      'Si existe, registra una llave de acceso y sigue las indicaciones (tu teléfono o computadora te pedirá huella, rostro o PIN).',
      'Repite con tu cuenta bancaria.',
      'Repite con cualquier exchange o cuenta de bolsa.',
      'Prueba una: cierra sesión y vuelve a entrar con la llave de acceso.',
      'De momento, deja activada la contraseña antigua como alternativa.',
    ],
    tools: [{}],
  },
  'kill-sms-2fa': {
    title: "Deja de depender de los códigos por SMS",
    time: '~15 minutos',
    need: 'Tu teléfono con una aplicación de autenticación instalada, y papel y bolígrafo.',
    warning:
      'Añade primero el método nuevo y luego desactiva el SMS. Nunca desactives el SMS antes de que funcione el reemplazo, o puedes quedarte sin acceso.',
    toolsTitle: 'Elige una aplicación de autenticación',
    learn: [
      {
        q: '¿Qué es una aplicación de autenticación?',
        a: 'Una aplicación gratuita en tu teléfono que muestra un código nuevo de 6 dígitos cada 30 segundos. Después de la contraseña, escribes el código actual. Una contraseña robada, por sí sola, ya no basta para entrar.',
      },
      {
        q: '¿Por qué no usar simplemente mensajes de texto?',
        a: 'Los códigos por mensaje pueden redirigirse al teléfono de un atacante (un «SIM swap») o sacártelos en tiempo real con engaños. Los códigos de una aplicación nunca viajan por la red telefónica.',
      },
      {
        q: '¿Qué es una llave de acceso?',
        a: 'Un inicio de sesión guardado en tu dispositivo y que se desbloquea con tu huella, tu rostro o tu PIN. Solo funciona en el sitio web real, así que un sitio falso no puede robarlo. Úsala siempre que un sitio te la ofrezca.',
      },
    ],
    lookFor: [
      'Código abierto, o de una empresa con una larga trayectoria en seguridad.',
      'Una forma de respaldar o mover tus códigos, para que perder el teléfono no sea un desastre.',
      'Sin anuncios y sin presión para una «prueba gratuita».',
      'Instalada desde la tienda oficial de aplicaciones de tu teléfono o desde el sitio web del fabricante, nunca desde un anuncio ni un resultado de búsqueda.',
    ],
    why: 'Los códigos SMS mueren de dos maneras: los SIM swap (un atacante toma el control de tu número) y el phishing que retransmite tus códigos en tiempo real. Cualquier aplicación de autenticación o llave de acceso supera a cualquier configuración con SMS. Es la solución contra el SIM swap que más rinde.',
    steps: [
      'Haz una lista de dónde el SMS es tu segundo factor o tu método de recuperación: banco, exchange, correo.',
      'Reemplázalo por una aplicación de autenticación (Proton Authenticator, Aegis, 2FAS) o por una llave de acceso donde se ofrezca.',
      'Donde no haya nada mejor, quita el número de teléfono como opción de recuperación si es posible.',
    ],
    subtasks: [
      'Toma una hoja de papel y anota todas las cuentas en las que recibes códigos por mensaje de texto.',
      'Abre la primera cuenta de la lista y ve a sus ajustes de seguridad.',
      'Añade una aplicación de autenticación o una llave de acceso como segundo factor.',
      'DESACTIVA la opción de mensaje de texto (SMS) en esa cuenta.',
      'Si el sitio lista tu número de teléfono como método de recuperación, quítalo.',
      'Tacha la cuenta de tu lista y repite con la siguiente.',
    ],
    tools: [
      { note: 'Gratuita y de código abierto, de los creadores de Proton Mail. Una buena opción por defecto si no tienes preferencia.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
      { note: 'Una favorita entre los usuarios de Android. Puedes guardar tú mismo copias de seguridad cifradas. No está disponible en iPhone.', tags: ['Gratis', 'Código abierto', 'Solo Android'] },
      { note: 'Sencilla de usar, con copia de seguridad cifrada opcional. Funciona en los dos tipos de teléfono.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
    ],
  },
  'carrier-pin': {
    title: "Protege tu número con un PIN en tu compañía telefónica",
    time: '~10 minutos',
    need: 'La aplicación o el teléfono de atención al cliente de tu operadora, y tu acceso a la cuenta o tu documento de identidad.',
    learn: [
      {
        q: '¿Qué es un SIM swap?',
        a: 'Un estafador convence a tu compañía telefónica de pasar tu número a una tarjeta SIM que él tiene. Así recibe tus llamadas y mensajes, incluidos los códigos de inicio de sesión. Un PIN de portabilidad hace que la operadora pida antes un secreto que solo tú conoces.',
      },
      {
        q: '¿Quién es mi «operadora»?',
        a: 'La empresa que te factura la línea de teléfono (por ejemplo Movistar, Telcel, Claro, Vodafone). Mira tu última factura o los ajustes de tu teléfono si no lo sabes.',
      },
      { q: '¿Y el PIN de la propia tarjeta SIM?', a: 'Es otro bloqueo distinto, y también vale la pena. Un PIN de la SIM impide que un ladrón ponga tu tarjeta SIM en otro teléfono para recibir tus llamadas y códigos. Se activa en los ajustes del teléfono, en «Bloqueo de SIM» o «PIN de la SIM». Apunta antes el PIN: tras tres intentos fallidos la tarjeta se bloquea, y solo tu compañía telefónica puede desbloquearla.' },
    ],
    why: 'Un PIN de portabilidad (o bloqueo de portabilidad) hace mucho más difícil que un estafador pase tu número a su SIM, el mecanismo detrás de los ataques de SIM swap. Es una llamada de cinco minutos o un ajuste en la aplicación.',
    steps: [
      'Busca «[tu operadora] PIN de portabilidad» o «bloqueo de número».',
      'Configura un PIN fuerte desde la aplicación o la línea de atención.',
      'Pídeles que anoten en la cuenta una advertencia contra intentos de ingeniería social.',
    ],
    subtasks: [
      'Averigua qué operadora de teléfono usas (mira tu factura o los ajustes del teléfono).',
      'Busca en internet «[nombre de la operadora] PIN de portabilidad» o «[nombre de la operadora] bloqueo de número».',
      'Configura el PIN en la aplicación de la operadora, o llama a su línea de atención y pídelo.',
      'Elige un número aleatorio, no una fecha de cumpleaños, y guárdalo en tu gestor de contraseñas.',
      'Ya que los tienes al teléfono (o en el chat): pídeles que añadan una nota para que los cambios en la cuenta exijan identificación.',
    ],
  },
  'breach-check': {
    title: 'Comprueba cuáles de tus contraseñas ya se han filtrado',
    time: '~10 minutos',
    need: 'Tus direcciones de correo y unos minutos para leer los resultados.',
    learn: [
      {
        q: '¿Qué significa «vulnerado»?',
        a: 'Un sitio web que usaste fue hackeado y se filtró una lista con los datos de sus usuarios. No significa que hayan entrado en tu cuenta, solo que los delincuentes pueden conocer la contraseña antigua.',
      },
      {
        q: '¿Es seguro escribir mi correo en ese sitio?',
        a: 'La comprobación solo necesita tu dirección de correo, nunca una contraseña. No escribas una contraseña real en ningún comprobador de filtraciones.',
      },
    ],
    why: 'Miles de millones de credenciales de filtraciones pasadas circulan libremente. Saber cuáles de tus correos y contraseñas están expuestos te dice exactamente qué cuentas arreglar primero.',
    steps: [
      'Visita haveibeenpwned.com y comprueba tus direcciones de correo principales.',
      'En cada cuenta vulnerada: cambia la contraseña (única, generada) y activa la autenticación multifactor con aplicación.',
    ],
    subtasks: [
      'Abre haveibeenpwned.com.',
      'Escribe tu dirección de correo personal principal en el cuadro de búsqueda y haz clic en Check.',
      'Lee la lista: cada fila es una filtración en la que aparecieron tus datos.',
      'Repite la comprobación con cualquier otra dirección de correo que uses de forma activa.',
      'Por cada sitio vulnerado que sigas usando en los resultados: inicia sesión y cambia esa contraseña por una nueva y única.',
      'Ya que estás, cambia la verificación en dos pasos de ese sitio a una aplicación de autenticación si la ofrece.',
    ],
    tools: [{}],
  },
  'separate-inbox': {
    title: 'Dale a tus cuentas de dinero su propia dirección de correo',
    time: 'cerca de una hora',
    why: 'Tu correo de uso diario está en listas de marketing, en volcados de filtraciones y lo conoce mucha gente de tu entorno. Una dirección aparte, que nunca compartas, para banca y exchanges la saca de las listas de los spammers y rompe el vínculo entre tu identidad y tu dinero.',
    steps: [
      'Crea una dirección nueva que uses solo para cuentas financieras. Un proveedor privado como Proton Mail o Tuta funciona bien.',
      'Pasa a ella tu banco, tu exchange y tu gestor de contraseñas.',
      'No la uses nunca para registros, boletines ni redes sociales.',
    ],
    subtasks: [
      'Elige un proveedor (Proton Mail o Tuta, de las herramientas de arriba).',
      'Crea la cuenta nueva. Elige una dirección que no hayas usado nunca en ningún otro sitio.',
      'Anota la dirección nueva y su contraseña (en tu gestor de contraseñas si tienes uno).',
      'Inicia sesión en tu banco y cambia el correo de la cuenta por la dirección nueva.',
      'Repite con cualquier exchange o cuenta de bolsa.',
      'Si tu gestor de contraseñas tiene un correo de recuperación, pon también esta dirección.',
      'Regla para más adelante: no des nunca esta dirección a tiendas, boletines ni redes sociales.',
    ],
    toolsTitle: "Elige un proveedor de correo",
    tools: [
      { tags: ["Plan gratuito", "Suiza"], note: "Gratis para empezar y fácil de usar, de una empresa suiza dedicada a la privacidad. Una buena primera opción." },
      { tags: ["Plan gratuito", "Alemania"], note: "Gratis para empezar, de Alemania. Cifra tu bandeja de entrada, tu calendario y tus contactos." },
      { tags: ["De pago", "Países Bajos"], note: "Un proveedor de pago de los Países Bajos. Te deja crear direcciones adicionales para registros." },
      { tags: ["De pago", "Alemania"], note: "Un proveedor de pago y económico de Alemania que lleva muchos años funcionando." },
      { tags: ["De pago", "Alemania"], note: "Alrededor de un euro al mes, de Alemania. Sin anuncios y sin rastreo." },
    ],
  },
  'email-alias': {
    title: 'Usa alias de correo para los registros nuevos',
    time: '~15 minutos',
    why: 'Los alias (Addy.io, SimpleLogin, Ocultar mi correo [Hide My Email] de Apple) reenvían a tu bandeja real pero mantienen tu dirección verdadera fuera de las bases de datos. Cuando un alias recibe spam o se filtra, sabes exactamente quién lo filtró y puedes apagarlo.',
    steps: [
      'Activa Ocultar mi correo (Hide My Email, de Apple) o instala Addy.io o SimpleLogin.',
      'Usa un alias nuevo para cada registro nuevo.',
      'Conserva tu dirección principal, aburrida y bien defendida, para el banco y la familia.',
    ],
    subtasks: [
      'Elige un servicio de las herramientas de arriba o, en iPhone, ve a Ajustes (o Configuración) → [tu nombre] → iCloud → Ocultar mi correo (Hide My Email).',
      'Crea la cuenta y permite el reenvío a tu bandeja normal.',
      'Instala la extensión del navegador si el servicio la ofrece.',
      'La próxima vez que un sitio web te pida una dirección de correo: genera un alias nuevo en lugar de escribir la real.',
      'Ponle una etiqueta como «nombretienda-fecha» para recordar para quién era.',
      'Cuando un alias empiece a recibir spam, apaga solo ese alias. Todo lo demás sigue funcionando.',
    ],
    toolsTitle: "Elige un servicio de alias",
    tools: [
      { tags: ["Plan gratuito", "Código abierto"], note: "De código abierto, de la empresa detrás de Proton Mail. Gratis para empezar. Una buena primera opción." },
      { tags: ["Plan gratuito", "Código abierto"], note: "De código abierto, con un plan gratuito generoso." },
      { tags: ["Gratis"], note: "Gratis y el más sencillo de configurar. Además elimina los rastreadores de los correos que recibes." },
      { tags: ["Plan gratuito"], note: "De Mozilla, los creadores de Firefox. El plan gratuito incluye unos pocos alias." },
    ],
    builtIn: [{ name: "Ocultar mi correo (iPhone, Mac)", note: "Integrado en los dispositivos Apple si pagas iCloud+. Ajustes → [tu nombre] → iCloud → Ocultar mi correo.", tags: ["Integrado"] }],
  },
  'updates-on': {
    title: 'Activa las actualizaciones automáticas en todas partes',
    time: '~10 minutos',
    need: 'Tu teléfono y tu computadora. Algunas actualizaciones tardan unos minutos, así que ten a mano un cargador.',
    learn: [
      {
        q: '¿Por qué importan tanto las actualizaciones?',
        a: 'Los fabricantes de software corrigen fallos de seguridad en las actualizaciones, y los delincuentes leen esas correcciones para saber qué atacar. Cuanto más esperas, más fallos conocidos dejas abiertos.',
      },
      {
        q: '¿Qué dispositivos cuentan?',
        a: 'Todo aquello desde lo que inicias sesión o haces operaciones bancarias: teléfono, computadora y navegador. Si un dispositivo ya no recibe actualizaciones, deja de usarlo para temas de dinero.',
      },
    ],
    why: 'La mayoría de los ataques que tienen éxito usan fallos conocidos que se corrigieron hace meses. Las actualizaciones automáticas son uno de los hábitos de seguridad que más rinden. Se configura una vez y protege para siempre.',
    steps: [
      'Teléfono: Ajustes (o Configuración) → Actualización de software → Automáticas.',
      'Computadora: activa las actualizaciones automáticas del sistema operativo y del navegador.',
      'Retira los dispositivos que ya no reciben actualizaciones, sobre todo si operas con tu banco o inviertes desde ellos.',
    ],
    subtasks: [
      'En tu teléfono: abre Ajustes (o Configuración) y busca «actualización de software».',
      'Activa las actualizaciones automáticas del sistema operativo.',
      'En la misma pantalla (o en los ajustes de la tienda de aplicaciones): activa las actualizaciones automáticas de las aplicaciones.',
      'En tu computadora (Mac): Ajustes del Sistema (o Configuración del Sistema) → General → Actualización de software → activa las actualizaciones automáticas.',
      'En tu computadora (Windows): Configuración → Windows Update → activa la opción de obtener las actualizaciones más recientes en cuanto estén disponibles (Get the latest updates as soon as they’re available).',
      'A partir de ahora: reinicia cuando tu dispositivo te lo pida en lugar de elegir «recordármelo más tarde».',
    ],
  },
  'official-apps': {
    title: 'Instala aplicaciones solo desde tiendas oficiales',
    time: '~20 minutos',
    why: 'Las aplicaciones falsas de banca y de cartera y el malware «de productividad» suelen llegar por descargas directas, anuncios y tiendas de terceros. Las tiendas oficiales no son perfectas, pero filtran la mayor parte del malware corriente.',
    steps: [
      'Desinstala todo lo que instalaste fuera de la tienda oficial o no recuerdes haber instalado.',
      'Descarga las aplicaciones de banca, inversión y cartera solo desde el enlace del sitio web de la propia empresa.',
      'Revisa las extensiones del navegador. Elimina todas las que no uses de verdad.',
    ],
    subtasks: [
      'Abre la lista de aplicaciones de tu teléfono y recórrela despacio.',
      'Elimina lo que no recuerdes haber instalado, y también lo que instalaste fuera de la tienda oficial.',
      'En tu navegador: abre el menú de extensiones y elimina todas las que no uses de verdad.',
      'Si eliminaste una aplicación de banca, inversión o cartera que sí necesitas: vuelve a instalarla desde un enlace del sitio web oficial de la empresa.',
      'Guarda esos sitios oficiales en marcadores. A partir de ahora, entra siempre por los marcadores, nunca por resultados de búsqueda ni anuncios.',
    ],
  },
  'screen-lock': {
    title: "Comprueba que tus dispositivos se bloquean y se pueden borrar a distancia",
    time: '~10 minutos',
    why: 'Un teléfono robado y desbloqueado es un kit para tomar el control de tus cuentas: correo, aplicaciones de autenticación, sesiones guardadas. En los teléfonos modernos esto casi no cuesta nada. Solo hay que activarlo.',
    steps: [
      'Bloqueo con PIN de 6 dígitos o más, o biométrico, en teléfonos y computadoras portátiles.',
      'Activa Buscar o Encontrar (Find My, de Apple) / Encontrar mi dispositivo (Find My Device, de Google) y el borrado remoto.',
      'Configura los dispositivos para que se bloqueen pronto cuando no se usan.',
    ],
    subtasks: [
      'En tu teléfono: Ajustes (o Configuración) → busca «bloqueo de pantalla» o «código».',
      'Pon un PIN de 6 dígitos o más, o activa el desbloqueo por huella/rostro con un PIN de respaldo.',
      'Configura que la pantalla se bloquee automáticamente como máximo tras 1 minuto.',
      'Activa Buscar o Encontrar (Find My) en iPhone, en Ajustes (o Configuración) → [tu nombre], o Encontrar mi dispositivo (Find My Device) en Android.',
      'Comprueba que el borrado remoto está disponible para ese dispositivo (lo está, una vez activada esa función).',
      'Computadora portátil: configúrala para que pida la contraseña inmediatamente después de suspenderse o del salvapantallas.',
      'Computadora portátil: activa FileVault (Mac) o BitLocker (Windows) y guarda la clave de recuperación en un lugar sin conexión.',
    ],
  },
  'lockdown-mode': {
    title: "Pon tu teléfono en su modo de seguridad más estricto",
    time: '~15 minutos',
    why: 'Si tienes atacantes con capacidad, el modo de aislamiento de Apple (Lockdown Mode) desactiva las vías de ataque que usa el spyware mercenario. Está diseñado justo para personas que son objetivo por ser quienes son.',
    steps: [
      'En iPhone/Mac: Ajustes (o Configuración) → Privacidad y seguridad → Modo de aislamiento (Lockdown Mode).',
      'Lee primero qué restringe. Cambia algo de comodidad por una protección fuerte.',
      'Usuarios de Android: mantén al día las actualizaciones de seguridad y evita fuentes de aplicaciones que no sean Play Store; plantéate un dispositivo limpio aparte para el trabajo sensible.',
    ],
    subtasks: [
      'Lee la página de soporte de Apple (herramienta de arriba) para saber qué dejará de funcionar: se bloquean algunos mensajes, archivos adjuntos y sitios web.',
      'En iPhone: Ajustes (o Configuración) → Privacidad y seguridad → Modo de aislamiento (Lockdown Mode).',
      'Desplázate hacia abajo, toca la opción para activar el modo de aislamiento (Turn On Lockdown Mode) y confirma. El teléfono se reinicia.',
      'Prueba una vez tus aplicaciones de cada día y anota qué falla; la mayoría de la gente puede vivir con ello.',
      'Alternativa para Android en lugar de esta lista: comprueba que estás totalmente actualizado, elimina todas las aplicaciones que no sean de Play Store y ten un dispositivo normal aparte para el trabajo sensible.',
    ],
    tools: [{}],
  },
}
