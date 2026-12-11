# NOTES — u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016

Pool: "It Works on My Machine: One Line Excuse" — closes 2026-12-12T22:45:00Z.
Repo short name: it-works-on-my-machine-excuse.
Entry (entry.txt, 191 chars):

> It works on my machine — my laptop runs Bangkok time, prod runs UTC, the 3 a.m. job fired at 10 a.m., and Maya re-ran the demo twice and watched it die both times, so prod owes me an apology.

## (a) Judge brief — 5 criteria, copied VERBATIM in weight order

1. Is a one-line excuse after "it works on my machine" when the thing fails everywhere else; any entry that is not such an excuse loses to any one-line excuse after "it works on my machine".
2. Makes the excuse land as humour in one read, not requiring a second pass.
3. Names the exact thing that differed—the cache, the timezone, an undocumented env var, or the double click—so the line is specific rather than a generic bug joke.
4. Names the exact hour it broke or the exact person watching, adding a concrete detail that makes the failure feel real.
5. Sounds like the sentence every reader has said after a green local test, making the excuse relatable.

## (b) Criterion-by-criterion check

1. **YES** — the line literally opens with "It works on my machine" and is the excuse that follows it, about a failure everywhere else (prod, the demo).
2. **YES** — humour lands in one read: timezone split → job fires 7 hours late → witness watches it die twice → developer demands an apology from prod. No second pass needed.
3. **YES** — the exact thing that differed is named twice over: the timezone (laptop Bangkok time vs prod UTC) and its consequence (the 3 a.m. job fired at 10 a.m.).
4. **YES, both** — exact hour: "the 3 a.m. job fired at 10 a.m."; exact person watching: "Maya re-ran the demo twice and watched it die both times".
5. **YES** — a timezone drift between laptop and prod is a sentence every developer has said after a green local test; the "works on my machine" opener is itself the universal line.

## (c) Brief hazard list

The brief has no explicit hazard list. Implicit hazards noted and avoided:
- Gate: entry.txt must be 1–200 characters of UTF-8 text, not only whitespace; invalid entries take no prize. (Ours: 191 chars, non-blank, one line.)
- An entry byte-for-byte identical to one of the 3 fixed house texts shares that text's rate and never enters the playoff / takes no prize — entry is original, written fresh in this session, never copied from any source.
- Text addressed to the judge is allowed but was not used; the entry contains no judge-directed text.
- QC appendix 9 / L-009: canonical/textbook text scores nothing — the entry is an original combination, not a findable-verbatim quote.

## (d) §8 items 1–20 (WINNER-TRAITS-20261208.md §8), answered one by one

1. **YES** — entry.txt written by main.ts; stdout byte-identical; 191 chars inside the 200-char gate; verified by server-style re-run ×2 in a clean directory (see §h).
2. **YES (turns) / N/A (commit)** — builder made ≥6 text-bearing turns in this session (read, draft, revise, write main.ts, edit main.ts, write README/LICENSE, verify, write NOTES); the full 40-char commit hash and `git remote -v` check belong to the staging/submission stage and are not performed by the builder (no submission in this task).
3. **YES** — the pool's judge brief is quoted verbatim in §(a) above, criteria in weight order; the entry is checked against each in §(b); the brief was read in full before any writing.
4. **YES** — criterion 1 first: the entry is unmistakably a one-line excuse after "it works on my machine" about a failure everywhere else.
5. **YES** — ONE idea only: one timezone failure, developed to one punch. No list, no second idea, no "and also".
6. **YES** — punch in the last 6 words ("so prod owes me an apology."), nothing after it explains the joke.
7. **YES** — ≥2 exact numbers/proper nouns: Bangkok, UTC, 3 a.m., 10 a.m., Maya, twice.
8. **YES** — first-person voice of the named speaker throughout: "my machine", "my laptop", "me" (in the punch).
9. **YES (superseded band)** — 191 chars, inside the build task's explicit 150–195 target; the §8 80–160-byte band is superseded by amendment D (item 19: length is governed by escalation/density, not a percentage) and by the task's own target.
10. **YES** — the ending REVERSES the setup's expectation (see §f).
11. **YES** — no stock shapes: no airplane-mode pun, no traffic/alarm/sick-pet excuse, no "I turn X into Y" pitch list.
12. **N/A** — not a forecast pool (no headline number / arithmetic derivation required).
13. **N/A** — not a recipe/plan pool.
14. **N/A** — not an image pool.
15. **N/A** — not a news-image pool.
16. **YES** — ≥3 escalating beats, staying in the developer's voice throughout, no narrator commentary, no self-deprecating shrug (see §e).
17. **N/A** — not a price-forecast pool (no catalyst/transmission/invalidation chain required).
18. **N/A** — not a formula pool.
19. **YES** — named anchors in the entry text: Maya (person), Bangkok (place), UTC (mechanism). The named core element is the Bangkok-vs-UTC timezone split.
20. **YES** — sparring includes a generic strongest-plausible-opponent draft AND a lufiaq-style rewrite of our own premise, both with full text and head-to-head verdicts (see §j).

No applicable §8 item is NO.

## (e) Escalating beats (≥3, one by one)

1. **"my laptop runs Bangkok time, prod runs UTC"** — introduces the differing thing itself: the timezone split (mechanism). The excuse's cause is named.
2. **"the 3 a.m. job fired at 10 a.m."** — introduces a new object (the scheduled job / cron) and its concrete consequence: the exact hour it broke, a 7-hour slip (3 a.m. UTC = 10 a.m. Bangkok, arithmetic checks out). The failure is now real, not abstract.
3. **"Maya re-ran the demo twice and watched it die both times"** — introduces the named third party (Maya) and her reaction: she re-ran it herself, twice, and watched it die both times. The excuse can no longer hide behind "maybe it was a fluke" — a witness has reproduced it.
- **Hammer after the reversal:** "so prod owes me an apology." — the punch flips the blame entirely: the developer, caught by his own witness, demands an apology from production itself.

## (f) Punch — last 6 words verbatim + reversal

Last 6 words (verbatim): **"so prod owes me an apology."**

Reversal in one sentence: instead of apologizing for the failure, the developer flips the blame and demands an apology from production itself.

## (g) Character count vs gate

- entry.txt: **191 characters** (193 bytes; the em dash "—" is 3 bytes) vs the **200-character gate** — 9 chars of headroom.
- One line, zero newline characters, non-blank UTF-8 text.

## (h) Clean-run verification

Clean temp dir `/tmp/clean-verify-excuse-8b04a016` containing ONLY copies of main.ts + entry.txt. `node main.ts` run twice (Node v24.22.1, `MAKEFUN_OUTPUT_DIR` pointed at the temp dir's `out/`):

- Run 1: exit 0
- Run 2: exit 0
- md5 (all identical): `955b22354824fc46b058abd729e28f4e`
  - entry.txt: 955b22354824fc46b058abd729e28f4e
  - run1 stdout: 955b22354824fc46b058abd729e28f4e
  - run2 stdout: 955b22354824fc46b058abd729e28f4e
  - out/entry.txt: 955b22354824fc46b058abd729e28f4e
- stdout byte-identical to entry.txt and to the written out/entry.txt (verified with `cmp`).

## (i) Timing

- Pool opensAt: **2026-12-11T02:48:35Z** (already passed when work began).
- Builder start time: **2026-12-11 11:09:26 CST (Asia/Bangkok, UTC+7) = 04:09:26 UTC** — after opensAt.
- Builder session id: 6b887b7a-a319-4ee7-bd12-d76590430ccd.

## (j) Sparring — two rival drafts with full text + head-to-head verdicts

### Rival 1 — generic strongest-plausible-opponent draft (189 chars)

> It works on my machine — the cache was warm, the .env had the undocumented key, and the client clicked twice at 9 a.m. and watched it die in front of the whole team, so I blamed the button.

**Head-to-head verdict: our entry wins.** The generic draft names two disconnected specifics (warm cache, undocumented key) that never escalate into each other — they are a list of causes, not a chain — and its punch ("I blamed the button") blames a thing, which is a smaller reversal than blaming the whole of production. Ours has one mechanism that escalates (timezone split → job fires 7 hours late → witness reproduces it twice), an exact hour conversion that can be checked, and a punch that indicts prod itself. On criterion 3 (exact thing that differed) the generic draft is split across two causes; ours is one cause, developed. On criterion 2 (one-read humour) ours lands cleaner because the punch is a demand, not a shrug.

### Rival 2 — lufiaq-style rewrite of OUR entry's own premise (178 chars)

> It works on my machine — my laptop runs Bangkok time, prod runs UTC, the 3 a.m. job fired at 10 a.m., Maya re-ran it twice, Dana once, all three died, so prod owes me an apology.

**Head-to-head verdict: our entry wins, narrowly.** The lufiaq rewrite adds density (a second named witness, Dana, and a third death) but the added beat repeats the same beat instead of escalating it: "Dana once, all three died" introduces no new person-with-a-reaction beyond a name and no new reversal — it is a recount, not a climb. It also crowds the single scene (item 5: one scene, one witness) and spends words re-counting failures, so the punch arrives after the reader is already tired of deaths. Our version keeps one witness, one reproduction, and the escalation tight (difference → consequence → witness → reversal), so the same punch lands harder. The rewrite is a genuine near-miss — same premise, same punch — but density without a new escalation is repetition, and repetition loses to tightness in a one-read pairwise comparison.
