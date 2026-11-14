import type { UiKey } from '../en'

export const ui: Record<UiKey, string> = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern: descubre tus riesgos reales y protege lo que importa',
  'meta.description':
    'RiskLantern te ayuda a descubrir qué amenazas de seguridad te afectan de verdad y te da un plan corto y priorizado con lo que debes hacer y lo que puedes saltarte sin problema. Pensado sobre todo para quien guarda sus propias criptomonedas. Gratis, privado y nada sale de tu navegador.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Idioma',
  'brand.home': 'Inicio de RiskLantern',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Empezar →',
  'landing.eyebrow': 'Gratis · Privado · Unos 3 minutos',
  'landing.title': 'Tu plan de seguridad personal.',
  'landing.lead':
    'Responde unas pocas preguntas sobre tus cuentas, ahorros y criptomonedas. RiskLantern te muestra qué amenazas te afectan de verdad, qué arreglar primero y qué puedes dejar de lado sin problema.',
  'landing.ctaResume': 'Retomar la evaluación',
  'landing.ctaStart': 'Empezar la evaluación',
  'landing.ctaPlan': 'Volver a tu plan',
  'landing.retake': 'Repetir la evaluación',
  'landing.trust': 'Sin cuenta · Sin rastreo · Tus respuestas se quedan en tu navegador',
  'landing.sample': '¿Solo quieres mirar? Ver un plan de ejemplo →',
  'landing.how': 'Ver cómo funciona',
  'landing.stepsLabel': 'Cómo funciona',
  'landing.step1.title': 'Responde unas pocas preguntas',
  'landing.step1.text':
    'Sobre tus cuentas, banco, inversiones y criptomonedas. Solo recibes las preguntas que te afectan.',
  'landing.step2.title': 'Mira qué te amenaza de verdad',
  'landing.step2.text':
    'Estafas, hackeos, pérdida de acceso: ordenados según lo probables que son para ti, no por titulares alarmantes.',
  'landing.step3.title': 'Sigue una lista corta de tareas',
  'landing.step3.text':
    'Como mucho una docena de pasos, cada uno con tiempo estimado. Márcalos para llegar a 1000 puntos.',
  'landing.why.title': 'No hace falta que lo hagas todo.',
  'landing.why.text':
    'La mayoría de los consejos de seguridad te dicen que lo hagas todo. Pero cada protección responde a una amenaza concreta, y no todas las amenazas son tuyas. RiskLantern pregunta lo mismo que los profesionales: qué tienes, quién lo querría y qué probabilidad hay de un ataque. Después elige solo los pasos que encajan contigo.',
  'landing.why.quote':
    '«Si una medida es incómoda y el ataque que frena es más raro que los errores que la medida provoca, es la medida equivocada».',
  'landing.why.cite': 'La regla de oro del modelado de amenazas, según Shostack, OWASP y EFF',
  'landing.privacy.title': 'Privado por diseño',
  'landing.privacy.text':
    'Sin servidor, sin cuenta, sin analítica. Tus respuestas se guardan solo en este navegador, hasta que las borres desde tu plan.',
  'landing.footer':
    'Solo orientación educativa. Se basa en guías públicas de NCSC, CISA, EFF y NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Evaluación',
  'assessment.back': '← Atrás',
  'assessment.sections': 'Secciones',
  'assessment.progress': 'Progreso de la evaluación',
  'assessment.groupPos': '{group} · {n} de {total}',
  'assessment.questionOf': 'pregunta {n} de ~{total}',
  'assessment.hintSingle': 'Elige una, o sáltala si no se aplica',
  'assessment.hintMulti': 'Elige todas las que se apliquen',
  'assessment.examples.show': 'Más ejemplos',
  'assessment.examples.hide': 'Ocultar ejemplos',
  'assessment.examples.label': 'Ejemplos de {label}',
  'assessment.skipShow': 'Saltar y ver mi plan',
  'assessment.show': 'Ver mi plan',
  'assessment.skip': 'Saltar →',
  'assessment.continue': 'Continuar →',
  'group.basics': 'Lo básico',
  'group.about': 'Sobre ti',
  'group.money': 'Dinero',
  'group.worries': 'Preocupaciones',
  'group.crypto': 'Cripto',

  // ── Build screen ───────────────────────────────────────────
  'build.step1': 'Ordenando tus respuestas',
  'build.step2': 'Valorando las amenazas para alguien como tú',
  'build.step3': 'Preparando un plan corto que puedas terminar',
  'build.title.running': 'Estamos preparando tu plan',
  'build.title.sealing': 'Dándole los últimos retoques…',
  'build.title.done': 'Todo listo',
  'build.sub.running': 'Todo se queda en este dispositivo.',
  'build.sub.done': 'Tu plan está listo.',
  'build.skip': 'Saltar',
  'build.show': 'Ver mi plan →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Tu plan',
  'plan.samplePageTitle': 'Plan de ejemplo',
  'plan.editAnswers': 'Editar respuestas',
  'plan.startOwn': 'Empieza el tuyo',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Imprimir o guardar como PDF',
  'plan.sampleBanner': 'Este es un plan de ejemplo: explóralo con libertad, no se guarda nada.',
  'plan.backHome': '← Volver al inicio',
  'plan.startOwnAssessmentLink': 'Empieza tu propia evaluación →',
  'plan.heading': 'Tus riesgos, ordenados.',
  'plan.covered': 'Cubierto',
  'plan.addressedBy': 'Se resuelve con',
  'plan.noTask': 'Todavía no hay ninguna tarea en tu lista que lo aborde directamente.',
  'plan.worries.title': '¿Y tus preocupaciones?',
  'plan.worries.count_one': '{n} marcada',
  'plan.worries.count_other': '{n} marcadas',
  'plan.worries.high': 'Nº {rank} para ti. Merece la preocupación.',
  'plan.worries.mid': 'Nº {rank} para ti. Es real, pero hay cosas más importantes.',
  'plan.worries.low': 'Nº {rank} para ti. Menos importante de lo que la gente suele creer.',
  'plan.yourPlan': 'Tu plan',
  'plan.tasksDone': '{done} de {total} tareas hechas · solo puntúan las tareas terminadas',
  'plan.startWith': 'Empieza por esto',
  'plan.bucketCount': '{done} de {total} tareas',
  'plan.footer': 'Terminar vale más que hacerlo perfecto. Guarda tu plan y repite la evaluación cuando tu vida cambie.',
  'plan.save': 'Guardar el plan como archivo',
  'plan.startOwnAssessment': 'Empieza tu propia evaluación',
  'plan.tweak': 'Ajustar respuestas',
  'plan.erase': 'Empezar de nuevo y borrar todo',

  // Task card on the plan page
  'card.doneLabel': 'Hecho: {title}',
  'card.meta': '{time} · +{points} pts',
  'card.steps': '{done}/{total} pasos',
  'card.doFirst': 'Haz primero «{title}» →',
  'card.showLess': 'Mostrar menos',
  'card.why': 'Por qué es importante',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'Para hoy',
  'milestone.week': 'Esta semana',
  'milestone.later': 'Más adelante',

  'badge.do-first.label': 'Base',
  'badge.do-first.hint': 'Otras protecciones se apoyan en esta',
  'badge.best-value.label': 'Más rentable',
  'badge.best-value.hint': 'La mayor protección por el tiempo que lleva',
  'badge.biggest-shield.label': 'Mayor escudo',
  'badge.biggest-shield.hint': 'Bloquea la mayor parte del riesgo de tu lista',
  'badge.easiest.label': 'Victoria fácil',
  'badge.easiest.hint': 'La que menos esfuerzo requiere de tu lista',

  'tier.name': 'Nivel {n}: {level}',
  'tier.level.0': 'Básico',
  'tier.level.1': 'Elevado',
  'tier.level.2': 'Dirigido',
  'tier.0.summary':
    'Te enfrentas a las amenazas de todos los días que afectan a cualquiera: estafas, contraseñas repetidas, dispositivos perdidos. La buena noticia: una lista corta de hábitos aburridos bloquea casi todo. Puedes ignorar tranquilamente lo exótico.',
  'tier.1.summary':
    'Algo te vincula con dinero real o con visibilidad pública, así que algunos atacantes tienen más capacidad y más insistencia. Tu plan añade redundancia y privacidad a lo fundamental.',
  'tier.2.summary':
    'Tu perfil hace que algunos atacantes tengan capacidad, motivación e interés específico en ti. Tu plan es estructural: capas independientes, separación geográfica y refuerzo, no solo mejores hábitos.',
  'tier.basis':
    'Se define según cuánto dinero está en juego, lo visible que eres, tu trabajo y tus viajes, y si has sufrido antes un SIM swap o el robo de una cuenta.',

  'persona.casual': 'Poseedor ocasional',
  'persona.serious': 'Poseedor serio',
  'persona.high': 'Poseedor de alto valor',
  'persona.investor': 'Inversor',
  'persona.saver': 'Ahorrador',
  'persona.retirement': 'Planificador de jubilación',
  'persona.public': 'Figura pública',
  'persona.semi': 'Semipúblico',
  'persona.risk': 'Profesión de riesgo',
  'persona.traveler': 'Viajero frecuente',
  'persona.family': 'Planificador familiar',
  'persona.everyday': 'Usuario cotidiano',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Estafas y falso soporte técnico',
  'worry.hacking': 'Hackers que entran en mis cuentas',
  'worry.banktakeover': 'Que alguien vacíe mi banco o broker',
  'worry.investscam': 'Estafas de inversión y falsos asesores',
  'worry.identity': 'Robo de identidad',
  'worry.simswap': 'SIM swap (duplicado de SIM)',
  'worry.malware': 'Malware y virus',
  'worry.theft': 'Robo de dispositivos o copias de seguridad',
  'worry.coercion': 'Una agresión física',
  'worry.loss': 'Perder yo mismo el acceso',
  'worry.dataloss': 'Perder fotos y archivos',
  'worry.vendor': 'Que me falle la empresa de mi cartera',
  'worry.privacy': 'Que la gente sepa lo que tengo',

  // ── Task detail (page + sheet) ─────────────────────────────
  'task.buildsOn': 'Esto se apoya en',
  'task.buildsOnAfter': 'Haz eso primero y luego vuelve aquí.',
  'task.done': 'Hecho',
  'task.need': 'Necesitarás:',
  'task.why': 'Por qué es importante',
  'task.warning': 'Ojo.',
  'task.new': '¿Nuevo en esto?',
  'task.tools': 'Herramientas',
  'task.builtIn': 'Opciones integradas',
  'task.goodPick': 'Buena primera opción',
  'task.lookFor': 'Cómo reconocer una de confianza',
  'task.stepByStep': 'Paso a paso',
  'task.howTo': 'Cómo hacerlo',
  'task.progress': '{done} de {total}',
  'task.progressDone': '{done} de {total} · tarea completada',
  'task.shortVersion': 'La versión corta',
  'task.defends': 'Te protege de',

  'sheet.doneUndo': '✓ Hecho · deshacer',
  'sheet.markDone': 'Marcar como hecha',
  'sheet.close': 'Cerrar',
  'sheet.progress': 'Progreso de la tarea',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle': 'Copia un prompt que puedes pegar en cualquier asistente de IA para aprender más',
  'promptbox.copied': 'Copiado ✓',
  'promptbox.copyCompact': 'Copiar prompt para IA',
  'promptbox.learn': 'Aprende más con IA',
  'promptbox.copy': 'Copiar prompt',
  'promptbox.help':
    'Pégalo en ChatGPT, Claude, Gemini o la IA que prefieras para obtener una explicación pensada para principiantes sobre esta tarea concreta.',

  'prompt.intro':
    'Quiero aprender a hacer bien esta tarea de seguridad. Actúa como un entrenador de seguridad paciente y que habla claro, para un principiante sin conocimientos técnicos. Respóndeme en español.',
  'prompt.task': 'Mi tarea: «{title}» (tiempo necesario: {time}).',
  'prompt.why': 'Por qué es importante: {why}',
  'prompt.steps': 'Los pasos que pienso seguir:',
  'prompt.warning': 'Advertencia importante que me dieron: {warning}',
  'prompt.defends': 'Me protege de: {threats}.',
  'prompt.toolsHead': 'Herramientas entre las que estoy eligiendo:',
  'prompt.toolsAsk':
    'Elegir la herramienta adecuada es donde más probablemente me atasque, así que ayúdame a decidir: pregúntame qué dispositivos y sistemas operativos uso, si prefiero una opción gratuita o de código abierto o si no me importa pagar un poco por funciones extra, y qué funciones me importan más (por ejemplo, facilidad de uso, compartir con la familia, sincronización entre plataformas, auditorías, soporte). Después compara las opciones anteriores justo en esos puntos, recomiéndame la que mejor me encaje más una alternativa, y dime cómo empezar con la que elijas.',
  'prompt.please': 'Por favor:',
  'prompt.ask.explain': 'Explícame en términos sencillos por qué es importante esta tarea y qué pasa si no la hago.',
  'prompt.ask.pick':
    'Ayúdame a elegir la herramienta adecuada de la lista (antes pregúntame por mis dispositivos, mi presupuesto y las funciones imprescindibles).',
  'prompt.ask.walk': 'Guíame paso a paso por la tarea, como si fuera un principiante total.',
  'prompt.ask.mistakes': 'Avísame de los 2 o 3 errores más comunes que comete la gente con esto.',
  'prompt.ask.verify': 'Dime cómo comprobar que lo hice bien cuando termine.',
  'prompt.outro':
    'Sin jerga, con ánimo y en menos de unas 400 palabras. Hazme primero una pregunta aclaratoria si mi dispositivo o mi situación cambia las instrucciones (por ejemplo, iPhone o Android, Mac o Windows).',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'Tu linterna',
  'lantern.pointsSuffix': '/ {max} puntos',
  'lantern.next': '{points} pts para {name}',
  'lantern.lit': 'a la luz',
  'lantern.dark': 'a oscuras',
  'lantern.stage.unlit.name': 'Apagada',
  'lantern.stage.unlit.sub': 'Todos los riesgos siguen en la oscuridad.',
  'lantern.stage.ember.name': 'Ascua',
  'lantern.stage.ember.sub': 'Una primera chispa. Sigue así.',
  'lantern.stage.flickering.name': 'Titilando',
  'lantern.stage.flickering.sub': 'La llama ha prendido.',
  'lantern.stage.glowing.name': 'Brillando',
  'lantern.stage.glowing.sub': 'Ya puedes ver los mayores riesgos.',
  'lantern.stage.radiant.name': 'Radiante',
  'lantern.stage.radiant.sub': 'Casi nada se te escapa.',
  'lantern.stage.full.name': 'Totalmente encendida',
  'lantern.stage.full.sub': 'Todas las tareas hechas. Nada queda en la oscuridad.',

  'rail.label': 'Progreso',
  'rail.unlock_one': 'Completa {n} tarea más para ver tu puntuación',
  'rail.unlock_other': 'Completa {n} tareas más para ver tu puntuación',
  'rail.unlocked': 'Puntuación de seguridad desbloqueada',
  'rail.bannerPartial':
    'Solo cuentan las tareas terminadas: los pasos sueltos no suman nada hasta que se completa toda la tarea.',
  'rail.bannerAll': 'Todo lo de tu lista está hecho.',
  'rail.gotIt': 'Entendido',

  'cel.title': 'Totalmente encendida.',
  'cel.aria': 'Puntuación {score} de {score}',
  'cel.msg':
    'Todas las tareas de tu lista están hechas. Revisa tu plan cuando tu vida cambie: un trabajo nuevo, un saldo mayor, un teléfono nuevo.',
  'cel.close': 'Volver al plan',
  'cel.save': 'Guardar plan',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Nivel de riesgo · mueve el dial',
  'dial.label': 'Nivel de riesgo',
  'dial.valueText': '{name}, {n} de 3',
  'dial.mine': 'Este es tu resultado.',
  'dial.exploring': 'Explorando «{name}». Tu resultado sigue siendo {mine}.',
  'dial.backToMine': 'Volver al mío',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Mantén presionado para borrar todo',
  'erase.erased': 'Borrado',
  'erase.almost': 'Casi borrado…',
  'erase.keep': 'Sigue presionando…',
  'erase.toast': 'Borrado de este navegador',
  'erase.hint':
    'Mantén presionado un momento para borrar tus respuestas y tu progreso de este navegador. No se puede deshacer.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Algo salió mal',
  'error.text':
    'Se produjo un error inesperado. Tus respuestas se quedan en este navegador, así que recarga para continuar donde lo dejaste.',
  'error.reload': 'Recargar',
  'notFound.title': 'Página no encontrada',
  'notFound.text': 'Esa página no existe. Tu plan y tus respuestas siguen a salvo en este navegador.',
  'notFound.back': 'Volver a lugar seguro',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'Plan de RiskLantern',
  'export.saved': 'Guardado el {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} tarea',
  'export.tasks_other': '{n} tareas',
  'export.pts': '+{points} pts',
  'export.wtag.high': 'riesgo real',
  'export.wtag.mid': 'real',
  'export.wtag.low': 'menor',
  'export.worry.high': 'Sí, es el nº {rank} de {total} para ti. Merece la preocupación.',
  'export.worry.mid': 'Es real, pero solo el nº {rank} de {total} para ti: hay cosas más probables.',
  'export.worry.low':
    'Menos importante de lo que la mayoría supone: nº {rank} de {total}. Tu plan se centra primero en otras cosas.',
  'export.scoreSuffix': '/ {max} puntos',
  'export.progressNote':
    'Solo las tareas terminadas cuentan para la puntuación: marcar pasos sueltos no hace nada hasta que se completan todos los pasos de esa tarea. Tu progreso se guarda en el almacenamiento del navegador de este archivo.',
  'export.scoreNote':
    'Los {max} puntos miden cuánto de tu propio plan has terminado, no lo seguro que estás en términos absolutos.',
  'export.reset': 'Desmarcar todo',
  'export.footer':
    'Solo orientación educativa, no es asesoramiento financiero ni profesional de seguridad. Generado por RiskLantern.',
  'export.aiSummary': 'Aprende más con IA: copia este prompt',
  'export.defends': 'Te protege de: {list}',
  'export.tools': 'Herramientas: {list}',
  'export.markDone': 'Marcar «{title}» como hecha',
  'export.js.tasksDone': '{done} de {total} tareas hechas.',
  'export.js.stepsDone': '{done} de {total}',
  'export.js.complete': 'hecha',
  'export.js.locked_one':
    'Puntuación de seguridad bloqueada: completa {n} tarea más para verla. Los pasos sueltos no cuentan hasta que se termina toda la tarea.',
  'export.js.locked_other':
    'Puntuación de seguridad bloqueada: completa {n} tareas más para verla. Los pasos sueltos no cuentan hasta que se termina toda la tarea.',
  'export.js.confirm': '¿Desmarcar todos los elementos de este plan?',
}
