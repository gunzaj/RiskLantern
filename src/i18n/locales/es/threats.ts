import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: 'Phishing y estafas por suplantación',
    blurb:
      'Correos, mensajes, agentes de soporte y sitios web falsos que te engañan para que entregues tus credenciales o tus palabras de recuperación. Con diferencia, la forma más común de perder dinero y cuentas.',
  },
  'password-reuse': {
    name: 'Contraseñas repetidas y filtradas',
    blurb:
      'Un solo sitio vulnerado entrega a los atacantes la contraseña que usas en todos los demás. El «credential stuffing» automatizado prueba contraseñas filtradas en tu correo, tu banco y tus cuentas de exchange.',
  },
  'sim-swap': {
    name: 'Toma de control por SIM swap',
    blurb:
      'Un atacante convence o soborna a tu operadora para pasar tu número a su SIM, e intercepta los códigos SMS y los restablecimientos de tus cuentas más importantes.',
  },
  'money-takeover': {
    name: 'Toma de control de cuentas bancarias y de bolsa',
    blurb:
      'Contraseñas robadas, códigos SMS interceptados o un restablecimiento a través de tu correo permiten a un atacante entrar como si fuera tú y sacar el dinero. Funciona igual con bancos, brokers y cuentas de jubilación.',
  },
  'investment-scams': {
    name: 'Estafas de inversión y falsos asesores',
    blurb:
      'Chats de «pig butchering», plataformas de trading falsas, pronosticadores de «rentabilidad garantizada» y falso personal de soporte. La forma que más crece de que los inversores comunes pierdan dinero, sin necesidad de hackear nada.',
  },
  'identity-theft': {
    name: 'Robo de identidad y fraude de crédito',
    blurb:
      'Los datos personales filtrados se reutilizan para abrir créditos, préstamos o contratos de teléfono a tu nombre. Normalmente recuperas el dinero, pero limpiar el desastre lleva semanas.',
  },
  'data-loss': {
    name: 'Perder fotos, archivos y accesos',
    blurb:
      'Un teléfono que muere, un ransomware o una contraseña olvidada sin forma de recuperarla. No hace falta ningún atacante, y para la mayoría de las personas esto es más probable que cualquier ataque dirigido.',
  },
  malware: {
    name: 'Malware y secuestradores del portapapeles',
    blurb:
      'Aplicaciones infectadas, software pirata y extensiones de navegador maliciosas pueden robar contraseñas, cambiar las direcciones de cartera que pegas o espiar todo lo que haces.',
  },
  'remote-key-theft': {
    name: 'Claves robadas de un dispositivo comprometido',
    blurb:
      'Si tus claves o tus palabras de recuperación tocan alguna vez una computadora conectada a internet, el malware puede copiarlas. Para evitar esto existen las carteras de hardware.',
  },
  'physical-theft': {
    name: 'Robo físico de dispositivos o copias de seguridad',
    blurb:
      'Un teléfono o una computadora portátil robados, una visita en tu casa, una bolsa perdida con tu copia de seguridad dentro. El riesgo físico aumenta cuando se sabe que tienes criptomonedas.',
  },
  coercion: {
    name: 'Coacción física («la llave inglesa de 5 dólares»)',
    blurb:
      'Que te amenacen o te ataquen porque alguien sabe que tienes criptomonedas. Es real y va en aumento, pero se concentra en quienes son conocidos públicamente y tienen grandes cantidades.',
  },
  loss: {
    name: 'Perder el acceso (sin necesidad de un atacante)',
    blurb:
      'Incendios, inundaciones, contraseñas olvidadas, computadoras portátiles tiradas a la basura o fallecer sin un plan. Estadísticamente, una de las mayores causas de que las criptomonedas se pierdan para siempre.',
  },
  'supply-chain': {
    name: 'Fallo del fabricante, del firmware o de la cadena de suministro',
    blurb:
      'Un fallo o una puerta trasera en una cartera, aplicación o actualización en la que confiabas. Es raro, pero puede afectar a muchos usuarios a la vez.',
  },
  targeting: {
    name: 'Ser identificado como objetivo',
    blurb:
      'Las publicaciones públicas, las bases de datos filtradas y la exposición de datos personales relacionan tu nombre con lo que tienes, y convierten todas las demás amenazas de esta lista de aleatorias en dirigidas.',
  },
}
