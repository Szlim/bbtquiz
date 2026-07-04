# What's Your Part-Time Job Bubble Tea? 🧋

A mobile-first, plain HTML/CSS/JavaScript personality quiz. Answer 8 fun questions
(drawn from a pool of 20, so retakes feel different), optionally add your MBTI type,
and get matched to one of 12 archetypes — each based on a real top-selling drink from
a well-known Singapore bubble tea brand — plus 3 part-time job categories that fit your vibe.

This is a lifestyle-quiz prototype for user testing. It's just for fun — not a job
application, a psychometric assessment, or affiliated with any of the drink brands
referenced in the results.

## Try it

No build step, no dependencies, no backend. Just open `index.html` in a browser.

To test on a phone on the same network, or if your browser blocks local file access
for JS, serve it with any static server, for example:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000` (or your machine's local IP + `:8000` from another device).

## What's in this prototype

- 12 bubble tea archetypes (KOI Thé, LiHO Tea, Tiger Sugar, Playmade, Chatime)
- 20-question pool of light, BuzzFeed-style personality questions — a random 8 are
  drawn each time you take (or retake) the quiz
- Optional MBTI selector before your result (skippable)
- Deterministic scoring: no login, no backend, no data leaves your browser

## Files

- `index.html` — markup for the landing, quiz, MBTI, and result screens
- `styles.css` — mobile-first styling (360px+)
- `script.js` — quiz data (archetypes/questions), scoring logic, and rendering
- `handoff.md` — build notes: what's done, what's intentionally out of scope, suggested next steps

## Feedback

This is an early prototype for tester feedback — flag anything that feels off about
tone, results, or job matches.
