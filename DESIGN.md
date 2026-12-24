# MedQore — design rules

Read this before changing anything in how the site looks or what it says.

## Who it is for
Egyptian first-year medical students, during study time. They solve questions and come back to the ones they got wrong.
The site should feel calm and serious, like an exam paper — not a game, not an advert.

## Voice (Arabic interface)
- Egyptian colloquial Arabic, short sentences. Medical terms stay in English exactly as written.
- No promises or hype: never "best", "guaranteed", "exactly like the exam", "AI".
- Do not put a source name (e.g. Fighter) in the home headline; the source is shown once, small, under each module name.
- Mistakes are normal and said with confidence: every question has a report button.
- Use the general (masculine) form for the student, not the feminine form.
- Home copy (keep unless the owner changes it):
  - h1: «ذاكر العملي سؤال سؤال.»
  - sub: «حلّ، وارجع للأسئلة اللي غلطت فيها.»
  - small: «كل سؤال تحته زرار بلاغ. عينك على أي غلطة بتخلّي البنك أدق للكل.»

## Type
- One family: IBM Plex Sans (Latin) + IBM Plex Sans Arabic. Do not use Inter, Manrope or rounded "playful" fonts.
- h1 700, h2/h3 600, body 400.

## Colour
- Keep the existing tokens (navy `--brand`, teal `--accent`, subject colours). One accent only.
- No gradients, no purple/indigo, no glows, no pink.
- Dark mode must be checked every time a colour changes.

## Shapes & spacing
- Cards: 1px border, radius 12px, no shadows. One card style for the whole site.
- Buttons: radius 10px; one primary (navy) action per screen.
- Spacing: tight inside a group, roomier between sections.

## Avoid (things that make a site look AI-made)
- Small "eyebrow" labels above headings.
- Tinted letter/icon squares on every card.
- Three equal cards, dark hero blocks competing with the main content.
- Generic slogans that would fit any website; decorative animations.

## Process
- Change one thing at a time and show the owner a screenshot (light + dark, phone width ~390px) before publishing.
- The site is built by patching the original `index.html` with `tools/patch.py` (kept outside this repo); `calm.css` holds these style rules.
- After any change to `index.html`, the question files or `img/`, run `python3 tools/offline_list.py` and commit `offline.json`, so saved offline copies update.
