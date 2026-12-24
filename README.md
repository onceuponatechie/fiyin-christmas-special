# The Fiyin Christmas Special

A Christmas journey for Fiyin: four challenges, a Christmas wish, a date and a personal letter. Plain HTML, CSS and ES modules. No build step, no accounts, no backend.

**Order:** code warm-up, Grand Prix, penalties, tree, gift, date, letter. Each one only opens when the one before it is finished.

## Change the words
Everything Fiyin reads is in `dist/js/content.js`: the opening, stage messages, captions, rivals, the Christmas wish threshold (600 points), dates, and the letter. Choosing a date stamps the saved PNG with “CHOSEN”.

## Run it
`npm start`, then open http://localhost:8000. `npm test` checks scoring and unlocking.

## Put it online
Import the repo in Vercel and press Deploy. `vercel.json` already has the settings.

Add `#reset` to the link to wipe progress on your own device before testing again.
