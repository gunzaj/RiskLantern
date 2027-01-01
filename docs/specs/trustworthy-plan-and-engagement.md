# RiskLantern: a plan people trust, then reasons to come back

| | |
|---|---|
| **Status** | Draft for review |
| **Date** | 1 January 2027 |
| **Owner** | Gunther Zajic |
| **Audience** | Engineering and design |
| **Covers** | Release 1 in full, Releases 2 and 3 in enough detail to design, later ideas in brief |

## Problem

People come to RiskLantern to find out which risks are real for them and what to do first. In several cases the plan gets that wrong, or makes careful people feel they have done nothing.

- **The worst crypto mistakes can go unanswered.** Someone who keeps their recovery words in the cloud and has typed them online can get a plan with no task for either.
- **Good habits count for nothing.** A person with a password manager, passkeys and backups starts at 0 of 1000 with every top risk marked "Exposed".
- **Honest updates are punished.** Finish a task, update your answers to match, and the points disappear.
- **Old incidents look like emergencies.** A hack from years ago triggers "Act right now".

Once the plan is right, there is a second problem. Nothing brings people back, and the most interesting part of the product, how their answers change what an attacker can do, stays hidden.

### Evidence

| Finding | Result |
|---|---|
| Crypto profiles with a digital copy of their recovery words that get no task to fix it | 76% |
| Crypto profiles where at least one top-5 risk has no task | 61% |
| Bank-only profiles where at least one top-5 risk has no task | 18% |
| Crypto gaps where a matching task existed but did not make the list | 69% |
| Bank-only plans that put a task of an hour or less under "Later: Longer jobs" | 100% |
| Score after finishing four tasks, then updating the answers to match | 458 drops to 0 |

These figures come from 5,000 random bank-only profiles and 5,000 random crypto profiles, run through the current scoring with the full task list on. The last row is one hand-built profile. Random answers are NOT real users. The numbers show that the problems are systemic, not how many people hit them.

## Goals

1. Every dangerous answer leads to a task, and every top risk has either a task or a clear reason why it has none.
2. People see credit for what they already do before they see what is missing.
3. Being honest never costs points.
4. People can name their biggest risk and their first step within a minute of opening the plan.
5. People have a useful reason to return after the first visit.

## NOT in scope

- **Accounts, a backend, analytics or push notifications.** "Nothing leaves your browser" is the product's core promise.
- **Streaks, leaderboards and daily nudges.** They reward visits, not safety.
- **A measure of absolute safety.** 1000 points still means "plan completed".
- **A new visual style.** The current design stays.
- **New languages.** Every change ships in the six we have.

## Who this is for

| Person | Job to be done |
|---|---|
| **Newcomer** | When I worry about being hacked, tell me the one thing to do first, so I can stop guessing. |
| **Careful user** | When I have already done the basics, show me what is left, so I don't repeat work. |
| **Crypto holder who made a mistake** | When I have handled my recovery words badly, tell me plainly, so I can act before I lose money. |
| **Returning user** | When something in my life changes, show me what that means for my plan, so it stays useful. |
| **Family helper** | When I help a parent or partner, give me something simple to go through together. |

## Decision: how existing habits are rewarded

**Decided on 1 January 2027: existing good habits are rewarded.** This spec does that by showing them separately and starting the lantern partly lit.

| Option | Pros | Cons |
|---|---|---|
| **A. Separate credit and a partly lit lantern (this spec)** | Credit is visible at once. 1000 points keeps its meaning. | Two things to explain: light and points |
| B. Count habits in the 1000 points | One number | Careful users have fewer points left to earn, and two people with the same score did different things |
| C. Bonus points above 1000 | Feels generous | The maximum stops meaning anything |

The two measures:

- **Points** show how much of the plan is done. They start at 0.
- **Light** shows protection overall. It starts with existing habits and grows with each task.

### How the light works

- Existing habits give up to 40% of the light, in proportion to how many of the protections that apply are in place.
- Tasks fill the rest, in proportion to points.
- 1000 points always means a fully lit lantern.

Light = start + (1 - start) x points / 1000, where start = 0.4 x protections in place / protections that apply.

| Protections in place | Light at 0 points | Light at 500 points | Light at 1000 points |
|---|---|---|---|
| 0 of 8 | 0% | 50% | 100% |
| 6 of 8 | 30% | 65% | 100% |
| 8 of 8 | 40% | 70% | 100% |

The 40% is a starting value to test. The existing brightness curve still applies on top. The labels from "Dim spark" to "Full lantern" follow the light instead of the points, at the same thresholds: 15%, 40%, 65% and 90%.

### What counts as a protection

| Protection | Applies to | In place when |
|---|---|---|
| Password manager | Everyone | Used for all accounts |
| Second lock on email | Everyone | App code, phone prompt, passkey or security key |
| No login codes by text message | Everyone | No text codes for email or any money account |
| Automatic updates | Everyone | On for all devices |
| Automatic backup | Everyone | Everything is copied |
| Second lock on the main money account | People with a bank, investment or retirement account | App code, bank app prompt, passkey or security key |
| Payment alerts | People with any money account | On |
| Hardware wallet | People with $1,000 or more in crypto | Crypto is on a hardware wallet |
| Offline backup of recovery words | People who hold their own keys | More than one copy or a metal copy, and NO digital copy |
| Recovery words never typed | People who hold their own keys | "No, never" |
| Address checked on the device | Hardware wallet users who send crypto | Checked on the hardware wallet screen |

- "Not sure", partial and skipped answers do not count. They lead to a task where one fits.
- A passphrase is NOT on the list. It isn't right for everyone, and not having one shouldn't look like a failure.

## Release 1: a plan people can trust

P0 means the release does not ship without it.

### 1.1 Dangerous answers always get a task (P0)

**Problem:** The list holds 12 tasks at most, ranked by risk reduced per effort. A critical fix can fall off without anyone being told.

**Solution:** Some answers add their task before ranking starts.

| Answer | What the plan does |
|---|---|
| Recovery words typed into a website, form or chat, or given to someone | **Urgent:** move the crypto to a new wallet with new recovery words |
| Hardware wallet recovery words typed into a phone or computer | Task: move to a new wallet with new recovery words |
| Digital copy, $1,000 or more in crypto | Task: move to a new wallet, then delete the old copies |
| Digital copy, under $1,000 | Task: make a paper copy, then delete the digital one |
| No copy, or not sure where it is | Task: make a safe copy |

The current question only asks whether the words were *ever* typed. That is normal when restoring a wallet app, so "Yes" and "Not sure" need a follow-up: **"Where did you type them?"**

**Acceptance criteria**

- Every answer in the table produces its task, whatever the other answers are.
- Required tasks take the place of the lowest-ranked optional tasks. The list stays at 12 or fewer.
- Typing the words into the person's own wallet app, with no hardware wallet in use, does NOT trigger a warning.
- The new-wallet task tells people to create new recovery words and NOT restore the old ones.
- The new-wallet task tells people to keep the old words until all funds have arrived.
- If the plan already includes buying a hardware wallet, the non-urgent move becomes part of that task. The urgent move never waits for a delivery.
- Saved plans with "Yes" or "Not sure" and no follow-up answer show a prompt to answer it.

### 1.2 Every top risk has an answer (P0)

**Problem:** A risk with no linked task shows "Exposed" forever, even when the person already handles it well.

**Solution:** Each top-5 risk gets at least one task when a suitable one exists. Statuses reflect habits as well as tasks.

| Status | When |
|---|---|
| **Needs work** | No habit in place and no linked task done |
| **Partly covered** | At least one habit in place or linked task done, with steps left |
| **Covered** | No steps left, and at least one habit or finished task protects against it |
| **No extra step needed** | No step fits this person. One sentence says why |

**Acceptance criteria**

- No top-5 risk shows "Needs work" without a linked task.
- Finishing every task leaves no top-5 risk on "Needs work" or "Partly covered".
- "Covered" is explained as "every step we recommend is in place", NOT as "this can't happen".
- A habit lowers the likelihood of the risk it protects against. Today, using a password manager everywhere does not lower "Reused and leaked passwords" at all.

### 1.3 Credit for good habits (P0)

**Problem:** Careful people open their plan and see zero.

**Solution:** The plan opens with what is already in place, using the protections and light described above.

**Acceptance criteria**

- The number of protections in place appears before the list of risks, and people can open it to see which ones.
- With none in place, the plan shows an encouraging first step instead of "0 protections".
- A person with a bank account and all seven protections that apply to them starts at 40% light and 0 points.
- A habit counts once. A task finished in the plan stays a finished task and does not also become an existing protection.
- The saved file and score card use the same light and statuses as the plan.

### 1.4 Honest updates never cost points (P0)

**Problem:** When an answer changes to match a finished task, the task leaves the plan and takes its points along.

**Solution:** Finished tasks stay in the plan as done and keep their place.

**Acceptance criteria**

- Finishing tasks and then updating only the matching answers leaves the score unchanged.
- That update adds no new tasks, unless an answer triggers a required task from 1.1.
- If a new answer adds risks, such as holding crypto for the first time, the score may drop. The plan then says how many tasks were added and why.
- If an answer shows that a habit has stopped, its task returns as open.

### 1.5 Emergencies are only for recent incidents (P0)

**Problem:** We ask whether something *ever* happened, then treat it as happening now.

**Solution:** People who pick a scam, a hacked account or a stolen device also see: **"Which of these happened in the last 30 days?"** It lists only what they picked, plus "None".

**Acceptance criteria**

- Only recent incidents show "Act right now", and only with the guides that match.
- Older incidents still raise the related risk.
- Saved plans without an answer to the new question are treated as older.
- The "Active emergency" switch goes away. All incident guides are reachable from the "Hacked?" page, without a plan.

### 1.6 Show what to skip (P0)

**Problem:** The landing page promises "what you can safely skip". The advice on antivirus, VPNs and password changes is written and translated, but it never appears.

**Solution:** A visible section, "What you can skip".

**Acceptance criteria**

- It shows the three general items and any steps not needed at the person's risk level, each with a reason.
- It is separate from existing protections.
- The number on the "building your plan" screen matches what the plan shows.
- High-risk people only see skip advice that is safe for them.

### 1.7 Time labels mean what they say (P0)

**Problem:** A five-minute task can sit under "Later: Longer jobs".

**Acceptance criteria**

- "Do today" has up to four tasks of 15 minutes or less.
- "This week" has every other task of an hour or less.
- "Later" has only tasks longer than an hour, plus tasks that depend on one. Those name what they are waiting for.

### 1.8 First step first, in plain words (P0)

**Problem:** On mobile, five red labels come before the first useful action.

**Acceptance criteria**

- On a common phone size, "Start here" is visible without scrolling.
- The order is: protections in place, first step, risks, tasks, what to skip, everything else.
- Task category labels are explained wherever a legend shows them.
- Copy that explains design choices is gone, for example "Pinned at the top so an active incident is never buried".
- Time left reads the same everywhere. Today the page says both "about 7 hours" and "405 min".

### 1.9 Back up our own trust claims (P0)

**Acceptance criteria**

- **Disclosure.** The hardware wallet task says the maker of RiskLantern works at Trezor. Trezor is the only wallet marked "Good pick", and nothing says this today.
- **Source code.** The landing page link works for everyone. The repo is private right now, so visitors can't "Verify the source code on GitHub". Make it public or remove the claim.
- **Saved file.** The note says the file "holds your answers", but it does not contain them. Correct the note now and update it again with 2.2.

### 1.10 More steps for those who want them (P1)

**Problem:** Only people at the Everyday level can open more steps. Everyone else never learns that other tasks were left out.

**Acceptance criteria**

- Every risk level can open the remaining steps that apply.
- Extra steps are optional and do not change the 1000 points.

## Release 2: a better first minute and a reason to return

### 2.1 The reveal

**Problem:** Comparing what people fear with what is likely is our most surprising insight. It sits in a closed section.

**Solution:** The plan opens with it. Example: "You worry about being robbed. Your real number one is scams."

**Acceptance criteria**

- It uses the person's own worries and ranking.
- If their worry is their top risk, it says they are right.
- With no worries or "Not sure", it names the top risk only.
- It never makes fun of a worry or calls a risk impossible.
- It leads straight to the first step.

### 2.2 Restore a saved plan

**Problem:** A new phone or a cleared browser means starting over. The saved file can't be loaded back.

**Solution:** One file that works offline and can also be loaded into RiskLantern.

**Acceptance criteria**

- Loading a file brings back answers, finished tasks and the score.
- People confirm before it replaces an existing plan.
- A damaged or unrelated file changes nothing and gives a clear message.
- A file from an older version loads what still applies and says what was left out.
- The app treats the file as untrusted. It reads known answers and tasks only, and never runs anything in it.
- People see that the file now contains their answers BEFORE they save it.
- People see that ticks made in the offline file after saving do not come along.

### 2.3 Check-up

**Problem:** The only reason to return is a calendar file set six months ahead.

**Solution:** A two-minute check-up that asks what changed: accounts, devices, money, incidents and habits that may have slipped.

**Acceptance criteria**

- It is offered on the first visit at least 90 days after the plan was made or last checked. People can start it any time.
- It asks six questions at most and skips what does not apply.
- It ends with what changed in the plan, or a clear "nothing to do".
- The lantern does NOT dim because time passed.
- The date of the last check-up stays on the device and is removed by "Erase everything".

## Release 3: "What if?" prototype

**Problem:** A task list tells people what to do. It does not show what each step would prevent.

**Solution:** A short, interactive story built from the person's own answers. We prototype ONE scenario first: **"Your phone is stolen tonight."** It fits almost everyone.

| Moment | What decides the outcome |
|---|---|
| The thief tries to open the phone | Screen lock. The assessment doesn't ask, so the story does |
| They open your email to reset passwords | Second lock on email |
| They wait for login codes by text | Text message codes, phone number PIN |
| They try your money accounts | Second lock on money accounts, payment alerts |
| You want your photos back | Automatic backup |

**Acceptance criteria**

- Each moment shows one of three outcomes: stopped by something you already do, stopped once you finish a task, or still open.
- Each open moment links to the task that stops it. If there is none, the story says so.
- Finishing a task changes the story the next time it is opened.
- The story always ends with one next step.
- It is calm and factual. No countdowns, no gore, no invented statistics.
- Answers given inside the story stay on the device.

**Test before building more:** run it with five people who are not security experts.

- **Continue** if at least four can say, in their own words, which step would have stopped the thief, and at least three open a task without being asked.
- **Stop or rethink** if people leave more scared but unsure what to do.

If it works, the next scenarios are a fake call from the bank, a house fire, and a cloned family voice asking for money.

## Later ideas

Ranked by strategic fit. Each needs its own spec.

1. **Scam challenge.** Ten messages, real and fake, playable from the landing page without the assessment. Today's drill has three messages inside two Learn articles. No real brands.
2. **Help someone you love.** A guided version for going through the plan with a parent or partner, with a page to print. The hard part is keeping two people's plans apart and private on one device.

## Priority

| Order | Item | Impact | Effort |
|---|---|---|---|
| 1 | 1.1 Dangerous answers | High | M |
| 2 | 1.2 Every top risk has an answer | High | M |
| 3 | 1.3 Credit for good habits | High | M |
| 4 | 1.4 Honest updates | High | M |
| 5 | 1.5 Recent incidents only | High | S |
| 6 | 1.9 Trust claims | High | S |
| 7 | 1.8 First step first | Medium | S |
| 8 | 1.6 What to skip | Medium | S |
| 9 | 1.7 Time labels | Medium | S |
| 10 | 2.1 Reveal | High | S |
| 11 | 2.2 Restore | Medium | M |
| 12 | 2.3 Check-up | Medium | M |
| 13 | 3 "What if?" prototype | High, unproven | M |
| 14 | 1.10 More steps | Low | S |

Build 1.1 to 1.4 together. They all change how the plan is put together, and doing them one by one means reworking the same logic four times.

## Success metrics

We have no analytics, on purpose. So we measure the plan with automated checks and the experience with people.

| Metric | Today | Target | How |
|---|---|---|---|
| Dangerous answers from 1.1 without their task | 76% for digital copies | 0% | Automated check on 10,000 generated profiles |
| Profiles with an unexplained top-5 risk | 61% crypto, 18% bank-only | 0% | Same check |
| Plans with a task under the wrong time label, leaving out tasks that wait on a longer one | 65% crypto, over 99% bank-only | 0% | Same check |
| Points lost when only matching answers change | 458 to 0 in our test case | 0 | Automated check |
| People who can name their top risk and first step within a minute | Not measured | 4 of 5 | Usability test |
| Careful users who say the plan recognises what they already do | Not measured | 4 of 5 | Usability test |

Run the usability test on today's version first. Otherwise we have nothing to compare with.

## Dependencies and constraints

- **Security review.** All wording and rules in 1.1 need review by someone who knows wallet recovery. Wrong advice here can lose people money.
- **Translations.** Every new text ships in English, German, Spanish, French, Portuguese and Italian.
- **Existing users.** Saved answers and progress must survive each release.
- **Privacy.** No outside requests, no accounts, no tracking.
- **Accessibility.** Keyboard use, screen readers and reduced motion keep working. Status is never shown by colour alone.

## Open questions

**Blocking Release 1**

| Question | Who answers | Starting point |
|---|---|---|
| Is $1,000 the right line for telling someone with a digital copy to move to a new wallet? | Security reviewer | Yes, it matches our existing holdings ranges |
| Which skip advice is unsafe for high-risk or frequently travelling people? | Security reviewer | Hide the VPN item for both |
| Do we make the repo public or remove the claim? | Gunther | Make it public, after checking the history for anything private |
| Should Trezor stay marked "Good pick" once the disclosure is there? | Gunther | Remove the mark and describe what each wallet suits |

**Can be answered along the way**

| Question | Who answers | Starting point |
|---|---|---|
| Do people understand light and points as two different things? | Design, usability test | If not, show points only inside the plan |
| Is 40% the right maximum starting light? | Design | Test with a careful user and a newcomer |
| Is 90 days the right gap for a check-up? | Gunther | Keep 90 days, adjust after feedback |
| How can people send feedback without tracking? | Gunther | A plain email or GitHub link |

## Next steps

1. Review this spec and answer the four blocking questions.
2. Run a short usability test on today's version as a baseline.
3. Get the recovery-words rules in 1.1 reviewed.
4. Build 1.1 to 1.4 together, then the rest of Release 1.
