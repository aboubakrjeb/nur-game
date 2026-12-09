# Nūr (نور): a panel puzzle game with player accounts and an admin panel

**Play:** https://aboubakrjeb.github.io/nur-game/
**Code:** https://github.com/aboubakrjeb/nur-game

The game is one web page (`index.html`). Each subject has its own panel puzzles (25 each), in Arabic, English and Dutch. Players join with a game code, as a **guest** (nickname only) or with an **email account** (keeps progress on any device). They choose an avatar and a subject: Islamic studies, Quran, Arabic or Hadith. Teachers and admins use `yoursite/#admin`.

Until you fill in `config.js`, the game runs in **demo mode**. In demo mode, everything is saved only in the browser, and the admin panel shows sample players that are made up.

## Files
- `index.html`: the game, the player panel and the admin panel
- `pz-engine.js`, `pz-chapters.js`, `pz-extra.js`, `pz-quran.js`, `pz-hadith.js`, `pz-kit2.js`, `pz-islamic2.js`, `pz-quran2.js`, `pz-arabic2.js`, `pz-hadith2.js`: the puzzle engine and every level. See `PUZZLES.md`.
- `nur-extras.js`: the account menu (log out, switch player), tester feedback and the admin settings panel. Upload it together with `index.html`.
- `nur-fbimg.js`: pictures with feedback (screenshots and photos). Upload it together with `index.html`.
- `config.js`: your Supabase keys go here
- `schema.sql`: the database tables, the security rules and the server checks. It's safe to run again after every update.
- `fonts/`: Baloo Bhaijaan 2 (Arabic letters only) for Arabic text, under the SIL Open Font License in `fonts/OFL.txt`. Upload the folder with the rest. Latin text uses Reem Kufi, and Qur'an and hadith quotations keep Amiri.
- `icon.svg`, `icon-180.png`, `icon-192.png`, `icon-512.png` and `manifest.webmanifest`: the game icon

## Set up accounts (free Supabase plan, about 15 minutes)
1. Create a free account at https://supabase.com, then click **New project**.
2. Open **SQL Editor**, click **New query**, paste all of `schema.sql`, and click **Run**.
3. Go to **Authentication > Sign In / Providers** and turn on **Allow anonymous sign-ins**, so guests can play with just a nickname. For email accounts, go to **Authentication > URL Configuration** and set **Site URL** to your game's address, for example `https://yourname.github.io/nur/`. The confirmation email then links back to the game. If you'd rather skip email confirmation, turn off **Confirm email** under **Sign In / Providers > Email**.
4. Go to **Authentication > Users > Add user** and create your admin account with your email and a password. Tick **Auto confirm**.
5. Back in the SQL Editor, run this line with your email:
   `insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';`
6. Open **Project Settings > API Keys**. Copy the **Publishable key** (it starts with `sb_publishable_`) into `config.js`. The legacy **anon** key also works. Get the **Project URL** from the **Connect** button at the top of the dashboard; it looks like `https://abcd1234.supabase.co`. These two values are safe to make public. Never paste the **Secret** key (`sb_secret_...`) or the `service_role` key.

## Put it online
You can use any static host. These are free:
- **Netlify Drop** (https://app.netlify.com/drop): drag this folder onto the page and you get a link straight away.
- **Cloudflare Pages** or **Vercel**: upload the folder or connect a Git repository.
- **GitHub Pages**: push the folder to a public repository and turn on Pages. This game is published that way at https://aboubakrjeb.github.io/nur-game/, from https://github.com/aboubakrjeb/nur-game.

Share the link with your players. Give them the game code shown in your admin panel.

## What the admin panel does
- **Game code:** change it at any time. New players need the current code to join.
- **Levels open to players (1 to 20):** sets the highest level anyone can play.
- **Levels allowed before verification:** unverified players stop at this level until you verify them.
- **For each player:** you can edit the nickname, verify or unverify, block or unblock, see the time, moves and stars for each level, reset their progress, or delete them.
- **Live view:** the player list refreshes every 10 seconds.

The server checks every finished level. A player can't skip ahead, play past the cap or a missing verification, or save progress while blocked.

## Log out, feedback and settings (update 5)
- **Account menu:** players tap their avatar at the top to change their avatar, send feedback, open the admin panel (admins only), switch player or log out. Guests get a warning before logging out, because a guest's progress can't be opened again.
- **Feedback:** players and testers can send feedback from the Feedback button, the account menu or the bar at the top. They pick a type (something is broken, too hard, too easy, idea, mistake in the text, something else), can add a 1 to 5 star rating, and write a message. The game adds what they were doing: subject, level, screen, language, device and version. After each solved level, players can also rate the puzzle with one tap.
- **Feedback inbox:** in the admin panel, open **Feedback**. Filter by new, read or done and by type, search, add a private note, mark items read or done, copy or delete them, and export everything as CSV (opens in Excel) or JSON.
- **Settings:** in the admin panel, open **Settings**. Choose which subjects and languages players see, the default subject and language, difficulty, hints (always, after a wait, or off), the leaderboard, sound, the welcome page, guest play and new accounts, the Feedback button, level ratings, a feedback email, a "test version" bar and an announcement. Under **Advanced**: maintenance mode, export and import settings, reset to default, delete all feedback.
- **With accounts on (Supabase):** run `schema.sql` again once to add the feedback table and the settings. Feedback then arrives in your inbox from every tester automatically.
- **In demo mode:** feedback stays in each tester's own browser. Put your email in `feedbackEmail` in `config.js`, so testers get a **Send by email** button after they send feedback.

## Pictures with feedback (update 6)
- **For testers:** the feedback form has **Add picture** (and **Take photo** on phones). Up to 4 pictures, with a preview; tap × to remove one before sending, tap a preview to see it large. On a computer, testers can also paste a screenshot (Print Screen, then Ctrl+V) or drag a file onto the form. Pictures are shrunk on the device before sending (longest side 1600 px, JPEG, usually 100 to 600 KB), so a 5 MB phone photo does not cost the tester's data.
- **For you:** in **Feedback**, pictures show as thumbnails under the message. Click one to see it full size, step through them with the arrows, or open it in a new tab to save it. The CSV export has an `images` column with links that work for 7 days. Deleting a message also deletes its pictures.
- **With accounts on (Supabase):** run `schema.sql` again once. It adds the `images` column, updates `submit_feedback`, creates the private storage bucket `feedback-images` (2 MB per file, JPG, PNG or WebP) and its access rules: a player can upload into and see only their own folder, and only admins see everything. Nothing has to be clicked in the Storage dashboard. Pictures need a signed-in player (guest or account); a visitor who has not joined the game can still send text and sees a short note.
- **In demo mode:** pictures are kept in the tester's own browser (IndexedDB), next to their feedback, so you only see them on that same device. On phones, testers get a **Share with pictures** button that sends the message and pictures through WhatsApp, email or any app; on computers they are told to attach the screenshot themselves when they email.

## Good to know
- Player accounts are tied to the browser and device the player joined on. If a player clears their browser data, they need to join again with a new nickname.
- Collect nicknames only, never real names or emails from children. If you publish the game widely, check the child-privacy rules where you are (GDPR and its age-of-consent rules in Europe, Morocco's law 09-08).

## Real puzzles for every subject (update 7)
- Every subject now plays its own panel puzzles, five per subject. The old ink-pipe tile board and the random fact cards are gone.
- In each level the player acts out the ayah or hadith (for example: lay the threads on the dawn horizon, carry water to the thirsty dog, put the lamp in the glass and the glass in the niche). The text on the result card is what they just did.
- When a puzzle is solved, the unused panels leave the board, the answer glows, and the key line of the text is written across the board.
- Levels open to players: the admin cap still works (per subject since update 8). A subject with five levels simply ends after level 5 with an end screen.
- The interface uses one design system (colours, spacing, buttons, panels, dialogs and lists), written as plain CSS variables at the end of the `<style>` block in `index.html`.

## Fair progress for every subject (update 8)
- **How progress counts:** every level has its own id, the subject and its number (for example Quran 3). Finishing Quran 3 no longer counts for Hadith 3.
- **The level dots:** a filled dot is a level you finished, an empty dot is open, and a faded dot is locked. Levels open in order inside each subject. The dots come from your saved progress, so they are the same on every device you log in on.
- **Your progress** (side panel, account menu, leaderboard, admin panel) is the number of levels finished out of all levels (for example ✓ 23/60), plus stars: 1 to 3 per level, keeping your best result. The leaderboard ranks by levels finished, then by stars, and refreshes every 10 seconds and right after each level.
- **Finishing:** a subject is done when all its dots are filled. The whole game is done when every level of every subject is filled: the end screen says so and a 🏆 appears next to your progress.
- **Stories** are saved per chapter, separate from the quick levels, and show as "story chapters" in the side panel.
- **Admin caps** ("levels open" and "levels before verification") now count per subject, from 1 to 100.
- **With accounts on (Supabase):** run `schema.sql` again once. It adds the `story` column and the new `record_level` (subject and number) and `record_story` functions, and lifts the cap of 20. It also converts old saves: a level saved as only a number goes to the subject the player had chosen. Then it counts every player's levels and stars again. Until you run it, the game keeps saving the old way.

## Demo limits (update 9)
- **Where:** admin panel, **Settings**, card **Demo version (play limits)**.
- **Turn on demo limits:** players can play only the first levels of each subject (default 5) and the first chapters of each story, such as Yusuf (default 2). Everything after that shows a lock with "This is the demo. The full version is coming soon." Both numbers can be changed, from 1 to 100.
- **Players with no limits:** tick testers in the list (search by nickname) to let them play the whole game while demo limits are on.
- **Admins are never limited.** Progress already saved past the limit is kept.
- **With accounts on (Supabase):** run `schema.sql` again once. It adds `demo_locked` and makes the server refuse to save a level or chapter past the demo limit. Without it the game still locks the levels on screen; the server check only stops players who bypass the page.

## Install as an app, and play offline (update 10)
- **Offline:** `sw.js` saves the game on the device the first time it is opened online. After that it opens and plays without internet. Accounts, saving progress to the server and feedback still need a connection. The page is always fetched fresh when online, and each release's `?v=N` makes phones pick up the new scripts, so nothing has to be cleared by hand.
- **Install app:** `nur-install.js` shows a small "Install Nūr" bar after about 25 seconds of play. On Android (Chrome, Edge, Samsung Internet) and on computers it opens the browser's own install prompt. On iPhone and iPad it shows how to add the game with **Share > Add to Home Screen**. "Not now" hides it for 14 days. It never shows inside the installed app or on `#admin`. Other scripts can open it with `NurInstall.open()`.
- **Icons:** `icon-maskable-192.png` and `icon-maskable-512.png` (made from `icon-maskable.svg`) fill Android's round and squircle icon shapes without cutting the star.
- Upload `sw.js`, `nur-install.js` and the maskable icons together with the rest. The service worker needs HTTPS, which GitHub Pages, Netlify, Cloudflare Pages and Vercel all give you.
