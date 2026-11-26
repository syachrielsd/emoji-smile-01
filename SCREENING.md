# Screening — One Emoji, One Smile

Mission: u-0xkianno-one-emoji-one-smile-5470751f. One emoji, nothing else.
Judge criteria, most important first:
1. Warm and friendly to a stranger; most likely to make someone smile; loses to any emoji that plainly aims to warm a stranger.
2. Warmth at first glance: kind, friendly or gently funny, no context needed.
3. Universality: any age or background reads it the same way; no irony or in-joke.
4. Chosen rather than default: feels picked for the moment, not the first smiley that comes to mind; still instantly readable.
5. Right for a stranger: no intimacy, sarcasm or flirtation that reads oddly from someone unknown.

Scored 0-5 per criterion. A pick must not score low on 1, 3 or 4 even if its total is high.
The plain 🙂 / 😊 is scored only as the default reference: criterion 4 punishes it by design.
😉 😘 😏 are excluded outright (criterion 5: flirtation/sarcasm from a stranger).

| # | Emoji | Name | Code point | C1 | C2 | C3 | C4 | C5 | Total |
|---|-------|------|------------|----|----|----|----|----|-------|
| 1 | 🫶 | Heart Hands | U+1FAF6 | 5 | 5 | 5 | 4 | 4 | **23** |
| 2 | 🌻 | Sunflower | U+1F33B | 4 | 4 | 5 | 5 | 5 | **23** |
| 3 | 🌅 | Sunrise | U+1F305 | 3 | 4 | 5 | 5 | 5 | 22 |
| 4 | 🐣 | Hatching Chick | U+1F423 | 4 | 4 | 4 | 5 | 5 | 22 |
| 5 | 😄 | Grinning Face with Smiling Eyes | U+1F604 | 5 | 5 | 5 | 2 | 5 | 22 |
| 6 | 🌈 | Rainbow | U+1F308 | 3 | 4 | 5 | 4 | 5 | 21 |
| 7 | 🐶 | Dog Face | U+1F436 | 4 | 4 | 4 | 4 | 5 | 21 |
| 8 | 🐥 | Front-Facing Baby Chick | U+1F425 | 4 | 4 | 4 | 4 | 5 | 21 |
| 9 | 😊 | Smiling Face with Smiling Eyes (default reference) | U+1F60A | 5 | 5 | 5 | 1 | 5 | 21 |
| 10 | 🤗 | Hugging Face | U+1F917 | 5 | 5 | 4 | 3 | 3 | 20 |
| 11 | 🍀 | Four Leaf Clover | U+1F340 | 3 | 3 | 4 | 5 | 5 | 20 |
| 12 | ☀️ | Sun | U+2600 U+FE0F | 3 | 4 | 5 | 3 | 5 | 20 |
| 13 | 🥰 | Smiling Face with Hearts | U+1F970 | 5 | 5 | 4 | 3 | 2 | 19 |
| 14 | ☕ | Hot Beverage | U+2615 | 3 | 3 | 4 | 4 | 5 | 19 |
| 15 | 🌸 | Cherry Blossom | U+1F338 | 3 | 3 | 4 | 4 | 5 | 19 |
| 16 | 💛 | Yellow Heart | U+1F49B | 4 | 4 | 4 | 3 | 3 | 18 |
| 17 | 😇 | Smiling Face with Halo | U+1F607 | 4 | 4 | 3 | 3 | 4 | 18 |
| 18 | 🤝 | Handshake | U+1F91D | 3 | 3 | 4 | 3 | 4 | 17 |

## Notes per candidate

- 🫶 Heart Hands: a deliberate gesture of warmth, made for someone. The hand-heart
  gesture predates the emoji and reads across ages, so C3 holds. C4 is 4, not 5:
  it is popular, but it is a chosen gesture, not the first smiley. C5 is 4: it
  sends warmth at arm's length, no contact or affection implied.
- 🌻 Sunflower: warm, chosen, universal, safe from a stranger. But it is a pretty
  object, not a gesture aimed at the stranger, so C1 is 4. Against any face or
  gesture it loses on criterion 1, which the judge weighs first.
- 🤗 Hugging Face: the warmest gesture in the list, but a hug from a stranger
  implies contact. C5 is 3. It loses to 🫶 on criterion 5.
- 😄 / 😊: maximum warmth and universality, but 😊 scores 1 on C4 (the default
  pick, and the likeliest calibration anchor) and 😄 scores 2. Both lose to 🫶
  on criterion 4.
- 🥰: hearts in the eyes read as affection from a stranger. C5 is 2. Out.
- 💛: a heart from a stranger reads as affection, not just warmth. C5 is 3.
- ☀️: two code points (base + variation selector); also a generic weather pick.
- 🐣 / 🐥: cute and gently funny, but the warmth is second-hand (cute, not kind).
- 🌅 / 🌈 / 🍀 / 🌸: pleasant objects; none plainly aims warmth at the stranger.

## Winner (first pass)

🫶 Heart Hands (U+1FAF6), total 23, tied with 🌻 on total.
Tie-break by the judge's own rule: go through the criteria in order, first
difference decides. On criterion 1, 🫶 (5) plainly aims warmth at the stranger;
🌻 (4) is a warm object. 🫶 wins the head-to-head. It also beats 😊 on C4 and
🤗 on C5, the two most likely rival shapes in the field.

## Revision (second pass)

Re-scored the top 3 (🫶, 🌻, 🌅) after the first run. No swap: 🌻 still loses
to 🫶 on criterion 1 head-to-head, and 🌅 (sunrise) reads as hope, not warmth
aimed at a stranger. The revision tightened the program instead: the gate now
also checks the output is exactly one grapheme via Intl.Segmenter and rejects
variation selectors / multi-code-point sequences, so a two-code-point pick like
☀️ could never slip through. Winner stands: 🫶 Heart Hands, U+1FAF6, total 23.
Re-run after the gate tightening verified byte-identical output (f0 9f ab b6,
4 bytes, 1 code point, 1 grapheme, no trailing newline).
