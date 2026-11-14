import type { QuestionText } from '../../content'

export const questions: Record<string, QuestionText> = {
  pm: {
    title: '¿Cómo gestionas tus contraseñas?',
    options: {
      all: { label: 'Gestor de contraseñas en todo', hint: 'Bitwarden, 1Password, Llavero de iCloud…' },
      some: { label: 'Gestor de contraseñas solo en algunas cuentas' },
      none: { label: 'En mi cabeza / navegador / notas' },
    },
  },
  email_mfa: {
    title: '¿Qué protege tu correo principal además de la contraseña?',
    help: 'Tu bandeja de entrada es la llave maestra: quien la controla puede restablecer casi todo lo demás.',
    options: {
      none: { label: 'Nada, solo la contraseña' },
      sms: { label: 'Códigos por mensaje de texto (SMS)' },
      app: { label: 'Aplicación de autenticación', hint: 'Google Authenticator, Authy…' },
      key: { label: 'Llave de acceso o llave de seguridad', hint: 'Face ID, YubiKey…' },
    },
  },
  sms_money: {
    title: '¿Alguna cuenta de dinero depende de códigos por SMS?',
    help: 'Banco, exchange, broker. Cualquier sitio donde los mensajes de texto sean tu segundo factor o tu método de recuperación.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No' },
      unsure: { label: 'No lo sé' },
    },
  },
  updates: {
    title: '¿Tu teléfono y tu computadora instalan las actualizaciones automáticamente?',
    options: {
      yes: { label: 'Sí, automáticas' },
      no: { label: 'No, las pospongo' },
      unsure: { label: 'No lo sé' },
    },
  },
  device_backup: {
    title: 'Si tu teléfono dejara de funcionar mañana, ¿se salvarían tus fotos y archivos?',
    help: 'Copias de seguridad automáticas en la nube o en una computadora, no solo fotos guardadas en el propio dispositivo.',
    options: {
      yes: { label: 'Sí, con copia de seguridad automática' },
      partial: { label: 'Algunas cosas, no todas' },
      no: { label: 'Sin copia de seguridad' },
      unsure: { label: 'No lo sé' },
    },
  },
  past_incidents: {
    title: '¿Te ha pasado alguna vez algo de esto?',
    help: 'Los incidentes pasados son el mejor indicador de que habrá otro intento.',
    options: {
      phished: { label: 'Me hicieron phishing o me estafaron' },
      simswap: { label: 'Me hicieron un SIM swap en mi número de teléfono' },
      hacked: { label: 'Me robaron el control de una cuenta' },
      breach: { label: 'Mi correo u otros datos personales aparecieron en una filtración de datos' },
      stolen: { label: 'Me robaron un dispositivo o una cartera' },
      nothing: { label: 'No, nada parecido' },
    },
  },
  family: {
    title: 'Si te pasara algo, ¿alguien necesitaría acceso a tus activos?',
    help: 'Pareja, familia, herederos. Esto trata de disponibilidad, no de atacantes.',
    options: {
      no: { label: 'No, solo yo' },
      yes: { label: 'Sí, en algún momento' },
    },
  },
  travel: {
    title: '¿Viajas al extranjero con frecuencia?',
    help: 'Los cruces de frontera y las redes desconocidas cambian lo que conviene hacer con dispositivos y copias de seguridad.',
    options: {
      no: { label: 'Rara vez o nunca' },
      often: { label: 'Sí, con regularidad' },
    },
  },
  public_profile: {
    title: '¿Se te relaciona públicamente con las criptomonedas o con la riqueza?',
    help: 'Piensa en: publicar sobre lo que tienes, un usuario público que la gente conoce, hablar en eventos, figurar como propietario o fundador.',
    options: {
      no: { label: 'No, lo mantengo en privado' },
      somewhat: { label: 'Un poco', hint: 'Alguna publicación ocasional, lo sabe un círculo pequeño' },
      yes: { label: 'Sí, abiertamente', hint: 'Figura pública, cuenta conocida, datos personales expuestos' },
    },
  },
  at_risk: {
    title: '¿Tu trabajo o tu activismo te expone a un riesgo mayor?',
    help: 'Periodistas, activistas, defensores de derechos humanos y directivos de alto perfil se enfrentan a atacantes con más capacidad.',
    options: {
      no: { label: 'No' },
      yes: { label: 'Sí' },
    },
  },
  money_accounts: {
    title: '¿Tienes alguna de estas cuentas de dinero?',
    help: 'Banco, inversiones, jubilación, criptomonedas. Elige todas las que se apliquen: las siguientes preguntas se adaptan a lo que elijas.',
    options: {
      bank: { label: 'Banco / cuenta de ahorros' },
      broker: { label: 'Bolsa / acciones / ETF', hint: 'Aplicación de trading, broker, plataforma de fondos' },
      retirement: { label: 'Jubilación / pensión', hint: '401(k), IRA, plan de pensiones de la empresa' },
      crypto: { label: 'Criptomonedas (custodia propia o exchange)' },
      none: { label: 'Ninguna de estas' },
    },
  },
  invest_size: {
    title: 'Más o menos, ¿cuánto suman tu banco y tus inversiones juntos?',
    help: 'Sin contar las criptomonedas: eso lo preguntamos aparte. Solo rangos aproximados; nadie ve esto salvo tú.',
    options: {
      small: { label: 'Menos de 10.000 USD' },
      medium: { label: 'De 10.000 a 100.000 USD' },
      large: { label: 'Más de 100.000 USD' },
    },
  },
  money_mfa: {
    title: '¿Qué protege tu cuenta de dinero más importante además de la contraseña?',
    help: 'Banco, broker o jubilación: la que menos querrías perder.',
    options: {
      none: { label: 'Nada, solo la contraseña' },
      sms: { label: 'Códigos por mensaje de texto (SMS)' },
      app: { label: 'Aplicación de autenticación' },
      key: { label: 'Llave de acceso o llave de seguridad' },
      unsure: { label: 'No lo sé' },
    },
  },
  money_alerts: {
    title: '¿Recibes alertas al instante cuando se mueve dinero?',
    help: 'Alertas push, por mensaje o por correo de inicios de sesión, transferencias y retiros.',
    options: {
      yes: { label: 'Sí, con alertas activadas' },
      no: { label: 'No' },
      unsure: { label: 'No lo sé' },
    },
  },
  worries: {
    title: '¿Qué te quita el sueño?',
    help: 'Elige lo que te preocupe, incluido «no lo sé». Contrastaremos tus respuestas con lo que de verdad les ocurre a las personas.',
    options: {
      scams: { label: 'Estafas y falso soporte técnico' },
      hackers: { label: 'Hackers que entran en mis cuentas' },
      banktakeover: { label: 'Que alguien vacíe mi banco o broker' },
      investscam: { label: 'Estafas de inversión y falsos asesores' },
      identity: { label: 'Robo de identidad' },
      simswap: { label: 'SIM swap (duplicado de SIM)' },
      malware: { label: 'Malware y virus' },
      theft: { label: 'Robo de dispositivos o copias de seguridad' },
      violence: { label: 'Una agresión física' },
      losing: { label: 'Perder yo mismo el acceso' },
      dataloss: { label: 'Perder fotos y archivos' },
      vendor: { label: 'Que me falle la empresa de mi cartera' },
      privacy: { label: 'Que la gente sepa lo que tengo' },
      unsure: { label: 'No lo sé, muéstrame lo que importa' },
    },
  },
  crypto_holdings: {
    title: '¿Tienes criptomonedas?',
    help: 'Solo rangos aproximados. Nadie ve esto salvo tú.',
    options: {
      none: { label: 'No tengo criptomonedas' },
      small: { label: 'Sí, menos de 1.000 USD', hint: 'Dinero de bolsillo' },
      medium: { label: 'Sí, de 1.000 a 50.000 USD', hint: 'Ahorros importantes' },
      large: { label: 'Sí, más de 50.000 USD', hint: 'Dinero que cambia la vida' },
    },
  },
  hww: {
    title: '¿Usas una cartera de hardware?',
    help: 'Un pequeño dispositivo dedicado (Trezor, Ledger, Coldcard…) que mantiene tus claves fuera de tu computadora.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No, solo aplicación o exchange' },
      unknown: { label: 'No sé qué es eso' },
    },
  },
  seed_handling: {
    title: '¿Tus palabras de recuperación han tocado alguna vez una computadora o un teléfono?',
    help: 'Escritas en una web, guardadas como foto, pegadas en notas o en un documento en la nube.',
    options: {
      never: { label: 'Nunca, solo papel o metal' },
      typed: { label: 'Sí, al menos una vez' },
      unsure: { label: 'No lo sé' },
    },
  },
  backup: {
    title: '¿Dónde está la copia de seguridad de tu frase semilla?',
    help: 'Elige todas las que se apliquen. Es habitual tener varias copias en sitios distintos.',
    options: {
      'paper-one': { label: 'Una copia en papel' },
      metal: { label: 'Copia en metal' },
      multi: { label: 'Varias copias, en lugares separados' },
      digital: { label: 'Foto, nota o archivo en la nube' },
      none: { label: 'Sin copia de seguridad' },
    },
  },
  verify: {
    title: 'Cuando envías criptomonedas, ¿cómo compruebas la dirección?',
    options: {
      device: { label: 'En la pantalla de la cartera de hardware' },
      computer: { label: 'En la pantalla de mi computadora o teléfono' },
      na: { label: 'No hago transacciones' },
    },
  },
  passphrase: {
    title: '¿Usas una frase de contraseña («la palabra 25») en tu cartera?',
    help: 'Una palabra extra que solo tú conoces y que crea carteras ocultas sobre la frase semilla.',
    options: {
      yes: { label: 'Sí' },
      no: { label: 'No' },
      unknown: { label: 'Nunca había oído hablar de ella' },
    },
  },
}
