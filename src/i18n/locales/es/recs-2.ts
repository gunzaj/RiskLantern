import type { RecText } from '../../content'

export const recs2: Record<string, RecText> = {
  'money-mfa': {
    title: 'Protege tus cuentas de dinero con autenticación multifactor mediante aplicación',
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
    title: 'Congela tus historiales de crédito',
    time: '~20 minutos',
    need: 'Algunos datos personales (nombre, dirección, número de identificación) y tu gestor de contraseñas abierto para guardar cada PIN.',
    learn: [
      {
        q: '¿Qué es un congelamiento de crédito?',
        a: 'Impide que nadie, tú incluido, abra crédito nuevo a tu nombre hasta que lo levantes. Levantarlo lleva minutos y es lo que harás cuando más adelante pidas un préstamo.',
      },
      {
        q: '¿Un congelamiento daña mi puntuación de crédito?',
        a: 'No. Un congelamiento no cambia tu puntuación ni tus cuentas existentes. Solo impide que nuevos prestamistas consulten tu historial.',
      },
    ],
    why: 'Un congelamiento cierra la puerta por la que entran los ladrones de identidad: nadie puede abrir crédito a tu nombre mientras esté congelado, tú tampoco, hasta que lo levantas temporalmente, lo cual lleva minutos. Es gratis, reversible y la mejor defensa que hay contra el fraude con cuentas nuevas.',
    steps: [
      'Congela tu historial en cada una de las principales agencias (Equifax, Experian, TransUnion, más sus equivalentes nacionales).',
      'Guarda cada PIN o acceso de cuenta en tu gestor de contraseñas.',
      'Añade una alerta de fraude gratuita o un aviso de monitoreo de crédito donde se ofrezca.',
    ],
    subtasks: [
      'Busca la página oficial de congelamiento de cada agencia de crédito de tu país.',
      'Solicita el congelamiento en cada una y comprueba que recibes una confirmación.',
      'Guarda cada PIN o acceso en tu gestor de contraseñas.',
      'Comprueba si tu banco ofrece monitoreo de crédito gratuito y actívalo.',
      'Anota cómo levantar temporalmente un congelamiento para la próxima vez que pidas crédito.',
    ],
    tools: [{}, {}, {}],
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
    ],
  },
  'get-hww': {
    title: 'Pasa tus ahorros a una cartera de hardware',
    time: 'una tarde, más el envío',
    need: 'Una tarde, papel y bolígrafo para las palabras de recuperación, y un lugar seguro donde guardarlas.',
    learn: [
      {
        q: '¿Qué es una cartera de hardware?',
        a: 'Un pequeño dispositivo dedicado que guarda las claves de tus criptomonedas y firma las transacciones él mismo, de modo que las claves nunca tocan tu computadora ni tu teléfono.',
      },
      {
        q: '¿Por qué comprar solo al fabricante?',
        a: 'No se puede confiar en un dispositivo que fue abierto o manipulado de camino a ti. Comprar directamente al fabricante evita ese riesgo.',
      },
    ],
    why: 'Una cartera de hardware guarda tus claves dentro de un dispositivo dedicado que nunca las expone a tu computadora, aunque esté infectada. Es la mejora más grande en la seguridad de la custodia propia.',
    steps: [
      'Compra directamente en el sitio oficial del fabricante. Nunca en mercados en línea ni a revendedores.',
      'Inicialízala tú mismo; si viene con una frase semilla ya impresa, considera que el dispositivo está comprometido.',
      'Envía primero una pequeña cantidad de prueba y luego el resto.',
      'Deja solo dinero para gastar en carteras calientes/aplicaciones.',
    ],
    subtasks: [
      'Elige un dispositivo de las herramientas de arriba y pídelo en el sitio web del propio fabricante. No en Amazon, ni en eBay, ni a un revendedor.',
      'Cuando llegue la caja: comprueba que el embalaje no parece manipulado.',
      'Conéctalo a tu computadora y sigue su asistente de configuración. Inicialízalo como un dispositivo NUEVO.',
      'Si encuentras dentro de la caja una hoja de recuperación ya rellenada: detente, el dispositivo está comprometido. Devuélvelo.',
      'Escribe a mano las palabras de recuperación en papel durante la configuración. No las fotografíes ni las teclees nunca.',
      'Configura la aplicación de la cartera en tu computadora o teléfono.',
      'Envía una pequeña cantidad de prueba (por ejemplo, 20 USD) a una dirección de la cartera nueva y confirma que llega.',
      'Pasa el resto de tus ahorros. Deja solo dinero para gastar en las aplicaciones del teléfono o del escritorio.',
    ],
    tools: [{}, {}, {}, {}],
    warning:
      'La regla de oro desde el primer día: las palabras de recuperación no se teclean nunca en ningún teléfono, computadora ni sitio web. Ni para el soporte, ni para una actualización, ni para una página de «validación»: quien te las pida es un atacante. Cada palabra que tecleas en un dispositivo es una palabra que el malware puede copiar.',
  },
  'verify-device-screen': {
    title: 'Verifica las direcciones de recepción en la pantalla del dispositivo',
    time: '~10 minutos',
    why: 'Los secuestradores del portapapeles cambian en silencio las direcciones copiadas; una computadora infectada puede mostrar una falsa. La pantalla de la cartera de hardware muestra lo que realmente se va a firmar, así que comprobarlo allí cierra toda la clase de robos por cambio de dirección.',
    steps: [
      'Al recibir: usa la función «mostrar la dirección en el dispositivo» de la cartera y compárala.',
      'Al enviar: confirma el importe completo y la dirección en la pantalla del dispositivo antes de aprobar.',
      'Envía primero una pequeña transacción de prueba a las direcciones nuevas.',
    ],
    subtasks: [
      'Abre la aplicación de tu cartera e inicia una acción de «recibir».',
      'Busca el botón que dice algo como «mostrar la dirección en el dispositivo» o «verificar en el dispositivo».',
      'Compara la dirección de la pantalla de la cartera de hardware con la de la aplicación, carácter por carácter (comprueba como mínimo los 6 primeros y los 6 últimos).',
      'Hazlo una vez como práctica para saber dónde está el botón.',
      'A partir de ahora, al enviar: lee siempre la dirección COMPLETA y el importe en la pantalla del dispositivo antes de aprobar.',
      'Con cualquier destinatario nuevo: envía primero una pequeña cantidad de prueba y confirma que llega antes de enviar más.',
    ],
  },
  'backup-fix': {
    title: 'Arregla la situación de la copia de seguridad de tu frase semilla',
    time: '~45 minutos',
    why: 'No hace falta ningún atacante: el fuego, las inundaciones y la simple pérdida destruyen para siempre más bitcoin del que roban los hackers. Y una copia digital (foto, nota en la nube) es a la vez un riesgo de hackeo y de robo en casa. Tiene que desaparecer.',
    steps: [
      'Si tu copia es digital: crea ahora una copia sin conexión como es debido y después borra de forma segura todas las copias digitales.',
      'Escribe las palabras a mano, con claridad y en orden. Compruébalas con la pantalla del dispositivo.',
      'Guarda una copia en un lugar seguro y separado de tu cartera (una caja fuerte, un lugar de confianza).',
      'No la guardes nunca en ningún sitio con acceso a internet.',
    ],
    subtasks: [
      'Busca un momento y un lugar privados. Sin cámaras, sin pantallas orientadas a las ventanas.',
      'Toma tu cartera de hardware y una hoja de papel en blanco (o una placa de metal).',
      'En los ajustes del dispositivo, inicia la visualización de la copia/palabras de recuperación.',
      'Escribe las palabras a mano, con claridad, numeradas del 1 al 12 o del 1 al 24, en orden.',
      'Compara tu papel con la pantalla del dispositivo palabra por palabra. Luego vuelve a comprobarlo.',
      'Guarda el papel en un lugar seguro y separado de la propia cartera (otra habitación, una caja fuerte o una persona de confianza).',
      'Si alguna vez tuviste una copia digital: borra las fotos, las notas y los archivos en la nube, y vacía también la papelera.',
    ],
    warning:
      'Hazlo con cuidado: quien vea esas palabras es dueño de los fondos. Trabaja en privado y guárdalo todo de inmediato. Y recuerda la regla de oro: las palabras van solo en papel o metal, nunca tecleadas en ningún dispositivo ni sitio web, y ningún servicio legítimo te las pedirá jamás.',
  },
  'test-recovery': {
    title: 'Haz un simulacro de recuperación antes de necesitarla',
    time: 'cerca de una hora',
    why: 'Una copia de seguridad que no puedes restaurar es un rumor. La única forma de saber que tus palabras están completas, legibles y correctas es restaurarlas una vez en un dispositivo borrado, mientras todo sigue bien.',
    steps: [
      'Consigue una segunda cartera de hardware barata (o borra una de repuesto).',
      'Restaura solo desde tu copia escrita. Sin copiar nada del dispositivo original.',
      'Confirma que las direcciones de recepción coinciden con las de tu cartera principal y luego vuelve a borrar el segundo dispositivo.',
    ],
    subtasks: [
      'Consigue una segunda cartera de hardware: pide una prestada, compra un modelo barato o planea borrar y restaurar después la principal.',
      'Inicia su asistente de configuración y elige «restaurar una cartera existente».',
      'Introduce tus palabras solo desde la copia en PAPEL, usando los botones/la pantalla del propio dispositivo.',
      'Cuando esté restaurada: genera una dirección de recepción en ella.',
      'Compara esa dirección con una de la configuración de tu cartera principal. Deben coincidir exactamente.',
      'Borra o restablece de nuevo el dispositivo de prueba cuando todo haya coincidido.',
    ],
    warning: 'No introduzcas nunca tu frase semilla en una cartera de software, una aplicación del teléfono ni un sitio web para «probarla».',
  },
  'metal-backup': {
    title: 'Mejora la copia de seguridad pasándola a metal',
    time: '~30 minutos, más el envío',
    why: 'El papel no sobrevive ni a un incendio ni a una inundación. Las placas de metal grabadas o estampadas, sí. Para cantidades importantes, esto convierte uno de los escenarios más probables de pérdida total en algo sin consecuencias.',
    steps: [
      'Compra un kit de estampado o una placa de acero ya hecha a un proveedor de confianza.',
      'Pasa las palabras al metal; verifícalas carácter por carácter.',
      'Guárdala donde el papel no habría sobrevivido al fuego.',
    ],
    subtasks: [
      'Pide un producto de copia en acero (herramientas de arriba) o un kit de estampado de letras en una ferretería.',
      'Cuando llegue: prepara un espacio de trabajo limpio, con buena luz y tu copia escrita a mano delante.',
      'Marca/estampa o graba las palabras una a una en el metal. Trabaja despacio; el metal no perdona.',
      'Verifica carácter por carácter con tu copia escrita a mano.',
      'Guarda la placa en un lugar al que no llegaría un incendio en casa, separada de la propia cartera.',
    ],
    tools: [{}, {}],
  },
  'split-hot-cold': {
    title: 'Separa el dinero para gastar de los ahorros',
    time: 'cerca de una hora',
    why: 'Lleva las criptomonedas como el efectivo: un poco en una cartera caliente para el uso diario y el resto detrás de una cartera de hardware. Así se limita lo que puede alcanzar cualquier ataque, o cualquier error.',
    steps: [
      'Mantén menos de ~1.000 USD (o lo que llevarías en efectivo) en una cartera en una aplicación del teléfono.',
      'Todo lo demás va a la cartera de hardware.',
      'Recarga de vez en cuando la cartera caliente en lugar de acumular fondos en ella.',
    ],
    subtasks: [
      'Decide tu cifra «de efectivo»: una cantidad que podrías perder sin que te duela (por ejemplo, menos de 1.000 USD).',
      'Configura o conserva una cartera en una aplicación del teléfono solo para el gasto diario.',
      'Genera una dirección de recepción desde tu cartera de hardware.',
      'Pasa todo lo que supere esa cantidad a la dirección de la cartera de hardware.',
      'Verifica que la transferencia llegó a la cartera de hardware antes de darla por terminada.',
      'A partir de ahora, recarga la cartera caliente cuando se quede corta en lugar de mantener fondos en ella.',
    ],
  },
  passphrase: {
    title: 'Añade una frase de contraseña («la palabra 25») a tu cartera',
    time: 'cerca de una hora',
    why: 'Una frase de contraseña crea carteras ocultas sobre tu frase semilla: quien tenga tus palabras de recuperación no tiene nada sin la frase. También te protege si alguna vez resulta que la generación de la semilla de un fabricante era débil. Introdúcela en el propio dispositivo.',
    steps: [
      'Activa la entrada de la frase de contraseña en la cartera de hardware (se teclea en el propio dispositivo, nunca en la computadora).',
      'Elige algo largo y memorable, porque es un secreto y no una contraseña que teclees a menudo.',
      'Comprueba que puedes restaurar la cartera oculta a partir de la semilla + la frase antes de mover fondos.',
      'Guarda una pista separada de la copia de seguridad. Nunca juntas.',
    ],
    subtasks: [
      'En los ajustes de tu cartera de hardware, busca y activa la «frase de contraseña» (a veces llamada «palabra 25»).',
      'Piensa en una frase larga: 4 o más palabras sin relación entre sí está bien. Debe ser algo que no vayas a olvidar jamás.',
      'Practica introducirla EN EL PROPIO DISPOSITIVO, nunca en el teclado de una computadora.',
      'Aprende cómo abre la aplicación de tu cartera la cartera oculta (normalmente: introduces la frase después de conectar).',
      'Escribe una PISTA que solo tenga sentido para ti. Guárdala en un lugar separado de la copia de tu frase semilla.',
      'Antes de mover fondos reales, haz un simulacro: restaura la semilla + la frase en un dispositivo borrado y comprueba que las direcciones coinciden.',
    ],
    warning: 'Si olvidas la frase de contraseña, los fondos se pierden para siempre. Si existe la posibilidad de que la olvides, esta no es tu herramienta.',
  },
}
