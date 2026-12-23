# Gresk – lær gresk A2–B1

A phone app (PWA) for learning Modern Greek at A2–B1 level, made for Norwegian (bokmål) speakers.
It is completely separate from `study-quiz`: its own repo, its own storage (`gresk:*`) and its own offline cache (`gresk-*`).

- **Ord** – 1,548 words in 35 topics, with flashcards (spaced repetition) and quizzes
- **Grammatikk** – 22 chapters from articles to conditionals, with 361 exercises
- **Fraser** – 19 sets of everyday phrases and 10 reading texts with translations
- Greek read-aloud uses the phone's own Greek voice

Open the GitHub Pages link on your phone and choose **Add to Home Screen**. It works offline after the first visit.

## Editing content

All content lives in `data-ord.js`, `data-fraser.js` and `data-grammatikk.js`.
After changing anything, run the check. It validates the structure and spellchecks every Greek and Norwegian word:

```bash
npm install && npm test
```

Words the dictionaries lack but that were checked by hand go in `tools/ok-el.txt` and `tools/ok-nb.txt`.
When you change any file, bump `VERSION` in `sw.js` so phones fetch the new version.
