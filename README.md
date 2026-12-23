# Gresk – lær gresk A2–B1

A phone app (PWA) for learning Modern Greek at A2–B1 level, made for Norwegian (bokmål) speakers.
It is completely separate from `study-quiz`: its own repo, its own storage (`gresk:*`) and its own offline cache (`gresk-*`).

- **Ord** – 1,548 words in 35 topics, with flashcards (spaced repetition), quizzes, listening quizzes and typing practice
- **Grammatikk** – 23 chapters from articles to conditionals, plus Greek compared with Norwegian, with 369 exercises
- **Fraser** – 20 sets of everyday phrases; 13 reading texts, 5 dialogues and 8 texts on culture, society and history, all with translations and comprehension questions; 3 sets of speaking tasks with model answers
- **Slik lærer du best** – learning strategies and digital resources
- **Eksamen** – a mock exam (listening, reading, vocabulary, grammar, writing) with no answers shown until the end, then points, an approximate grade and every mistake with the right answer and an explanation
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
