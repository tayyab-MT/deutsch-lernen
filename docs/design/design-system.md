# Deutsch interface

Applies to every [milestone](../ROADMAP.md). Design for extended keyboard use at a desktop. The lesson and the learner’s work have visual priority.

## Visual rules

- Use Inter throughout. Use white and off-white surfaces, near-black text, muted blue accents, thin neutral borders and 4 px corners. Reserve additional colour for meaning, including gender and corrections. Avoid gradients, decorative icons, illustrations, shadows, excessive cards, whitespace and motivational banners.
- Use the [configured app name](../../src/shared/config.ts) without a logo. Support light and dark themes, global text scaling, accessible contrast, keyboard shortcuts and focus mode. Remember interface preferences. Omit sound effects and celebratory animations. Validate the design in the first working interface.
- Use 14 px for supporting text, 16 px for content and 22 px for headings before global scaling. Use weight, spacing and alignment for hierarchy. Keep essential icons labelled. Use plain text where it works.
- Reuse the theme variables in [workspace styles](../../src/client/workspace.module.css) and local CSS Modules. Keep consistent gender colours with written articles. Pair correction colours with text.
- Noun entries and lookup retain written articles: masculine uses muted blue, feminine muted red and neuter muted green. Each has a light/dark theme variable; colour never replaces the article.

## Navigation

- Put navigation on the left, learning in the centre and the contextual tutor on the right, closed by default. Both sidebars collapse and resize. Open on the current study day with a prominent Resume button, section times, progress and manual day controls. Keep detailed analytics separate.
- Focus mode hides both sidebars without overwriting their saved states. Escape exits focus or closes the active dialog. Preserve the active answer when opening or closing the tutor. Use semantic controls, visible keyboard focus and labelled resize handles with arrow-key support.

## Study surfaces

- Autosave inline drafts. Support Tab and Enter where appropriate. Submit once per set and show each original answer with its correction and expandable explanation below. Allow individual or grouped retries without disruptive pop-ups or navigation.
- Centre scrollable grammar lessons. Give vocabulary a searchable table and practice mode. Pair reading passages with questions and writing editors with feedback. Place audio controls above listening questions. Show speaking practice instructions, written follow-up prompts and manual Complete/Unfinished controls. No speaking recorder, transcript editor, playback or automated feedback. Keep revision focused, exams distraction-free and progress reports to tables and simple charts.
- Keep the original material available while answering. Show each question’s target and assistance state. Opening a hint must disclose its effect. Use expandable feedback to avoid interrupting work. Preserve previous attempts on retry.
- Make empty, saving, saved, offline, failed and unavailable states legible. Never show a success state after a failed save. Keep drafts accessible and explain the next safe action. A quota error must leave a route back to independent practice.

## Review checklist

Verify light and dark themes, keyboard-only navigation, both sidebars open at their supported extremes, and 90/100/110/125% text settings. Exercise long German compounds and multiline answers. At constrained widths stack content before hiding controls. Verify screen readers can identify controls and hear submission results. Inspect with synthetic learner data. Keep credentials and launch addresses out of captures.
