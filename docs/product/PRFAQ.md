# PR-FAQ: Touchline

*A working-backwards document: the announcement we'd want to write if the pilot works, followed by the hard questions. **This is not a real announcement.** It's a way of testing whether the idea is worth building, and it's written knowing that none of the customer reactions below have happened yet.*

---

## Press release (hypothetical, for a spring 2027 public launch)

### Touchline gives Sunday-league captains one link that tells every player their job

**LONDON, spring 2027.** Every weekend, thousands of volunteer captains organise their team the same way: a WhatsApp thread, a photo of a whiteboard, and a lot of memory. Today Touchline launches free for grassroots teams. It turns a captain's squad, shape and plans into a single matchday briefing that players open on their phones, no app or account needed.

Captains add their squad once, by pasting the list they already have. They draw a shape, pick Saturday's lineup on a pitch, and give each player a role, a set-piece job and a fair share of minutes. One tap publishes a briefing to the team chat. Each player taps **Find me** and sees only what matters to them: where they start, what they do, and when they come on or off.

"The plan used to live in my head and six different messages," said a pilot captain *(placeholder: no pilot quote exists yet)*. "Now I send one link on Friday night, and on Saturday nobody asks me where they're playing."

Unlike tactics apps that focus on drawing, Touchline is built around continuity: last month's shape is reused against this week's opponent, and the squad flows into every lineup. Briefings are frozen when published, so a Wednesday tweak never quietly changes what players read on Monday, and private notes ("sub Riley at half-time if booked") are never shared.

Touchline is free for teams. Captains can try a ready-made demo team at touchline-olive-six.vercel.app in two minutes, with no sign-up.

---

## External FAQ (captains and players)

**Is it really free?** Yes, for teams. Running costs at grassroots scale are close to zero. A paid tier for clubs with many teams is an idea we haven't tested (see Q-09).

**Do my players need to download anything or sign up?** No. They open a link. It works on any phone browser, and they can download a PDF.

**Can people outside the team see our plan?** Only someone with the link. Links are long random secrets that you can revoke or replace at any time. Private notes and your full squad list are never in a briefing.

**What if I change my mind after publishing?** Edit freely: nothing changes for players until you press *Republish*. Then the same link shows the new version.

**I only have five minutes.** Paste your squad, start from a formation, and publish with just a lineup and one note. Roles, set pieces and the sub plan are optional extras, and none of them block publishing.

**We play 7-a-side / 5-a-side.** 5, 7 and 11-a-side are supported, each with its own formations and default match length.

## Internal FAQ (the hard questions)

**What problem are we confident exists?** Only that planning is scattered. That's observable in any team chat. We are *not* yet confident captains feel enough pain to change habits. That's the riskiest assumption, and it's why the next step is [five interviews](DISCOVERY-PLAN.md), not more features.

**Why would a captain switch from WhatsApp?** They don't have to. Touchline produces a link *for* WhatsApp. The bet is that the briefing is better than a whiteboard photo and that reuse saves time from week two onwards.

**Why not just a better tactics board?** That market is served (e.g. TacticalPad), and competing on drawing means building the hardest part just to reach parity. Our edge is continuity and the player's view ([competitive landscape](COMPETITIVE-LANDSCAPE.md)).

**How will we know it's working?** The north star is *match plans that reach players per active team per month*. Before any scale, the pilot has to show that three captains publish unaided and that players can answer "what's your job?" ([metrics](METRICS.md)).

**What would make us stop?** If interviews show captains don't see planning as a problem worth ten minutes a week, or the pilot shows players don't open the link even when it comes from the team chat. The [discovery plan](DISCOVERY-PLAN.md) sets these kill criteria in advance.

**What's the biggest risk to trust?** A leaked or guessable link. Mitigations: 256-bit tokens stored only as hashes, carried in the URL fragment so they never reach server logs, rate-limited lookups, one-click revocation, and an allowlist that decides what can be in a snapshot.

**What did we deliberately not build?** Live tracking, AI advice, co-editing, animations, payments, availability polls, and editing on phones. Each one would slow the core loop or belongs to another product ([roadmap: not doing](ROADMAP.md#not-doing)).

**What does it cost to run?** Free tiers today (Vercel Hobby, Supabase Free). Before a pilot we need custom SMTP for sign-up emails and should expect a small monthly database bill.
