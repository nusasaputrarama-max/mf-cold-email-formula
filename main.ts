// mf-cold-email-formula — one reusable cold-email formula any sales team
// can copy, fill in the [brackets], and send. Node stdlib only.
// Writes the formula to /output/entry.txt (or $ENTRY_OUTPUT).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA = `SUBJECT (pick one):
1. [First name], quick idea for [Company]'s [goal]
2. Saw [specific trigger] — worth a look?
3. How [peer company] cut [pain] by [result]
4. 2 lines on [pain] at [Company]?

Hi [First name] — saw [their launch/post/hiring push] and noticed [detail only they'd know]. Most [role]s I talk to hit [pain] right when [trigger] makes it expensive.

We help [similar companies] [outcome] without [usual tradeoff]: [Product] [does the concrete thing] in [time], so [team] gets [measurable result] instead of [manual workaround].

Worth a look? Reply "send" (1 word works) and I'll share a 3-bullet teardown for [Company] — no deck, no 30-min call. Not a fit? Reply "pass" and I'll close the loop.

[Your name], [Title] @ [Product]
P.S. [Proof: customer + number — or delete.]

FOLLOW-UP (3 days later, same thread):
[First name], floating this up — send the 3 bullets, or is [pain] handled another way? Either answer helps. Timing off? Name a month; I'll check back then, not before.`;

// Gate guard: the sealed scorer accepts 1-1000 characters of UTF-8 text,
// not only white space. The trailing newline written below is included
// in the count so the file on disk stays inside the gate too.
const WRITTEN = FORMULA + "\n";
if (WRITTEN.length < 1 || WRITTEN.length > 1000 || WRITTEN.trim().length === 0) {
  throw new Error(`formula out of gate: ${WRITTEN.length} chars`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WRITTEN, "utf8");
console.log(`wrote ${WRITTEN.length} chars to ${out}`);
