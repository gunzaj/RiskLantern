import type { RecText } from '../../content'

// Everyday tasks added for a general audience.
export const recs4: Record<string, RecText> = {
  'spot-scams': {
    title: "Aprende las tres señales de un mensaje de estafa",
    time: "~10 minutos",
    need: "Diez minutos tranquilos y tu teléfono.",
    why: "La mayoría de la gente pierde dinero por un mensaje que parecía real, no por un hacker. Casi todas las estafas muestran las mismas tres señales: te meten prisa, te piden un código, una contraseña o un pago, y son ellos quienes te contactan primero. Cuando las conoces, detectas la mayoría de las estafas en segundos.",
    steps: [
      "Aprende las tres señales: te meten prisa, te piden un secreto o dinero, y te contactaron ellos primero.",
      "Si un mensaje muestra una de ellas, para y contacta tú con la empresa desde su aplicación o con el número que figura en tu tarjeta.",
      "Nunca dictes ni escribas un código porque alguien te lo pida por teléfono o por chat.",
    ],
    subtasks: [
      "Repasa las tres señales: prisa, una petición de código o de dinero, y que te contactaron ellos primero.",
      "Abre tu correo o tus mensajes y busca uno que muestre al menos una señal. Bórralo o denúncialo.",
      "Guarda el teléfono real de tu banco en tus contactos, para no tener que fiarte nunca de un número que venga en un mensaje.",
      "Ponte una regla: nunca haces clic en un enlace para iniciar sesión. Abres la aplicación o escribes la dirección tú mismo.",
      "Explica las tres señales a un familiar. Es la mejor forma de recordarlas.",
    ],
    learn: [
      { q: "¿Y si el mensaje es de verdad de mi banco?", a: "Entonces no pierdes nada por comprobarlo. Cierra el mensaje y contacta con el banco desde su aplicación o con el número de tu tarjeta. A un banco de verdad nunca le molesta." },
      { q: "Ya saben mi nombre y mi dirección. ¿Eso lo hace real?", a: "No. Esos datos se filtran de sitios web continuamente y se compran por poco dinero. Que los sepan no demuestra nada." },
    ],
  },
  'messenger-lock': {
    title: "Pon un PIN a WhatsApp, Signal o Telegram",
    time: "~5 minutos",
    need: "Tu teléfono con la aplicación de mensajería abierta.",
    why: "Los delincuentes se quedan con cuentas de mensajería engañándote para que les pases un código de 6 dígitos, y luego piden dinero a tu familia y amigos en tu nombre. Un PIN dentro de la aplicación, llamado verificación en dos pasos, los detiene aunque consigan el código.",
    steps: [
      "Abre los ajustes de tu aplicación de mensajería y busca «Verificación en dos pasos» o «Bloqueo de registro».",
      "Elige un PIN que vayas a recordar y añade un correo de recuperación si te lo ofrece.",
      "Nunca pases un código que te llegue por SMS, te lo pida quien te lo pida.",
    ],
    subtasks: [
      "WhatsApp: Ajustes → Cuenta → Verificación en dos pasos → actívala y elige un PIN.",
      "Signal: Ajustes → Cuenta → activa el Bloqueo de registro. Telegram: Ajustes → Privacidad y seguridad → Verificación en dos pasos.",
      "Añade un correo de recuperación si la aplicación lo ofrece, para que un PIN olvidado no te deje fuera.",
      "Guarda el PIN en tu gestor de contraseñas o apúntalo en papel.",
      "Avisa a tu familia: si «tú» pides dinero alguna vez por mensaje, que te llamen primero.",
    ],
    learn: [
      { q: "¿Para qué querría alguien mi cuenta de chat?", a: "Para escribir a tus contactos haciéndose pasar por ti. «Hola mamá, he perdido el móvil, ¿me puedes enviar dinero?» funciona mucho mejor si llega desde tu cuenta real." },
    ],
  },
  'recovery-options': {
    title: "Comprueba cómo volverías a entrar en tu correo",
    time: "~15 minutos",
    need: "Tu acceso al correo, tu teléfono, y papel y bolígrafo.",
    why: "Perder el teléfono u olvidar la contraseña no debería costarte tu correo, porque desde tu correo se restablece todo lo demás. Además, los teléfonos y correos de recuperación antiguos son una puerta trasera: quien los tenga puede entrar.",
    steps: [
      "Abre los ajustes de seguridad de tu correo y mira el teléfono y el correo de recuperación.",
      "Quita lo que ya no uses y añade algo que sí uses.",
      "Imprime o apunta los códigos de respaldo y guárdalos en casa.",
    ],
    subtasks: [
      "Abre los ajustes de seguridad de tu proveedor de correo y busca «Recuperación» o «Formas de verificar tu identidad».",
      "Revisa el teléfono de recuperación. Quítalo si es antiguo y corrígelo si está mal.",
      "Revisa el correo de recuperación. Debe ser una cuenta que sigas usando y en la que puedas entrar.",
      "Crea códigos de respaldo si tu proveedor los ofrece y apúntalos en papel.",
      "Mira la lista de dispositivos con la sesión iniciada y cierra la sesión en los que no reconozcas.",
    ],
    learn: [
      { q: "¿Qué son los códigos de respaldo?", a: "Códigos de un solo uso que te permiten entrar si pierdes o se te rompe el teléfono. Cada uno sirve una vez, así que guarda la hoja en un lugar seguro de casa." },
    ],
  },
}
