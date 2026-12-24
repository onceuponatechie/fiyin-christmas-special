# The Fiyin Christmas Special

Four games, one real gift, one date and one letter. Plain HTML, CSS and ES modules. No build step, no accounts, no backend.

**Order:** code warm-up, Grand Prix, penalties, tree, gift, date, letter. Each one only opens when the one before it is finished.

## Change the words
Everything Fiyin reads is in `dist/js/content.js`: captions, rivals, gifts and how many points they need, dates, and the letter.

## Run it
`npm start`, then open http://localhost:8000. `npm test` checks scoring and unlocking.

## Put it online
Import the repo in Vercel, pick this branch, and set the output directory to `dist`. No build command.

Add `#reset` to the link to wipe progress on your own device before testing again.
