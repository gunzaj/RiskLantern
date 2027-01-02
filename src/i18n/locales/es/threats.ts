import type { ThreatText } from '../../content'

export const threats: Record<string, ThreatText> = {
  phishing: {
    name: "Estafas y mensajes falsos",
    blurb:
      'Correos, mensajes, agentes de soporte y sitios web falsos que te engañan para que entregues tus credenciales o tus palabras de recuperación. Con diferencia, la forma más común de perder dinero y cuentas.',
  },
  'password-reuse': {
    name: "Contraseñas repetidas y filtradas",
    blurb: "Un sitio web hackeado entrega a los delincuentes la contraseña que usas en todas partes. Después la prueban de forma automática en tu correo, tu banco y tu exchange.",
  },
  'sim-swap': {
    name: "Alguien se queda con tu número de teléfono",
    blurb:
      'Un atacante convence o soborna a tu operadora para pasar tu número a su SIM, e intercepta los códigos SMS y los restablecimientos de tus cuentas más importantes.',
  },
  'money-takeover': {
    name: "Alguien entra en tu cuenta del banco o de inversión",
    blurb:
      'Contraseñas robadas, códigos SMS interceptados o un restablecimiento a través de tu correo permiten a un atacante entrar como si fuera tú y sacar el dinero. Funciona igual con bancos, brokers y cuentas de jubilación.',
  },
  'investment-scams': {
    name: "Estafas de inversión y falsos asesores",
    blurb: "Largas conversaciones amistosas que acaban en una inversión falsa, plataformas de trading falsas, consejeros que prometen «rentabilidad garantizada» y falsos agentes de soporte. Es la forma que más crece de perder dinero, y no hace falta hackear nada.",
  },
  'identity-theft': {
    name: "Alguien usa tu identidad",
    blurb:
      'Los datos personales filtrados se reutilizan para abrir créditos, préstamos o contratos de teléfono a tu nombre. Normalmente recuperas el dinero, pero limpiar el desastre lleva semanas.',
  },
  'data-loss': {
    name: "Perder fotos, archivos y accesos",
    blurb:
      'Un teléfono que muere, un ransomware o una contraseña olvidada sin forma de recuperarla. No hace falta ningún atacante, y para la mayoría de las personas esto es más probable que cualquier ataque dirigido.',
  },
  malware: {
    name: "Virus y aplicaciones dañinas",
    blurb:
      'Aplicaciones infectadas, software pirata y extensiones de navegador maliciosas pueden robar contraseñas, cambiar las direcciones de cartera que pegas o espiar todo lo que haces.',
  },
  'remote-key-theft': {
    name: "Roban las claves de tus criptomonedas desde tu teléfono o computadora",
    blurb:
      'Si tus claves o tus palabras de recuperación tocan alguna vez una computadora conectada a internet, el malware puede copiarlas. Para evitar esto existen las carteras de hardware.',
  },
  'physical-theft': {
    name: "Robo de dispositivos o copias de seguridad",
    blurb:
      'Un teléfono o una computadora portátil robados, una visita en tu casa, una bolsa perdida con tu copia de seguridad dentro. El riesgo físico aumenta cuando se sabe que tienes criptomonedas.',
  },
  coercion: {
    name: "Que te amenacen o te roben por tus criptomonedas",
    blurb:
      'Que te amenacen o te ataquen porque alguien sabe que tienes criptomonedas. Es real y va en aumento, pero se concentra en quienes son conocidos públicamente y tienen grandes cantidades.',
  },
  loss: {
    name: "Quedarte fuera para siempre",
    blurb:
      'Incendios, inundaciones, contraseñas olvidadas, computadoras portátiles tiradas a la basura o fallecer sin un plan. Estadísticamente, una de las mayores causas de que las criptomonedas se pierdan para siempre.',
  },
  'supply-chain': {
    name: "Falla una cartera, una aplicación o una actualización en la que confiabas",
    blurb:
      'Un fallo o una puerta trasera en una cartera, aplicación o actualización en la que confiabas. Es raro, pero puede afectar a muchos usuarios a la vez.',
  },
  targeting: {
    name: "Que otros sepan lo que tienes",
    blurb:
      'Las publicaciones públicas, las bases de datos filtradas y la exposición de datos personales relacionan tu nombre con lo que tienes, y convierten todas las demás amenazas de esta lista de aleatorias en dirigidas.',
  },
}
