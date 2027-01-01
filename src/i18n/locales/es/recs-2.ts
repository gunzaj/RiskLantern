import type { RecText } from '../../content'

export const recs2: Record<string, RecText> = {
  'money-mfa': {
    title: "Pon un segundo candado a tus cuentas de dinero",
    time: '~15 minutos por cuenta',
    need: 'Tu teléfono con una aplicación de autenticación, tus accesos al banco y al broker, y papel para los códigos de respaldo.',
    toolsTitle: 'Elige una aplicación de autenticación',
    learn: [
      {
        q: 'MFA, 2FA, verificación en 2 pasos: ¿es lo mismo?',
        a: 'Más o menos. Todos significan «una segunda prueba además de tu contraseña». Cada sitio usa nombres distintos para la misma idea.',
      },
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
        a: 'Un inicio de sesión guardado en tu dispositivo y que se desbloquea con tu huella, tu rostro o tu PIN. Solo funciona en el sitio web real, así que un sitio falso no puede robarlo.',
      },
    ],
    lookFor: [
      'Código abierto, o de una empresa con una larga trayectoria en seguridad.',
      'Una forma de respaldar o mover tus códigos, para que perder el teléfono no sea un desastre.',
      'Sin anuncios y sin presión para una «prueba gratuita».',
      'Instalada desde la tienda oficial de aplicaciones de tu teléfono o desde el sitio web del fabricante, nunca desde un anuncio ni un resultado de búsqueda.',
    ],
    why: 'Los accesos al banco, al broker y a la jubilación valen más que tu correo, pero la mayoría de la gente los protege con menos: una contraseña repetida más códigos SMS que un atacante puede interceptar. Una aplicación de autenticación o una llave de acceso en estas cuentas es la defensa del dinero que más rinde.',
    steps: [
      'Haz una lista de tus cuentas de dinero: banco, broker, jubilación.',
      'En cada una, cambia el segundo factor del SMS a una aplicación de autenticación o a una llave de acceso.',
      'Guarda los códigos de respaldo/recuperación en papel, no como capturas de pantalla.',
    ],
    subtasks: [
      'Anota todas las cuentas de dinero en las que inicias sesión (banco, broker, jubilación, portal del plan de pensiones).',
      'Abre la primera y ve a sus ajustes de seguridad / inicio de sesión.',
      'Añade una aplicación de autenticación o una llave de acceso como segundo factor.',
      'DESACTIVA los códigos por mensaje de texto (SMS) en esa cuenta.',
      'Guarda los códigos de respaldo en papel y consérvalos en un lugar seguro.',
      'Repite con cada una de las demás cuentas de dinero.',
      'Cierra sesión y vuelve a entrar en una cuenta para confirmar que el método nuevo funciona.',
    ],
    tools: [
      { note: 'Gratuita y de código abierto, de los creadores de Proton Mail. Una buena opción por defecto si no tienes preferencia.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
      { note: 'Una favorita entre los usuarios de Android. Puedes guardar tú mismo copias de seguridad cifradas. No está disponible en iPhone.', tags: ['Gratis', 'Código abierto', 'Solo Android'] },
      { note: 'Sencilla de usar, con copia de seguridad cifrada opcional. Funciona en los dos tipos de teléfono.', tags: ['Gratis', 'Código abierto', 'iPhone y Android'] },
    ],
  },
  'money-alerts': {
    title: 'Activa las alertas en todas tus cuentas de dinero',
    time: '~15 minutos',
    need: 'Las aplicaciones de tu banco, tu broker y tu jubilación, con la sesión iniciada en el teléfono.',
    learn: [
      {
        q: '¿Por qué activar las alertas?',
        a: 'La mayoría de las tomas de control se descubren semanas después en un extracto. Una alerta instantánea te permite congelar la cuenta mientras el daño aún se puede deshacer.',
      },
    ],
    why: 'La mayoría de las tomas de control de cuentas se descubren semanas después en un extracto. Las alertas push instantáneas de inicios de sesión, transferencias y retiros te convierten en tu propio departamento antifraude: ves el ataque cuando aún es reversible.',
    steps: [
      'En cada aplicación de banco, broker y jubilación, abre las notificaciones o alertas.',
      'Activa las alertas de inicios de sesión, transferencias, retiros y nuevos beneficiarios.',
      'Elige push y correo para que un canal que falle no te deje sin aviso.',
    ],
    subtasks: [
      'Abre la aplicación de tu banco y busca Alertas o Notificaciones en los ajustes.',
      'Activa las alertas de inicios de sesión, transferencias, retiros y nuevos beneficiarios.',
      'Activa tanto el envío push como el de correo si se ofrecen.',
      'Repite en la aplicación de tu broker.',
      'Repite en el portal de tu jubilación / plan de pensiones si ofrece alertas.',
      'Hazte una transferencia de prueba o usa el botón «enviar alerta de prueba» si lo hay.',
    ],
  },
  'credit-freeze': {
    title: "Revisa qué créditos y cuentas hay a tu nombre",
    time: "~20 minutos",
    need: "Tu documento de identidad y unos minutos para un formulario en línea.",
    why: "Con datos robados, un estafador puede pedir préstamos o contratar servicios a tu nombre, y tú te enteras cuando llegan las deudas. Un informe gratuito te muestra qué créditos figuran a tu nombre, para detectar los que no son tuyos.",
    steps: [
      "Pide tu informe gratuito: en España, el de la CIRBE del Banco de España; en otros países, el del buró de crédito nacional.",
      "Revisa cada línea: ¿reconoces todos los préstamos, tarjetas y contratos?",
      "Si algo no es tuyo, reclama de inmediato ante la entidad y denúncialo.",
    ],
    subtasks: [
      "Busca la página oficial del informe de crédito de tu país (en España: «informe CIRBE Banco de España»).",
      "Solicita el informe con tu documento de identidad o tu certificado digital.",
      "Revisa el informe línea por línea y marca todo lo que no reconozcas.",
      "Si aparece algo desconocido: reclama ante la entidad que lo declaró y presenta una denuncia.",
      "Pon un recordatorio anual en tu calendario para volver a pedirlo.",
    ],
    learn: [
      { q: "¿Qué es un informe de crédito?", a: "Una lista de los préstamos, tarjetas y deudas que figuran a tu nombre. Los bancos la consultan antes de darte crédito." },
      { q: "¿Cuesta dinero?", a: "No. Tienes derecho a consultarlo gratis. Desconfía de las páginas que cobran por pedirlo en tu nombre." },
    ],
  },
  'scam-rules': {
    title: 'Fija reglas personales para mover dinero',
    time: '~15 minutos',
    why: 'Las estafas de inversión no fuerzan la entrada: te convencen de que envíes tú mismo el dinero, muchas veces tras días de conversación amistosa. Unas pocas reglas fijadas de antemano (nunca con prisa, verificar siempre por un segundo canal) bloquean toda la categoría, porque cualquier versión de la estafa necesita que te las saltes.',
    steps: [
      'Adopta una regla de 24 horas para cualquier inversión inesperada o transferencia urgente.',
      'Verifica a todo beneficiario nuevo por un segundo canal de confianza.',
      'Decide de antemano que nunca instalarás software de acceso remoto para «soporte técnico».',
    ],
    subtasks: [
      'Escribe tu regla: ninguna inversión ni transferencia se decide el mismo día en que se propone.',
      'Escribe tu regla de verificación: todo destinatario nuevo se confirma por un canal de confianza distinto (aplicación oficial, número conocido, en persona).',
      'Cuéntale tus reglas a otra persona para que pueda ayudarte a cumplirlas.',
      'Borra o denuncia, como práctica, un mensaje de inversión sospechoso que hayas recibido.',
      'Guarda en marcadores los sitios oficiales de tu banco y tu broker y entra en ellos solo por los marcadores a partir de ahora.',
    ],
  },
  'device-backup': {
    title: 'Haz una copia de seguridad de tu teléfono y tu computadora',
    time: '~45 minutos',
    need: 'Tu teléfono y tu computadora. Un disco externo ayuda si haces la copia de la computadora en casa.',
    toolsTitle: 'Opciones de copia de seguridad integradas',
    learn: [
      {
        q: '¿La sincronización en la nube no es lo mismo que una copia de seguridad?',
        a: 'No. La sincronización refleja cada cambio, incluidos los borrados y los daños de un ransomware. Una copia de seguridad conserva copias antiguas a las que puedes volver.',
      },
      {
        q: '¿Cuánto almacenamiento necesito?',
        a: 'Mira cuánto ocupan tu teléfono y tu computadora (Ajustes o Configuración → Almacenamiento). Los planes gratuitos en la nube son pequeños, así que mucha gente necesita un plan de pago barato o un disco externo.',
      },
    ],
    builtIn: [
      { name: 'Copia en iCloud (iPhone)', note: 'Ajustes (o Configuración) → [tu nombre] → iCloud → Copia en iCloud (iCloud Backup). El almacenamiento gratuito es pequeño, así que quizá necesites un plan de pago barato.', tags: ['Integrado'] },
      { name: 'Copia de seguridad de Google (Android)', note: 'Ajustes (o Configuración) → Google → Copia de seguridad. Incluye aplicaciones, ajustes y mensajes. Para las fotos, comprueba también que la copia de Google Fotos esté activada.', tags: ['Integrado'] },
      { name: 'Time Machine (Mac)', note: 'Conecta un disco externo y sigue la indicación en Ajustes del Sistema (o Configuración del Sistema) → General → Time Machine.', tags: ['Integrado'] },
      { name: 'Historial de archivos / OneDrive (Windows)', note: 'Busca «Historial de archivos» o «Copia de seguridad de OneDrive» en Configuración y actívala.', tags: ['Integrado'] },
    ],
    why: 'Los teléfonos se pierden, se roban y se estropean; el ransomware bloquea computadoras familiares todos los días. Una copia de seguridad automática convierte un desastre en una tarde de restauración. Es la versión sin criptomonedas de la copia de la frase semilla: aburrida, barata y lo que más gente lamenta no haber hecho.',
    steps: [
      'Activa la copia de seguridad automática en la nube de tu teléfono (iCloud o Google One).',
      'Activa la copia de seguridad automática de tu computadora (Time Machine, Historial de archivos o una unidad en la nube).',
      'Comprueba que se incluyen las fotos, los documentos y las exportaciones del gestor de contraseñas.',
    ],
    subtasks: [
      'En tu teléfono: abre los ajustes de copia de seguridad y confirma que la copia automática está ACTIVADA.',
      'Mira la fecha de la última copia correcta: si es antigua o no existe, haz una ahora.',
      'En tu computadora: activa la copia de seguridad integrada (Time Machine en Mac, Historial de archivos o OneDrive en Windows).',
      'Confirma que tu carpeta más importante (fotos, documentos) está dentro de la copia y no fuera.',
      'Anota dónde está la copia y cómo la restaurarías.',
    ],
  },
  'money-inheritance': {
    title: 'Deja por escrito cómo se encuentra tu dinero',
    time: 'cerca de una hora',
    need: 'Un documento en blanco o una hoja de papel, y una persona de confianza en mente.',
    warning:
      'No pongas nunca contraseñas, PIN ni números de cuenta completos en esta carta. Solo dice qué existe y a quién llamar.',
    learn: [
      {
        q: '¿Es seguro escribir esto?',
        a: 'Sí, porque la carta no contiene secretos: solo los nombres de las entidades, dónde están los extractos y quién debe actuar. Quien la encuentre no puede entrar en nada.',
      },
      {
        q: '¿Dónde debe guardarse la carta?',
        a: 'En un lugar al que tu persona de confianza pueda acceder cuando te pase algo: con un abogado, en una caja fuerte en casa o sellada con un albacea de confianza. Dile que existe.',
      },
    ],
    why: 'Sin un mapa, tus herederos reciben una búsqueda del tesoro: cuentas desconocidas, accesos desconocidos, asesores desconocidos. Una carta en lenguaje sencillo que enumere qué existe y a quién llamar, sin contraseñas, es lo que convierte las cuentas en una herencia.',
    steps: [
      'Haz una lista de cada cuenta de banco, broker y jubilación, solo con el nombre de la entidad.',
      'Nombra a tu persona de confianza e indica dónde está la carta (abogado, caja fuerte, sobre sellado).',
      'No pongas nunca contraseñas, PIN ni números de cuenta completos en la carta.',
    ],
    subtasks: [
      'Abre un documento en blanco y enumera cada entidad financiera por su nombre (sin accesos ni números).',
      'Anota más o menos dónde se encontrarían los extractos o la recuperación del acceso.',
      'Nombra a la persona que debe actuar y a otra de respaldo.',
      'Decide el mecanismo: carta sellada con un abogado, caja fuerte en casa o albacea de confianza.',
      'Guarda la carta donde se vaya a encontrar y dile a esa persona que existe.',
      'Pon en tu calendario un recordatorio anual para actualizarla.',
      'Abre tu gestor de contraseñas y configura un acceso de emergencia o un contacto de legado para la persona que elegiste.',
      'En tu teléfono, añade un contacto de Legado Digital (iPhone) o el Inactive Account Manager (Google) si está disponible.',
    ],
  },
  'get-hww': {
    title: 'Pasa tus ahorros en criptomonedas a una cartera de hardware',
    time: 'una tarde, más el envío',
    need: 'Una tarde, papel y bolígrafo para tus palabras de recuperación, y un lugar seguro donde guardar ese papel.',
    learn: [
      {
        q: '¿Qué es una cartera de hardware?',
        a: 'Un pequeño dispositivo aparte, del tamaño de una memoria USB, que guarda las claves secretas de tus criptomonedas. Como no es un teléfono ni una computadora, un virus no puede llegar a ellas. También se llama cartera fría (cold wallet).',
      },
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
      {
        q: '¿Por qué comprar solo al fabricante?',
        a: 'No se puede confiar en un dispositivo que alguien abrió o cambió de camino a ti. Comprar directamente a la empresa que lo fabrica evita ese problema.',
      },
    ],
    why: 'En un teléfono, una computadora o un exchange, tus criptomonedas están tan seguras como ese dispositivo o esa empresa, y no más. Una cartera de hardware guarda las claves secretas dentro de un dispositivo aparte al que un virus no puede llegar, aunque tu computadora esté infectada. Es la mejora de seguridad más grande para las criptomonedas que guardas tú.',
    steps: [
      'Cómprala en el sitio web del propio fabricante. Nunca en una tienda en línea de terceros ni a un revendedor.',
      'Configúrala tú como dispositivo nuevo, con palabras de recuperación totalmente nuevas. Nunca restaures en ella tus palabras antiguas. Si llega con las palabras ya puestas, otra persona las conoce: devuélvela.',
      'Envía primero una pequeña cantidad de prueba y luego el resto.',
      'Deja solo dinero para gastar en las aplicaciones de tu teléfono o computadora.',
    ],
    subtasks: [
      'Elige un dispositivo de la lista de arriba y pídelo en el sitio web del propio fabricante. Ni en Amazon, ni en eBay, ni a un revendedor.',
      'Cuando llegue la caja: comprueba que nadie ha abierto el embalaje.',
      'Conéctala y sigue los pasos de configuración de la pantalla. Elige «crear cartera nueva», no «restaurar».',
      'Si en la caja viene una hoja con palabras de recuperación ya escritas: detente. Otra persona las conoce. Devuelve el dispositivo.',
      'Durante la configuración, el dispositivo te muestra tus palabras de recuperación. Escríbelas a mano en papel. No las fotografíes ni las teclees nunca.',
      'Instala la aplicación del fabricante en tu computadora o teléfono.',
      'Envía una pequeña cantidad de prueba (por ejemplo, 20 USD) a la cartera nueva y comprueba que llega.',
      'Pasa el resto de tus ahorros. Conserva la cartera antigua y sus palabras de recuperación hasta que todo haya llegado bien, y después borra todas las copias digitales de las palabras antiguas.',
    ],
    toolsTitle: "Elige una cartera de hardware",
    tools: [
      { tags: ["Código abierto", "Muchas monedas"], note: "De código abierto y pensada para principiantes, con pasos claros en su propia pantalla. Una buena primera opción." },
      { tags: ["Código abierto", "Muchas monedas"], note: "De código abierto, fabricada en Suiza y muy fácil de configurar. También se vende en versión solo Bitcoin." },
      { tags: ["Código abierto", "Solo Bitcoin"], note: "De código abierto y una de las opciones buenas más baratas. Solo para Bitcoin." },
      { tags: ["Código abierto", "Solo Bitcoin"], note: "De código abierto, solo para Bitcoin. Funciona sin cable: se comunica con tu teléfono mediante códigos QR." },
    ],
    warning:
      'La regla de oro desde el primer día: nunca teclees tus palabras de recuperación en un teléfono, una computadora ni un sitio web. Ni para el soporte, ni para una actualización, ni para «verificar» tu cartera. Quien te las pida es un ladrón.',
  },
  'verify-device-screen': {
    title: 'Comprueba la dirección en la pantalla de tu cartera de hardware',
    time: '~10 minutos',
    learn: [
      {
        q: '¿Qué es una dirección?',
        a: 'El código largo de letras y números que indica adónde van las criptomonedas, como un número de cuenta. Si está mal, las criptomonedas le llegan a otra persona y no hay forma de recuperarlas.',
      },
      {
        q: '¿Por qué comprobarla en el dispositivo y no en mi computadora?',
        a: 'Un virus puede cambiar lo que te muestra tu computadora o tu teléfono. No puede cambiar la pequeña pantalla de la cartera de hardware, así que esa es la pantalla de la que te puedes fiar.',
      },
    ],
    why: 'Algunos virus cambian sin que lo notes la dirección que copiaste por la de un ladrón, y tu computadora muestra la falsa como si nada. La pantalla de la propia cartera de hardware muestra adónde irán de verdad las criptomonedas. Comprobarla ahí frena este tipo de robo.',
    steps: [
      'Al recibir: haz que la cartera muestre la dirección en el dispositivo y compárala con la de la aplicación.',
      'Al enviar: lee la dirección completa y la cantidad en la pantalla del dispositivo antes de aprobar.',
      'Si le envías a alguien por primera vez, manda antes una pequeña cantidad de prueba.',
    ],
    subtasks: [
      'Abre tu aplicación de cartera y elige «recibir».',
      'Busca el botón que dice algo como «mostrar en el dispositivo» o «verificar en el dispositivo».',
      'Compara la dirección de la pantalla de la cartera de hardware con la de la aplicación, carácter por carácter (como mínimo los 6 primeros y los 6 últimos).',
      'Hazlo una vez ahora, como práctica, para saber dónde está el botón.',
      'A partir de ahora, al enviar: lee siempre la dirección COMPLETA y la cantidad en la pantalla del dispositivo antes de pulsar aprobar.',
      'Con cualquier persona a la que no le hayas enviado antes: manda primero una pequeña cantidad de prueba y espera a que llegue antes de enviar más.',
    ],
  },
  'backup-fix': {
    title: 'Haz una copia segura de tus palabras de recuperación',
    time: '~45 minutos',
    learn: [
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
      {
        q: '¿Por qué no una foto, una nota o mi gestor de contraseñas?',
        a: 'A todo lo que está en un teléfono, una computadora o una cuenta en internet puede llegar un virus o alguien que entre en esa cuenta. El papel y el metal no se pueden hackear.',
      },
    ],
    why: 'El fuego, el agua y la simple pérdida destruyen más criptomonedas de las que roban los hackers: no hace falta ningún ladrón. Y una copia en el teléfono, en la nube o en un gestor de contraseñas te la pueden robar sin que te des cuenta. Una sola copia limpia en papel, guardada en un lugar seguro, resuelve las dos cosas.',
    steps: [
      'Si hay una copia en una foto, una nota, en la nube o en un gestor de contraseñas: primero haz una copia en papel y después borra todas las digitales.',
      'Escribe las palabras a mano, con letra clara y en el orden correcto. Compruébalas con la pantalla de tu cartera.',
      'Guarda el papel en un lugar seguro y lejos de la propia cartera, por ejemplo en una caja fuerte o en casa de una persona de confianza.',
      'Nunca guardes las palabras en nada que se conecte a internet.',
    ],
    subtasks: [
      'Busca un momento y un lugar privados. Sin cámaras y sin ninguna pantalla de cara a una ventana.',
      'Toma tu cartera (la aplicación o la cartera de hardware) y una hoja de papel en blanco.',
      'En los ajustes de la cartera, busca «copia de seguridad», «frase de recuperación» o «frase semilla» y ábrelo.',
      'Escribe las palabras a mano, numeradas del 1 al 12 o del 1 al 24, en orden.',
      'Compara tu papel con la pantalla, palabra por palabra. Luego compruébalo una vez más.',
      'Guarda el papel en un lugar seguro y lejos de la cartera: otra habitación, una caja fuerte o con alguien de confianza.',
      'Si alguna vez tuviste una copia digital: borra las fotos, las notas y los archivos en la nube, y vacía también la papelera.',
    ],
    warning:
      'Cualquiera que vea estas palabras puede llevarse tus criptomonedas. Trabaja en privado y guárdalo todo en cuanto termines. Las palabras van solo en papel o en metal. Nunca las teclees en un dispositivo ni en un sitio web: ninguna empresa de verdad te las pedirá jamás.',
  },
  'wallet-migrate': {
    title: 'Pasa tus criptomonedas a una cartera nueva con palabras de recuperación nuevas',
    time: 'cerca de una hora',
    need: 'Papel y bolígrafo, tu cartera actual y un segundo dispositivo para configurarlo como la cartera nueva.',
    learn: [
      {
        q: '¿Por qué no puedo simplemente cambiar una contraseña?',
        a: 'Una cartera no tiene una contraseña que se pueda cambiar. Las palabras de recuperación son la llave misma. Si otra persona pudo haberlas visto, la única salida segura es una cartera nueva con palabras nuevas.',
      },
      {
        q: '¿Por qué no restaurar mis palabras antiguas en la cartera nueva?',
        a: 'Restaurar reconstruye la misma cartera con la misma llave. Quien tenga tus palabras antiguas seguiría teniendo acceso total.',
      },
    ],
    why: 'Unas palabras de recuperación que se teclearon en un teléfono o una computadora, o que existen como foto o archivo, pueden haber sido copiadas ya por un virus o por alguien que entró en esa cuenta. No puedes comprobar si pasó. Una cartera nueva, con palabras que nunca tocaron una pantalla, resuelve la duda.',
    steps: [
      'Configura una cartera nueva que genere palabras de recuperación totalmente nuevas. Nunca restaures las antiguas.',
      'Escribe las palabras nuevas solo en papel. Ni foto ni archivo.',
      'Envía una pequeña cantidad de prueba de la cartera antigua a la nueva y luego el resto.',
      'Conserva las palabras de recuperación antiguas hasta que todas tus criptomonedas hayan llegado bien. Después borra todas las copias digitales de las palabras antiguas.',
    ],
    subtasks: [
      'Consigue una segunda cartera de hardware para que sea la cartera nueva. Si solo tienes un dispositivo: pide prestado o compra otro, o deja un tiempo las criptomonedas en una cuenta de exchange que ya tengas, restablece el dispositivo como cartera nueva y envíalas de vuelta.',
      'Elige «crear cartera nueva». Nunca «restaurar», y nunca introduzcas las palabras antiguas.',
      'Escribe a mano en papel las nuevas palabras de recuperación. No las fotografíes ni las teclees.',
      'Haz que la cartera nueva muestre una dirección de recepción en su propia pantalla.',
      'Envía una pequeña cantidad de prueba desde la cartera antigua y espera a que llegue.',
      'Pasa el resto y comprueba que ha llegado todo.',
      'Conserva las palabras de recuperación antiguas hasta que todas tus criptomonedas hayan llegado bien.',
      'Después borra todas las fotos, archivos, notas y entradas del gestor de contraseñas que contengan las palabras antiguas, y vacía la papelera.',
    ],
    warning:
      'Genera palabras de recuperación totalmente nuevas. Nunca restaures las antiguas en la cartera nueva. Conserva las palabras antiguas hasta que todas tus criptomonedas hayan llegado bien.',
  },
  'seed-compromised': {
    title: 'Pasa tus criptomonedas a una cartera nueva ahora',
    time: '~30 minutos',
    need: 'Tu teléfono o computadora, papel y bolígrafo, y la cartera que guarda tus criptomonedas.',
    learn: [
      {
        q: '¿Por qué no puedo simplemente cambiar una contraseña?',
        a: 'Una cartera no tiene una contraseña que se pueda cambiar. Las palabras de recuperación son la llave misma. Si otra persona pudo haberlas visto, la única salida segura es una cartera nueva con palabras nuevas.',
      },
      {
        q: '¿Por qué no restaurar mis palabras antiguas en la cartera nueva?',
        a: 'Restaurar reconstruye la misma cartera con la misma llave. Quien tenga tus palabras antiguas seguiría teniendo acceso total.',
      },
    ],
    why: 'Unas palabras de recuperación que se teclearon en un sitio web, un formulario o un chat, o que se le dieron a otra persona, ya no son secretas. Quien las tenga puede llevárselo todo en cualquier momento, y no hay forma de recuperarlo. La única solución es una cartera nueva con palabras nuevas.',
    steps: [
      'Crea hoy mismo una cartera totalmente nueva. De momento vale una aplicación de cartera nueva.',
      'Deja que genere palabras de recuperación totalmente nuevas. Nunca restaures las antiguas.',
      'Escribe las palabras nuevas en papel. Ni foto, ni archivo, ni mensaje.',
      'Envía todo de la cartera antigua a la nueva: primero una pequeña prueba y luego el resto.',
      'Conserva las palabras de recuperación antiguas hasta que todas tus criptomonedas hayan llegado bien. Después, no vuelvas a usar nunca la cartera antigua.',
    ],
    subtasks: [
      'Instala una aplicación de cartera conocida desde la tienda oficial de aplicaciones, o usa una segunda cartera de hardware si ya tienes una.',
      'Elige «crear cartera nueva». Nunca «restaurar» ni «importar», y nunca teclees las palabras antiguas.',
      'Escribe a mano en papel las nuevas palabras de recuperación y compruébalas una vez.',
      'En la cartera nueva, elige «recibir» y copia la dirección.',
      'Desde la cartera antigua, envía una pequeña cantidad de prueba a esa dirección y espera a que llegue.',
      'Envía el resto, moneda por moneda, y comprueba que ha llegado cada una.',
      'Conserva las palabras de recuperación antiguas hasta que todo haya llegado bien. Después deja de usar la cartera antigua para siempre.',
      'Borra todas las fotos, notas o mensajes que contengan las palabras antiguas.',
    ],
    warning:
      'No esperes a que llegue una cartera de hardware. Usa hoy una aplicación de cartera nueva y vuelve a pasarlo todo más adelante. Nunca restaures tus palabras antiguas en la cartera nueva: eso copiaría el problema.',
  },
  'test-recovery': {
    title: 'Comprueba que tus palabras de recuperación funcionan de verdad',
    time: 'cerca de una hora',
    learn: [
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
      {
        q: '¿Qué significa «restaurar»?',
        a: 'Introducir tus palabras de recuperación en una cartera vacía para que se convierta en una copia de la anterior. Es lo que harías si perdieras tu dispositivo, así que vale la pena practicarlo una vez mientras todo va bien.',
      },
    ],
    why: 'Una copia de seguridad que nunca has probado es una esperanza, no una copia. Una palabra que falta, una letra que no se entiende o un orden equivocado solo se descubren cuando intentas usarla. Probarla una vez, mientras todo va bien, te saca de dudas.',
    steps: [
      'Consigue una segunda cartera de hardware o restablece una que te sobre.',
      'Restáurala usando solo tus palabras de recuperación escritas. No copies nada de tu dispositivo principal.',
      'Comprueba que muestra la misma dirección de recepción que tu cartera principal y luego restablece el segundo dispositivo.',
    ],
    subtasks: [
      'Consigue una segunda cartera de hardware: pide una prestada, compra un modelo barato o planea restablecer la principal y restaurarla después.',
      'Empieza su configuración y elige «restaurar cartera» o «recuperar cartera».',
      'Introduce tus palabras solo desde la copia en PAPEL, con los botones o la pantalla del propio dispositivo.',
      'Cuando termine: haz que muestre una dirección de recepción.',
      'Compara esa dirección con una de tu cartera principal. Tienen que ser exactamente iguales.',
      'Cuando todo haya coincidido, vuelve a restablecer el dispositivo de prueba.',
    ],
    warning: 'Nunca teclees tus palabras de recuperación en una aplicación del teléfono, un programa de la computadora ni un sitio web para «probarlas». Solo en una cartera de hardware.',
  },
  'metal-backup': {
    title: 'Pasa tus palabras de recuperación a metal',
    time: '~30 minutos, más el envío',
    learn: [
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
    ],
    why: 'El papel no sobrevive a un incendio ni a una inundación en casa. Las palabras estampadas o grabadas en acero, sí. Si la cantidad es importante para ti, esto elimina una de las formas más probables de perderlo todo.',
    steps: [
      'Compra una placa de acero o un kit para estampar letras a un vendedor de confianza.',
      'Copia las palabras en el metal y comprueba cada letra.',
      'Guárdala donde sobreviviría a un incendio que el papel no aguantaría.',
    ],
    subtasks: [
      'Pide una copia de seguridad de acero (mira la lista de arriba) o un kit para estampar letras en una ferretería.',
      'Cuando llegue: despeja una mesa, enciende una buena luz y pon delante tus palabras de recuperación escritas a mano.',
      'Estampa o graba las palabras una a una. Ve despacio: los errores en el metal son difíciles de arreglar.',
      'Comprueba cada letra con tu copia escrita a mano.',
      'Guarda la placa donde no llegaría un incendio en casa, y lejos de la propia cartera.',
    ],
    tools: [{}, {}],
  },
  'split-hot-cold': {
    title: 'Guarda el dinero para gastar y los ahorros en carteras separadas',
    time: 'cerca de una hora',
    learn: [
      {
        q: '¿Qué es una cartera caliente?',
        a: 'Una aplicación de cartera en tu teléfono o computadora, como MetaMask o Trust Wallet; en inglés, hot wallet. Es cómoda para cantidades pequeñas, pero vive en un dispositivo que está conectado a internet todo el día, así que un virus o una aplicación falsa pueden vaciarla.',
      },
      {
        q: '¿Qué es una cartera de hardware?',
        a: 'Un pequeño dispositivo aparte, del tamaño de una memoria USB, que guarda las claves secretas de tus criptomonedas. Como no es un teléfono ni una computadora, un virus no puede llegar a ellas. También se llama cartera fría (cold wallet).',
      },
    ],
    why: 'Trata las criptomonedas como el efectivo: un poco en la aplicación de cartera de tu teléfono para el día a día y el resto en una cartera de hardware. Así, un virus, un teléfono robado o un error solo pueden llegar a la cantidad pequeña.',
    steps: [
      'Ten menos de unos 1.000 USD, o lo que llevarías en efectivo, en la aplicación de cartera de tu teléfono.',
      'Todo lo demás va a la cartera de hardware.',
      'Recarga la aplicación cuando se quede corta, en lugar de tener más dinero ahí.',
    ],
    subtasks: [
      'Decide tu cantidad «de efectivo»: una suma que podrías perder sin que te duela (por ejemplo, menos de 1.000 USD).',
      'Configura, o conserva, una sola aplicación de cartera en tu teléfono, solo para los gastos del día a día.',
      'Haz que tu cartera de hardware muestre una dirección de recepción.',
      'Envía a esa dirección todo lo que supere tu cantidad de efectivo.',
      'Comprueba en la cartera de hardware que ha llegado antes de darlo por terminado.',
      'A partir de ahora, recarga la aplicación cuando se quede corta en lugar de guardar ahorros ahí.',
    ],
  },
  passphrase: {
    title: 'Añade una frase de contraseña a tu cartera de hardware',
    time: 'cerca de una hora',
    learn: [
      {
        q: '¿Qué es una frase de contraseña?',
        a: 'Un secreto extra que eliges tú y que se suma a tus palabras de recuperación. A veces se la llama «la palabra 25». No es tu PIN ni la contraseña de una aplicación. Quien encuentre tus palabras de recuperación sigue sin conseguir nada si no la tiene.',
      },
      {
        q: '¿Qué es una cartera oculta?',
        a: 'Cada frase de contraseña abre su propia cartera, separada de las demás. Sin la frase de contraseña, nadie puede ver que esa cartera existe.',
      },
      {
        q: '¿Qué son las palabras de recuperación?',
        a: 'Las 12 a 24 palabras que tu cartera te mostró cuando la configuraste, también llamadas frase semilla. Son la llave maestra: con ellas, cualquiera puede reconstruir tu cartera en otro dispositivo y llevárselo todo. Sin ellas, si el dispositivo se pierde o se rompe, las criptomonedas se pierden.',
      },
    ],
    why: 'Con una frase de contraseña, tus palabras de recuperación ya no bastan por sí solas: un ladrón que encuentre tu copia en papel sigue sin poder llegar a las criptomonedas. También te protege si el fabricante del dispositivo cometió algún error al crear tus palabras de recuperación.',
    steps: [
      'Activa la función de frase de contraseña en la cartera de hardware. Teclea la frase en el propio dispositivo, nunca en la computadora.',
      'Elige algo largo que no vayas a olvidar nunca.',
      'Antes de mover criptomonedas, comprueba que las palabras de recuperación más la frase de contraseña devuelven la misma cartera.',
      'Guárdate una pista en un lugar distinto del de tus palabras de recuperación. Nunca juntas.',
    ],
    subtasks: [
      'En los ajustes de tu cartera de hardware, busca «frase de contraseña» o «passphrase» (a veces llamada «palabra 25») y actívala.',
      'Piensa en una frase larga: cuatro o más palabras sin relación entre sí funcionan bien. Tiene que ser algo que no vayas a olvidar nunca.',
      'Practica teclearla EN EL PROPIO DISPOSITIVO, nunca en el teclado de una computadora.',
      'Aprende cómo abre tu aplicación de cartera la cartera oculta (normalmente te pide la frase de contraseña después de conectar el dispositivo).',
      'Escribe una PISTA que solo tenga sentido para ti. Guárdala en un lugar distinto del de tus palabras de recuperación.',
      'Antes de mover dinero de verdad, haz una prueba: restablece un dispositivo, introduce las palabras de recuperación más la frase de contraseña y comprueba que las direcciones coinciden.',
    ],
    warning: 'Si olvidas la frase de contraseña, las criptomonedas se pierden para siempre. Nadie puede restablecerla por ti. Si crees que podrías olvidarla, no uses esto.',
  },
}
