import type { UiKey } from '../en'

export const ui: Record<UiKey, string> = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern: Finde deine echten Risiken und schütze, was dir wichtig ist',
  'meta.description':
    'RiskLantern hilft dir herauszufinden, welche Sicherheitsrisiken dich wirklich betreffen, und gibt dir einen kurzen, priorisierten Plan: was du tun solltest und was du getrost lassen kannst. Vor allem für Krypto-Self-Custody gebaut. Kostenlos, privat, nichts verlässt deinen Browser.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Sprache',
  'brand.home': 'RiskLantern Startseite',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Los geht’s →',
  'landing.eyebrow': 'Kostenlos · Privat · Etwa 3 Minuten',
  'landing.title': 'Dein persönlicher Sicherheitsplan.',
  'landing.lead':
    'Beantworte ein paar Fragen zu deinen Konten, Ersparnissen und Krypto. RiskLantern zeigt dir, welche Bedrohungen dich wirklich betreffen, was du zuerst angehen solltest und was du getrost weglassen kannst.',
  'landing.ctaResume': 'Einschätzung fortsetzen',
  'landing.ctaStart': 'Einschätzung starten',
  'landing.ctaPlan': 'Zurück zu deinem Plan',
  'landing.retake': 'Einschätzung wiederholen',
  'landing.trust': 'Kein Konto · Kein Tracking · Deine Antworten bleiben in deinem Browser',
  'landing.sample': 'Nur mal schauen? Sieh dir einen Beispielplan an →',
  'landing.how': 'So funktioniert’s',
  'landing.stepsLabel': 'So funktioniert’s',
  'landing.step1.title': 'Beantworte ein paar Fragen',
  'landing.step1.text':
    'Zu deinen Konten, Bank, Geldanlagen und Krypto. Du bekommst nur die Fragen, die auf dich zutreffen.',
  'landing.step2.title': 'Sieh, was dich wirklich bedroht',
  'landing.step2.text':
    'Betrug, Hacks, verlorener Zugang: sortiert danach, wie wahrscheinlich sie für dich sind, nicht nach Schlagzeilen.',
  'landing.step3.title': 'Folge einer kurzen To-do-Liste',
  'landing.step3.text':
    'Höchstens ein Dutzend Schritte, jeder mit Zeitangabe. Hake sie ab und sammle bis zu 1000 Punkte.',
  'landing.why.title': 'Du musst nicht alles machen.',
  'landing.why.text':
    'Die meisten Sicherheitstipps raten dir, alles zu tun. Aber jede Schutzmaßnahme ist die Antwort auf eine bestimmte Bedrohung, und nicht jede Bedrohung betrifft dich. RiskLantern stellt die Fragen, die auch Profis stellen: Was hast du, wer könnte es haben wollen und wie wahrscheinlich ist ein Angriff? Dann wählt es nur die Schritte aus, die zu dir passen.',
  'landing.why.quote':
    '„Wenn eine Schutzmaßnahme lästig ist und der Angriff, den sie verhindert, seltener vorkommt als die Fehler, die sie selbst verursacht, ist es die falsche Maßnahme.“',
  'landing.why.cite': 'Die Goldene Regel der Bedrohungsmodellierung, nach Shostack, OWASP & EFF',
  'landing.privacy.title': 'Privat von Grund auf',
  'landing.privacy.text':
    'Kein Server, kein Konto, keine Analyse-Tools. Deine Antworten werden nur in diesem Browser gespeichert, bis du sie in deinem Plan löschst.',
  'landing.footer':
    'Nur Bildungszwecke, keine Beratung. Basiert auf öffentlichen Empfehlungen von NCSC, CISA, EFF und NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Einschätzung',
  'assessment.back': '← Zurück',
  'assessment.sections': 'Abschnitte',
  'assessment.progress': 'Fortschritt der Einschätzung',
  'assessment.groupPos': '{group} · {n} von {total}',
  'assessment.questionOf': 'Frage {n} von ca. {total}',
  'assessment.hintSingle': 'Wähle eine Antwort oder überspringe die Frage, wenn sie nicht passt',
  'assessment.hintMulti': 'Wähle alles aus, was zutrifft',
  'assessment.examples.show': 'Mehr Beispiele',
  'assessment.examples.hide': 'Beispiele ausblenden',
  'assessment.examples.label': 'Beispiele für {label}',
  'assessment.skipShow': 'Überspringen & meinen Plan zeigen',
  'assessment.show': 'Meinen Plan zeigen',
  'assessment.skip': 'Überspringen →',
  'assessment.continue': 'Weiter →',
  'group.basics': 'Grundlagen',
  'group.about': 'Über dich',
  'group.money': 'Geld',
  'group.worries': 'Sorgen',
  'group.crypto': 'Krypto',

  // ── Build screen ───────────────────────────────────────────
  'build.step1': 'Deine Antworten werden sortiert',
  'build.step2': 'Risiken für jemanden wie dich werden gewichtet',
  'build.step3': 'Ein kurzer Plan, den du schaffen kannst, entsteht',
  'build.title.running': 'Wir erstellen deinen Plan',
  'build.title.sealing': 'Wird versiegelt …',
  'build.title.done': 'Alles bereit',
  'build.sub.running': 'Alles bleibt auf diesem Gerät.',
  'build.sub.done': 'Dein Plan ist fertig.',
  'build.skip': 'Überspringen',
  'build.show': 'Meinen Plan zeigen →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Dein Plan',
  'plan.samplePageTitle': 'Beispielplan',
  'plan.editAnswers': 'Antworten bearbeiten',
  'plan.startOwn': 'Eigenen Plan starten',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Drucken oder als PDF speichern',
  'plan.sampleBanner': 'Das ist ein Beispielplan – schau dich in Ruhe um, nichts wird gespeichert.',
  'plan.backHome': '← Zurück zur Startseite',
  'plan.startOwnAssessmentLink': 'Eigene Einschätzung starten →',
  'plan.heading': 'Deine Risiken, nach Rangfolge.',
  'plan.covered': 'Abgedeckt',
  'plan.addressedBy': 'Angegangen durch',
  'plan.noTask': 'Noch keine Aufgabe auf deiner Liste zielt direkt darauf ab.',
  'plan.worries.title': 'Und deine Sorgen?',
  'plan.worries.count_one': '{n} angekreuzt',
  'plan.worries.count_other': '{n} angekreuzt',
  'plan.worries.high': 'Platz {rank} für dich. Die Sorge ist berechtigt.',
  'plan.worries.mid': 'Platz {rank} für dich. Real, aber hinter größeren Dingen.',
  'plan.worries.low': 'Platz {rank} für dich. Weniger wichtig, als die meisten denken.',
  'plan.yourPlan': 'Dein Plan',
  'plan.tasksDone': '{done} von {total} Aufgaben erledigt · nur abgeschlossene Aufgaben zählen',
  'plan.startWith': 'Fang hiermit an',
  'plan.bucketCount': '{done} von {total} Aufgaben',
  'plan.footer': 'Fertig ist besser als perfekt. Speichere deinen Plan und mach die Einschätzung neu, wenn sich dein Leben ändert.',
  'plan.save': 'Plan als Datei speichern',
  'plan.startOwnAssessment': 'Eigene Einschätzung starten',
  'plan.tweak': 'Antworten anpassen',
  'plan.erase': 'Von vorn beginnen & alles löschen',

  // Task card on the plan page
  'card.doneLabel': 'Erledigt: {title}',
  'card.meta': '{time} · +{points} Pkt.',
  'card.steps': '{done}/{total} Schritte',
  'card.doFirst': 'Erledige zuerst „{title}“ →',
  'card.showLess': 'Weniger anzeigen',
  'card.why': 'Warum das wichtig ist',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'Heute erledigen',
  'milestone.week': 'Diese Woche',
  'milestone.later': 'Später',

  'badge.do-first.label': 'Fundament',
  'badge.do-first.hint': 'Andere Schutzmaßnahmen bauen darauf auf',
  'badge.best-value.label': 'Lohnt sich am meisten',
  'badge.best-value.hint': 'Der meiste Schutz für den Zeitaufwand',
  'badge.biggest-shield.label': 'Größter Schutzschild',
  'badge.biggest-shield.hint': 'Blockt das meiste Risiko auf deiner Liste',
  'badge.easiest.label': 'Leichtester Erfolg',
  'badge.easiest.hint': 'Der geringste Aufwand auf deiner Liste',

  'tier.name': 'Stufe {n}: {level}',
  'tier.level.0': 'Standard',
  'tier.level.1': 'Erhöht',
  'tier.level.2': 'Gezielt',
  'tier.0.summary':
    'Du bist den alltäglichen Gefahren ausgesetzt, die alle betreffen: Betrug, wiederverwendete Passwörter, verlorene Geräte. Die gute Nachricht: Eine kurze Liste langweiliger Gewohnheiten hält fast alles davon ab. Das Exotische kannst du getrost ignorieren.',
  'tier.1.summary':
    'Etwas verbindet dich mit echtem Geld oder öffentlicher Sichtbarkeit, deshalb werden einige Angreifer fähiger und hartnäckiger. Dein Plan ergänzt die Grundlagen um Redundanz und Privatsphäre.',
  'tier.2.summary':
    'Dein Profil bedeutet, dass einige Angreifer fähig und motiviert sind und sich gezielt für dich interessieren. Dein Plan setzt auf Struktur: unabhängige Schutzschichten, räumliche Trennung und Härtung, nicht nur bessere Gewohnheiten.',
  'tier.basis':
    'Bestimmt davon, wie viel Geld auf dem Spiel steht, wie sichtbar du bist, wie du arbeitest und reist und ob es früher schon einen SIM-Swap oder eine Kontoübernahme gab.',

  'persona.casual': 'Gelegentlicher Krypto-Halter',
  'persona.serious': 'Ernsthafter Krypto-Halter',
  'persona.high': 'Krypto-Halter mit hohem Vermögen',
  'persona.investor': 'Anleger',
  'persona.saver': 'Sparer',
  'persona.retirement': 'Altersvorsorge-Planer',
  'persona.public': 'Person des öffentlichen Lebens',
  'persona.semi': 'Teilweise öffentlich',
  'persona.risk': 'Gefährdeter Beruf',
  'persona.traveler': 'Vielreisender',
  'persona.family': 'Vorsorge für die Familie',
  'persona.everyday': 'Alltagsnutzer',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Betrug & falscher Support',
  'worry.hacking': 'Hacker, die in Konten einbrechen',
  'worry.banktakeover': 'Jemand räumt mein Bank- oder Depotkonto leer',
  'worry.investscam': 'Anlagebetrug & falsche Berater',
  'worry.identity': 'Identitätsdiebstahl',
  'worry.simswap': 'SIM-Swapping',
  'worry.malware': 'Schadsoftware & Viren',
  'worry.theft': 'Gestohlene Geräte oder Backups',
  'worry.coercion': 'Körperliche Bedrohung',
  'worry.loss': 'Selbst den Zugang verlieren',
  'worry.dataloss': 'Fotos & Dateien verlieren',
  'worry.vendor': 'Mein Wallet-Anbieter lässt mich im Stich',
  'worry.privacy': 'Andere erfahren, was ich besitze',

  // ── Task detail (page + sheet) ─────────────────────────────
  'task.buildsOn': 'Baut auf dieser Aufgabe auf:',
  'task.buildsOnAfter': 'Erledige das zuerst und komm dann hierher zurück.',
  'task.done': 'Erledigt',
  'task.need': 'Du brauchst:',
  'task.why': 'Warum das wichtig ist',
  'task.warning': 'Achtung.',
  'task.new': 'Neu in dem Thema?',
  'task.tools': 'Tools',
  'task.builtIn': 'Eingebaute Optionen',
  'task.goodPick': 'Gute erste Wahl',
  'task.lookFor': 'Woran du ein vertrauenswürdiges Angebot erkennst',
  'task.stepByStep': 'Schritt für Schritt',
  'task.howTo': 'So gehst du vor',
  'task.progress': '{done} von {total}',
  'task.progressDone': '{done} von {total} · Aufgabe abgeschlossen',
  'task.shortVersion': 'Die Kurzfassung',
  'task.defends': 'Schützt vor',

  'sheet.doneUndo': '✓ Erledigt · rückgängig',
  'sheet.markDone': 'Als erledigt markieren',
  'sheet.close': 'Schließen',
  'sheet.progress': 'Aufgabenfortschritt',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle': 'Kopiere einen Prompt, den du in jeden KI-Assistenten einfügen kannst, um mehr zu lernen',
  'promptbox.copied': 'Kopiert ✓',
  'promptbox.copyCompact': 'KI-Prompt kopieren',
  'promptbox.learn': 'Mehr mit KI lernen',
  'promptbox.copy': 'Prompt kopieren',
  'promptbox.help':
    'Füge das in ChatGPT, Claude, Gemini oder eine andere KI deiner Wahl ein und erhalte eine einsteigerfreundliche Anleitung genau für diese Aufgabe.',

  'prompt.intro':
    'Ich möchte lernen, wie ich diese Sicherheitsaufgabe richtig erledige. Sei mein geduldiger Sicherheitscoach, der in einfacher Sprache erklärt, für einen technischen Laien. Antworte bitte auf Deutsch.',
  'prompt.task': 'Meine Aufgabe: „{title}“ (Zeitbedarf: {time}).',
  'prompt.why': 'Warum sie wichtig ist: {why}',
  'prompt.steps': 'Die Schritte, denen ich folgen will:',
  'prompt.warning': 'Wichtiger Hinweis, den ich bekommen habe: {warning}',
  'prompt.defends': 'Sie schützt vor: {threats}.',
  'prompt.toolsHead': 'Tools, zwischen denen ich mich entscheide:',
  'prompt.toolsAsk':
    'Das richtige Tool zu wählen ist die Stelle, an der ich am ehesten hängen bleibe. Hilf mir bei der Entscheidung: Frag mich, welche Geräte und Betriebssysteme ich nutze, ob ich eine kostenlose oder Open-Source-Lösung bevorzuge oder ob ich für zusätzliche Funktionen gern etwas zahle, und welche Eigenschaften mir am wichtigsten sind (z. B. einfache Bedienung, Familienfreigabe, Synchronisierung über mehrere Plattformen, Audits, Support). Vergleiche dann die obigen Optionen genau anhand dieser Punkte, empfiehl mir die beste Wahl plus eine zweite Option und erkläre mir, wie ich mit deiner Empfehlung anfange.',
  'prompt.please': 'Bitte:',
  'prompt.ask.explain': 'Erkläre in einfachen Worten, warum diese Aufgabe wichtig ist und was ohne sie schiefgehen kann.',
  'prompt.ask.pick':
    'Hilf mir, aus der Liste das passende Tool zu wählen (frag mich zuerst nach meinen Geräten, meinem Budget und meinen Must-have-Funktionen).',
  'prompt.ask.walk': 'Führe mich Schritt für Schritt durch die Aufgabe und geh davon aus, dass ich völliger Anfänger bin.',
  'prompt.ask.mistakes': 'Warne mich vor den 2–3 häufigsten Fehlern, die Leute dabei machen.',
  'prompt.ask.verify': 'Sag mir, wie ich am Ende überprüfe, dass ich alles richtig gemacht habe.',
  'prompt.outro':
    'Verzichte auf Fachjargon, sei ermutigend und bleib unter ca. 400 Wörtern. Stell mir zuerst eine Rückfrage, wenn mein Gerät oder meine Situation die Anleitung verändert (z. B. iPhone oder Android, Mac oder Windows).',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'Deine Laterne',
  'lantern.pointsSuffix': '/ {max} Punkte',
  'lantern.next': '{points} Pkt. bis „{name}“',
  'lantern.lit': 'im Licht',
  'lantern.dark': 'noch im Dunkeln',
  'lantern.stage.unlit.name': 'Noch dunkel',
  'lantern.stage.unlit.sub': 'Jedes Risiko liegt noch im Dunkeln.',
  'lantern.stage.ember.name': 'Glut',
  'lantern.stage.ember.sub': 'Ein erster Funke. Mach weiter.',
  'lantern.stage.flickering.name': 'Flackernd',
  'lantern.stage.flickering.sub': 'Die Flamme hat gezündet.',
  'lantern.stage.glowing.name': 'Leuchtend',
  'lantern.stage.glowing.sub': 'Jetzt siehst du die größten Risiken.',
  'lantern.stage.radiant.name': 'Strahlend',
  'lantern.stage.radiant.sub': 'Dir entgeht so gut wie nichts mehr.',
  'lantern.stage.full.name': 'Hell erleuchtet',
  'lantern.stage.full.sub': 'Alle Aufgaben erledigt. Nichts liegt mehr im Dunkeln.',

  'rail.label': 'Fortschritt',
  'rail.unlock_one': 'Schließe noch {n} Aufgabe ab, um deinen Score zu sehen',
  'rail.unlock_other': 'Schließe noch {n} Aufgaben ab, um deinen Score zu sehen',
  'rail.unlocked': 'Sicherheits-Score freigeschaltet',
  'rail.bannerPartial':
    'Nur abgeschlossene Aufgaben zählen – einzelne Schritte bringen nichts, bis die ganze Aufgabe erledigt ist.',
  'rail.bannerAll': 'Alles auf deiner Liste ist erledigt.',
  'rail.gotIt': 'Verstanden',

  'cel.title': 'Hell erleuchtet.',
  'cel.aria': 'Score {score} von {score}',
  'cel.msg':
    'Jede Aufgabe auf deiner Liste ist erledigt. Sieh dir deinen Plan wieder an, wenn sich dein Leben ändert: ein neuer Job, ein höherer Kontostand, ein neues Handy.',
  'cel.close': 'Zurück zum Plan',
  'cel.save': 'Plan speichern',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Risikostufe · zieh am Regler',
  'dial.label': 'Risikostufe',
  'dial.valueText': '{name}, {n} von 3',
  'dial.mine': 'Das ist dein Ergebnis.',
  'dial.exploring': 'Du erkundest „{name}“. Dein Ergebnis bleibt „{mine}“.',
  'dial.backToMine': 'Zurück zu meinem Ergebnis',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Gedrückt halten, um alles zu löschen',
  'erase.erased': 'Gelöscht',
  'erase.almost': 'Gleich weg …',
  'erase.keep': 'Weiter gedrückt halten …',
  'erase.toast': 'Aus diesem Browser gelöscht',
  'erase.hint':
    'Halte einen Moment gedrückt, um deine Antworten und deinen Fortschritt aus diesem Browser zu löschen. Das lässt sich nicht rückgängig machen.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Etwas ist schiefgelaufen',
  'error.text':
    'Es ist ein unerwarteter Fehler aufgetreten. Deine Antworten bleiben in diesem Browser, lade die Seite also neu, um dort weiterzumachen, wo du aufgehört hast.',
  'error.reload': 'Neu laden',
  'notFound.title': 'Seite nicht gefunden',
  'notFound.text': 'Diese Seite gibt es nicht. Dein Plan und deine Antworten sind in diesem Browser weiterhin sicher.',
  'notFound.back': 'Zurück in Sicherheit',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'RiskLantern-Plan',
  'export.saved': 'Gespeichert am {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} Aufgabe',
  'export.tasks_other': '{n} Aufgaben',
  'export.pts': '+{points} Pkt.',
  'export.wtag.high': 'echtes Risiko',
  'export.wtag.mid': 'real',
  'export.wtag.low': 'geringer',
  'export.worry.high': 'Ja, das ist Platz {rank} von {total} für dich. Die Sorge ist berechtigt.',
  'export.worry.mid': 'Real, aber für dich nur Platz {rank} von {total} – hinter wahrscheinlicheren Dingen.',
  'export.worry.low':
    'Weniger wichtig, als die meisten annehmen – Platz {rank} von {total}. Dein Plan konzentriert sich zuerst auf anderes.',
  'export.scoreSuffix': '/ {max} Punkte',
  'export.progressNote':
    'Nur abgeschlossene Aufgaben zählen für den Score – einzelne Schritte abzuhaken bringt nichts, bis jeder Schritt der Aufgabe erledigt ist. Dein Fortschritt wird im Browser-Speicher dieser Datei gesichert.',
  'export.scoreNote':
    'Die {max} Punkte zeigen, wie viel von deinem eigenen Plan du geschafft hast, nicht wie sicher du absolut gesehen bist.',
  'export.reset': 'Alle Häkchen entfernen',
  'export.footer':
    'Nur Bildungszwecke, keine Finanz- oder professionelle Sicherheitsberatung. Erstellt mit RiskLantern.',
  'export.aiSummary': 'Mehr mit KI lernen – diesen Prompt kopieren',
  'export.defends': 'Schützt vor: {list}',
  'export.tools': 'Tools: {list}',
  'export.markDone': '„{title}“ als erledigt markieren',
  // Used by the script inside the exported file
  'export.js.tasksDone': '{done} von {total} Aufgaben erledigt.',
  'export.js.stepsDone': '{done} von {total}',
  'export.js.complete': 'erledigt',
  'export.js.locked_one':
    'Sicherheits-Score gesperrt – schließe noch {n} Aufgabe ab, um ihn zu sehen. Einzelne Schritte zählen erst, wenn die ganze Aufgabe erledigt ist.',
  'export.js.locked_other':
    'Sicherheits-Score gesperrt – schließe noch {n} Aufgaben ab, um ihn zu sehen. Einzelne Schritte zählen erst, wenn die ganze Aufgabe erledigt ist.',
  'export.js.confirm': 'Alle Häkchen in diesem Plan entfernen?',
}
