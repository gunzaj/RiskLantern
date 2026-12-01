// English UI strings. This file is the source of truth for every key: the other
// locales are typed `Record<UiKey, string>`, so a missing key is a compile error.
//
// Conventions
// - `{name}` is a placeholder filled in at runtime. Keep placeholders verbatim in translations.
// - Keys ending in `_one` / `_other` are plural forms, picked with Intl.PluralRules.
// - Tool and product names (Bitwarden, ChatGPT, …) are never translated.
export const en = {
  // ── Page metadata ──────────────────────────────────────────
  'meta.title': 'RiskLantern: Find your real risks, protect what matters',
  'meta.description':
    'RiskLantern helps you figure out which security threats actually apply to you, then gives you a short, prioritized plan for what to do and what to safely skip. Built mainly for crypto self-custody. Free, private, nothing leaves your browser.',

  // ── Shared ─────────────────────────────────────────────────
  'lang.label': 'Language',
  'brand.home': 'RiskLantern home',

  // ── Landing ────────────────────────────────────────────────
  'landing.start': 'Start →',
  'landing.eyebrow': 'Free · Private · About 3 minutes',
  'landing.title': 'Your personal security plan.',
  'landing.lead':
    'Answer a few questions about your accounts, savings and crypto. RiskLantern shows which threats really apply to you, what to fix first, and what you can safely skip.',
  'landing.ctaResume': 'Resume the assessment',
  'landing.ctaStart': 'Start the assessment',
  'landing.ctaPlan': 'Back to your plan',
  'landing.retake': 'Retake the assessment',
  'landing.trust': 'No account · No tracking · Answers stay in your browser',
  'landing.sample': 'Just looking? See a sample plan →',
  'landing.how': 'See how it works',
  'landing.stepsLabel': 'How it works',
  'landing.step1.title': 'Answer a few questions',
  'landing.step1.text':
    'About your accounts, bank, investments and crypto. You only get the questions that apply to you.',
  'landing.step2.title': 'See what really threatens you',
  'landing.step2.text':
    'Scams, hacks, lost access: ranked by how likely they are for you, not by scary headlines.',
  'landing.step3.title': 'Follow a short to-do list',
  'landing.step3.text':
    'A dozen steps at most, each with a time estimate. Tick them off toward 1000 points.',
  'landing.why.title': 'You don’t need to do everything.',
  'landing.why.text':
    'Most security advice tells you to do it all. But every protection answers a specific threat, and not every threat is yours. RiskLantern asks what security professionals ask: what do you have, who would want it, and how likely is an attack? Then it picks only the steps that fit you.',
  'landing.why.quote':
    '“If a protection is painful and the attack it stops is rarer than the mistakes it causes, it is the wrong protection.”',
  'landing.why.cite': 'The threat-modeling golden rule, after Shostack, OWASP & EFF',
  'landing.privacy.title': 'Private by design',
  'landing.privacy.text':
    'No server, no account, no analytics. Your answers are saved only in this browser, until you erase them from your plan.',
  'landing.footer':
    'Educational guidance only. Draws on public guidance from NCSC, CISA, EFF and NIST.',

  // ── Assessment ─────────────────────────────────────────────
  'assessment.title': 'Assessment',
  'assessment.back': '← Back',
  'assessment.sections': 'Sections',
  'assessment.progress': 'Assessment progress',
  'assessment.groupPos': '{group} · {n} of {total}',
  'assessment.questionOf': 'question {n} of ~{total}',
  'assessment.hintSingle': 'Pick one, or skip if it doesn’t apply',
  'assessment.hintRequired': 'Pick one',
  'assessment.hintMulti': 'Pick all that apply',
  'assessment.examples.show': 'More examples',
  'assessment.examples.hide': 'Hide examples',
  'assessment.examples.label': 'Examples of {label}',
  'assessment.skipShow': 'Skip & show my plan',
  'assessment.show': 'Show my plan',
  'assessment.skip': 'Skip →',
  'assessment.continue': 'Continue →',
  'group.basics': 'Basics',
  'group.about': 'About you',
  'group.money': 'Money',
  'group.worries': 'Worries',
  'group.crypto': 'Crypto',

  // ── Build screen ───────────────────────────────────────────
  'build.title.running': 'We’re building your plan',
  'build.title.sealing': 'Sealing it up…',
  'build.title.done': 'You’re all set',
  'build.sub.running': 'Everything stays on this device.',
  'build.sub.done': 'Your plan is ready.',
  'build.skip': 'Skip',
  'build.show': 'Show my plan →',

  // ── Plan page ──────────────────────────────────────────────
  'plan.pageTitle': 'Your plan',
  'plan.samplePageTitle': 'Sample plan',
  'plan.editAnswers': 'Edit answers',
  'plan.startOwn': 'Start your own',
  'plan.pdf': 'PDF',
  'plan.pdfLabel': 'Print or save as PDF',
  'plan.sampleBanner': 'This is a sample plan — explore freely, nothing is saved.',
  'plan.backHome': '← Back to home',
  'plan.startOwnAssessmentLink': 'Start your own assessment →',
  'plan.heading': 'Your risks, ranked.',
  'plan.covered': 'Covered',
  'plan.addressedBy': 'Addressed by',
  'plan.noTask': 'No task on your list targets this directly yet.',
  'plan.worries.title': 'What about your worries?',
  'plan.worries.count_one': '{n} checked',
  'plan.worries.count_other': '{n} checked',
  'plan.worries.high': '#{rank} for you. Worth the worry.',
  'plan.worries.mid': '#{rank} for you. Real, but behind bigger things.',
  'plan.worries.low': '#{rank} for you. Lower than most expect.',
  'plan.yourPlan': 'Your plan',
  'plan.tasksDone': '{done} of {total} tasks done · only finished tasks score',
  'plan.startWith': 'Start with this',
  'plan.bucketCount': '{done} of {total} tasks',
  'plan.footer': 'Finish beats perfect. Save your plan, and re-run when life changes.',
  'plan.save': 'Save plan as file',
  'plan.startOwnAssessment': 'Start your own assessment',
  'plan.tweak': 'Tweak answers',
  'plan.erase': 'Start over & erase everything',

  // Task card on the plan page
  'card.doneLabel': 'Done: {title}',
  'card.meta': '{time} · +{points} pts',
  'card.steps': '{done}/{total} steps',
  'card.doFirst': 'Do “{title}” first →',
  'card.showLess': 'Show less',
  'card.why': 'Why this matters',

  // ── Milestones, badges, tiers, personas ────────────────────
  'milestone.today': 'Do today',
  'milestone.week': 'This week',
  'milestone.later': 'Later',

  'badge.do-first.label': 'Foundation',
  'badge.do-first.hint': 'Other protections build on this one',
  'badge.best-value.label': 'Best value',
  'badge.best-value.hint': 'Most protection for the time it takes',
  'badge.biggest-shield.label': 'Biggest shield',
  'badge.biggest-shield.hint': 'Blocks the most risk on your list',
  'badge.easiest.label': 'Easiest win',
  'badge.easiest.hint': 'Least effort on your list',

  'tier.name': "Risk level: {level}",
  'tier.level.0': "Everyday",
  'tier.level.1': "Medium",
  'tier.level.2': "High",
  'tier.0.summary':
    'You face the everyday threats everyone faces: scams, reused passwords, lost devices. The good news: a short list of boring habits blocks nearly all of it. You can safely ignore the exotic stuff.',
  'tier.1.summary': "You have real money at stake or are easier to find than most people, so criminals have more reason to put effort into you. Your plan adds backups and privacy on top of the basics.",
  'tier.2.summary': "Because of who you are or what you own, some attackers may go after you in particular, with skill and patience. Your plan goes beyond good habits: several separate layers of protection, kept in different places.",
  'tier.basis': "Set by how much money is at stake, how visible you are, your work and travel, and whether your phone number or an account was ever taken over.",

  'persona.casual': 'Casual holder',
  'persona.serious': 'Serious holder',
  'persona.high': 'High-value holder',
  'persona.investor': 'Investor',
  'persona.saver': 'Saver',
  'persona.retirement': 'Retirement planner',
  'persona.public': 'Public figure',
  'persona.semi': 'Semi-public',
  'persona.risk': 'At-risk profession',
  'persona.traveler': 'Frequent traveler',
  'persona.family': 'Family planner',
  'persona.everyday': 'Everyday user',

  // How each worry the user picked is named on the plan page
  'worry.phishing': 'Scams & fake support',
  'worry.hacking': 'Hackers breaking into accounts',
  'worry.banktakeover': 'Someone draining my bank / broker',
  'worry.investscam': 'Investment scams & fake advisors',
  'worry.identity': 'Identity theft',
  'worry.simswap': "Someone taking over my phone number",
  'worry.malware': 'Malware & viruses',
  'worry.theft': 'Devices or backups stolen',
  'worry.coercion': "Being threatened or robbed",
  'worry.loss': 'Losing access myself',
  'worry.dataloss': 'Losing photos & files',
  'worry.vendor': 'My wallet company failing me',
  'worry.privacy': 'People finding out what I hold',

  // ── Task detail (sheet) ───── ─────────────────────────────
  'task.buildsOn': 'This builds on',
  'task.buildsOnAfter': 'Do that first, then come back here.',
  'task.done': 'Done',
  'task.need': 'You’ll need:',
  'task.why': 'Why this matters',
  'task.warning': 'Heads up.',
  'task.new': 'New to this?',
  'task.tools': 'Tools',
  'task.builtIn': 'Built-in options',
  'task.goodPick': 'Good first pick',
  'task.lookFor': 'How to spot a trustworthy one',
  'task.stepByStep': 'Step by step',
  'task.howTo': 'How to do it',
  'task.progress': '{done} of {total}',
  'task.progressDone': '{done} of {total} · task complete',
  'task.shortVersion': 'The short version',
  'task.defends': 'Defends against',

  'sheet.doneUndo': '✓ Done · undo',
  'sheet.markDone': 'Mark done',
  'sheet.close': 'Close',
  'sheet.progress': 'Task progress',

  // ── "Learn more with AI" prompt box ────────────────────────
  'promptbox.copyTitle': 'Copy a prompt you can paste into any AI assistant to learn more',
  'promptbox.copied': 'Copied ✓',
  'promptbox.copyCompact': 'Copy AI prompt',
  'promptbox.learn': 'Learn more with AI',
  'promptbox.copy': 'Copy prompt',
  'promptbox.help':
    'Paste this into ChatGPT, Claude, Gemini, or any AI you like for a beginner-friendly walkthrough of this exact task.',

  // The prompt itself. It is pasted into an AI assistant, so the translation
  // should be written in the target language: the AI then answers in it.
  'prompt.intro':
    'I want to learn how to do this security task properly. Act as a patient, plain-language security coach for a non-technical beginner.',
  'prompt.task': 'My task: "{title}" (time needed: {time}).',
  'prompt.why': 'Why it matters: {why}',
  'prompt.steps': 'The steps I plan to follow:',
  'prompt.warning': 'Important warning I was given: {warning}',
  'prompt.defends': 'It defends against: {threats}.',
  'prompt.toolsHead': 'Tools I am choosing between:',
  'prompt.toolsAsk':
    'Choosing the right tool is where I am most likely to get stuck, so help me decide: ask me what devices and operating systems I use, whether I prefer a free or open-source option or don\'t mind paying a little for extra features, and which features matter most to me (e.g. ease of use, family sharing, cross-platform sync, audits, support). Then compare the options above on exactly those points, recommend the best fit for me plus one runner-up, and tell me how to get started with your pick.',
  'prompt.please': 'Please:',
  'prompt.ask.explain': 'Explain in simple terms why this task matters and what goes wrong without it.',
  'prompt.ask.pick':
    'Help me pick the right tool from the list (ask about my devices, budget, and must-have features first).',
  'prompt.ask.walk': 'Walk me through the task step by step, assuming I am a complete beginner.',
  'prompt.ask.mistakes': 'Warn me about the 2-3 most common mistakes people make with this.',
  'prompt.ask.verify': 'Tell me how to verify I did it correctly when I\'m done.',
  'prompt.outro':
    'Keep it jargon-free, encouraging, and under ~400 words. Ask me one clarifying question first if my device or situation changes the instructions (e.g. iPhone vs Android, Mac vs Windows).',

  // ── Lantern, progress rail, celebration ────────────────────
  'lantern.eyebrow': 'Your lantern',
  'lantern.pointsSuffix': '/ {max} points',
  'lantern.next': '{points} pts to {name}',
  'lantern.lit': 'lit',
  'lantern.dark': 'dark',
  'lantern.stage.unlit.name': 'Unlit',
  'lantern.stage.unlit.sub': 'Every risk is still in the dark.',
  'lantern.stage.ember.name': 'Ember',
  'lantern.stage.ember.sub': 'A first spark. Keep going.',
  'lantern.stage.flickering.name': 'Flickering',
  'lantern.stage.flickering.sub': 'The flame has caught.',
  'lantern.stage.glowing.name': 'Glowing',
  'lantern.stage.glowing.sub': 'You can see the biggest risks now.',
  'lantern.stage.radiant.name': 'Radiant',
  'lantern.stage.radiant.sub': 'Almost nothing hides from you.',
  'lantern.stage.full.name': 'Fully lit',
  'lantern.stage.full.sub': 'Every task done. Nothing left in the dark.',

  'rail.label': 'Progress',
  'rail.unlock_one': 'Complete {n} more task to reveal your score',
  'rail.unlock_other': 'Complete {n} more tasks to reveal your score',
  'rail.unlocked': 'Security score unlocked',
  'rail.bannerPartial':
    'Only finished tasks count — single steps add nothing until the whole task is done.',
  'rail.bannerAll': 'Everything on your list is done.',
  'rail.gotIt': 'Got it',

  'cel.title': 'Fully lit.',
  'cel.aria': 'Score {score} out of {score}',
  'cel.msg':
    'Every task on your list is done. Revisit your plan when life changes: a new job, a bigger balance, a new phone.',
  'cel.close': 'Back to plan',
  'cel.save': 'Save plan',

  // ── Risk dial ──────────────────────────────────────────────
  'dial.eyebrow': 'Risk level · drag the dial',
  'dial.label': 'Risk level',
  'dial.valueText': '{name}, {n} of 3',
  'dial.mine': 'This is your result.',
  'dial.exploring': 'Exploring “{name}”. Your result stays {mine}.',
  'dial.backToMine': 'Back to mine',

  // ── Hold to erase ──────────────────────────────────────────
  'erase.label': 'Hold to erase everything',
  'erase.erased': 'Erased',
  'erase.almost': 'Almost gone…',
  'erase.keep': 'Keep holding…',
  'erase.toast': 'Erased from this browser',
  'erase.hint':
    'Hold for a moment to erase your answers and progress from this browser. This cannot be undone.',

  // ── Error and not-found pages ──────────────────────────────
  'error.title': 'Something went wrong',
  'error.text':
    'An unexpected error occurred. Your answers stay in this browser, so reload to pick up where you left off.',
  'error.reload': 'Reload',
  'notFound.title': 'Page not found',
  'notFound.text': 'That page doesn\'t exist. Your plan and answers are still safe in this browser.',
  'notFound.back': 'Back to safety',

  // ── Exported plan file ─────────────────────────────────────
  'export.docTitle': 'RiskLantern plan',
  'export.saved': 'Saved {date} · {tier} · {tasks}',
  'export.tasks_one': '{n} task',
  'export.tasks_other': '{n} tasks',
  'export.pts': '+{points} pts',
  'export.wtag.high': 'real risk',
  'export.wtag.mid': 'real',
  'export.wtag.low': 'lower',
  'export.worry.high': 'Yes, this is #{rank} of {total} for you. Worth the worry.',
  'export.worry.mid': 'Real, but only #{rank} of {total} for you — behind more likely things.',
  'export.worry.low':
    'Lower than most people assume — #{rank} of {total}. Your plan focuses elsewhere first.',
  'export.scoreSuffix': '/ {max} points',
  'export.progressNote':
    'Only finished tasks count toward the score — ticking single steps does nothing until every step of that task is done. Your progress is saved in this file\'s browser storage.',
  'export.scoreNote':
    'The {max} points measure how much of your own plan you have finished, not how safe you are in absolute terms.',
  'export.reset': 'Uncheck everything',
  'export.footer':
    'Educational guidance only, not financial or professional security advice. Generated by RiskLantern.',
  'export.aiSummary': 'Learn more with AI — copy this prompt',
  'export.defends': 'Defends against: {list}',
  'export.tools': 'Tools: {list}',
  'export.markDone': 'Mark "{title}" as done',
  // Used by the script inside the exported file
  'export.js.tasksDone': '{done} of {total} tasks done.',
  'export.js.stepsDone': '{done} of {total}',
  'export.js.complete': 'done',
  'export.js.locked_one':
    'Security score locked — complete {n} more task to reveal it. Single steps don’t count until the whole task is done.',
  'export.js.locked_other':
    'Security score locked — complete {n} more tasks to reveal it. Single steps don’t count until the whole task is done.',
  'export.js.confirm': 'Uncheck every item in this plan?',

  // Plain-language and plan page additions
  'plan.skip.title': "What you can safely skip",
  'plan.skip.intro': "Advice you will hear a lot, and why it is not on your list.",
  'plan.skip.antivirus': "Paying for antivirus. The protection built into your phone and computer is enough for most people.",
  'plan.skip.vpn': "A VPN for everyday browsing. It does not stop scams or stolen passwords.",
  'plan.skip.rotate': "Changing passwords every few months. A password you use in only one place needs changing only after a leak.",
  'plan.skip.level': "Not needed at your risk level:",
  'plan.have.title': "What you already do well",
  'plan.have.intro': "Your answers show these are covered, so they are not on your list:",
  'plan.more.show_one': "Show {n} more step",
  'plan.more.show_other': "Show {n} more steps",
  'plan.more.hide': "Back to the short plan",
  'plan.more.note': "Your plan starts with the steps that matter most. There is more if you want it.",
  'plan.help.title': "Think you have been hacked or scammed?",
  'plan.help.1': "Change the password of the affected account, and of your email, from a device you trust.",
  'plan.help.2': "If money is involved, call your bank or card company right away, on the number printed on your card.",
  'plan.help.3': "Sign out all other devices in that account's security settings.",
  'plan.help.4': "Never pay anyone who offers to get your money back. That is a second scam.",
  'plan.likely': "Likely",
  'plan.harm': "Harm",
  'plan.meterLabel': "How likely: {l} of 3. How much harm: {h} of 3.",
  'plan.level': "Your risk level · {level}",
  'plan.levelWhy': "What this means",
  'plan.tasksShort': "{done} of {total} tasks",
  'card.open': "Steps, tools and help →",
  'plan.donePile_one': "Done · {n} task",
  'plan.donePile_other': "Done · {n} tasks",
  'plan.bucketCleared': "“{name}” is cleared. Nice work.",
  'plan.stageToast': "Your lantern: {name}",
  'assessment.sectionDone': "{group} done",
  'assessment.minLeft': "About {n} min left",
  'build.fact.risks_one': "risk that fits you",
  'build.fact.risks_other': "risks that fit you",
  'build.fact.steps_one': "step to take",
  'build.fact.steps_other': "steps to take",
  'build.fact.skips_one': "thing you can skip",
  'build.fact.skips_other': "things you can skip",
  'landing.demo.sub': "Quick steps for today",

  // Answers page: all questions on one screen
  'answers.title': "Your answers",
  'answers.lead': "Change anything that is no longer right. Your plan updates when you save.",
  'answers.backToPlan': "← Back to my plan",
  'answers.save': "Save and update my plan",
  'answers.cancel': "Cancel",
  'answers.changes': "Changes: {n}",
  'answers.noChanges': "No changes yet",
  'answers.missing': "Still to answer: {n}",
  'answers.pick': "Pick an answer",
  'answers.new': "New question",
  'answers.oneByOne': "Go through the questions one by one",
} as const

export type UiKey = keyof typeof en
