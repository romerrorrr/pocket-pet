# Together

Private asynchronous mailbox for one couple. Keep the installed origin and existing local saves. The endpoint allows the origin https://romerrorrr.github.io, which is shared by all GitHub Pages projects for that account. Treat any code served on that origin as trusted. Never host untrusted scripts there.

## First connection

1. Keep both existing installations. Export normal backups before updating. These backups deliberately exclude the connection and mailbox.
2. The owner runs `select pocket_pair.activate();` in the Supabase SQL editor of the configured project. Keep the result private. It expires in 30 minutes. A new code replaces the previous unused one. No code can be issued while linked.
3. Notebook → Together on phone A. Paste the code, then Create invite. Transfer the invitation directly in private to B within ten minutes. The invitation contains the encryption key. Never include it in screenshots, issue trackers, messages to support, links or logs. Clear copied codes afterwards.
4. On B tap Join. Verify the six digits from B in person on A. Confirm pair on A, then Sync on B. Both can now see Privacy. All automatic switches start off.
5. Send a heart before sending anything personal. Check both directions on Wi-Fi and mobile data. Pending posts retry when the app is visible, on resume, online events and Sync. The app does not require continuous connectivity or background execution.

## What is shared

- Explicit notes, letters, seven-day capsules, one complimentary treat per sender per logical day, edited excerpts, selected photos re-encoded as JPEG up to 480 pixels, shared answers, scores and outfit snapshots.
- Optional future step totals, outfit changes, score summaries and game names with dates for weekly challenges. Steps use the last total per phone per date. The Monday challenge alternates three games and three days per partner. No locations, contact list, inventories, fish lists or game saves are posted.
- The current couple question is kept if already assigned. New calendar assignments use the pair ID and game day. No old answers are uploaded. If both assignments differ, start next night. Each person must explicitly submit before the relay returns their partner's answer to the same question. A gate checks submission, not sincerity. The relay enforces the capsule delay.
- Accepting a treat adds the item with its receipt ID in one local game save. Restoring an older save can revert both. Automatic sharing is switched off on backup restore. Previously queued sends are still queued.

- Red envelopes and presents (coins or one shop item, with a note), small drawings (32x24, 32 colours at most), letters to open at a certain moment, wishes, wishlist items, tree watering, visits and the phone's UTC offset for the two clocks. The offset is only shared if the person switches it on. Our trip uses the shared step totals, never a location.

## Coins and presents

The sender pays when the envelope is sealed, in the same local transaction that queues the post. `js/togetherLink.js` keeps a book in the connection's IndexedDB: `s<id>` left this phone, `r<id>` received, `b<id>` came back. The game applies the entries its save has not applied yet (`aplicarLibro` in `js/main.js`), so a closed app or a retry neither loses nor repeats coins. The relay settles each post once in `pocket_pair.settle`: opened by the partner, or returned to its sender seven days after it arrived. Unlinking returns what was not opened. The server never sees amounts.

## Our months

The recap of what was shared belongs to the little book of each month (`js/nuestroMes.js`, page "Between us"), with data from `monthTogether`. Do not add a second recap. The shelf (`renderMeses`) also has the current month, which can be opened before it ends.

## Updating the server

Run `supabase/migrations/202701010001_together_gifts.sql` in the SQL editor first (it only adds what is missing), then replace `relay.js` in the `together` function and deploy. JWT verification stays off. The new relay also works with the previous app, so the server goes first. Until then the app says that coins and presents need the update, and the rest works.

## The page

Together is a tab of the notebook, with its own look: one lake with a shore for each partner, a red thread between them and a red lacquer table. `python3 herramientas/arte/together.py` and `python3 herramientas/arte/together_mas.py` draw all of it (`assets/ui/together/`), the lake once for each time of day. Sections are cards that hang from the thread: add new ones to `SECTIONS` in `js/together.js`, with a 46x38 drawing. Pages live in `js/togetherPages.js`, their rules without a screen in `js/togetherLogic.js` and shared pieces in `js/togetherUi.js`. The heart on the thread sends a heart. The partner wears the last outfit they shared; until then the other friend keeps their place. The number of items already seen is kept in `localStorage` (`together_visto`), without any content.

Every page has a How button. Its texts are in `js/togetherHow.js`: a new page needs its own, and a page that changes needs its text changed. The layout follows the width the notebook leaves (`data-w` on `.tg`: `l`, `m`, `s`), never the screen width, because a notch takes up to 118 pixels. Check pages with safe-area insets of 59 on both sides.

## Security and recovery

The private schema has RLS and no API roles granted. The edge endpoint authenticates per-device secrets itself. The encrypted boxes use Web Crypto AES-GCM with random IVs and bound pair, sender, post ID, gate and opening time. Server-visible metadata includes IP via infrastructure, traffic times, sizes, device hashes, encrypted posts, order and release conditions. Keep function logs free of request bodies. No service key or activation code belongs in the app.

The app stores keys in local IndexedDB. This protects against a database-only disclosure, not compromised phones, scripts on the same origin or malicious client updates. No independent security audit or forward secrecy. Never reinstall or clear website data as a troubleshooting step. Lost keys are not recoverable from normal game backups. A remaining phone can unlink. Loss of both phones needs an owner reset and the mailbox cannot be recovered without keys.

Privacy → Unlink phones → Delete shared mailbox for both clears local keys and posts, then removes the server pair and cascades posts. Keep the app online until confirmed. The other device clears on its next sync. External copies and provider backups may persist. Mogu and Together share hosting quotas. Monitor storage before increasing photo volume.

## Tests

Run `node tests/together.mjs` with Node 24, plus backups, export-ui, preguntas-365 and service-worker tests. The offline test uses in-memory SQLite with the same relay logic. Never run a synthetic pairing on an active couple's instance.
