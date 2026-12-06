# Nūr (نور): a panel puzzle game with player accounts and an admin panel

The game is one web page (`index.html`). It has 20 levels in Arabic, English and Dutch. Players join with a game code, as a **guest** (nickname only) or with an **email account** (keeps progress on any device). They choose an avatar and a subject: Islamic studies, Quran, Arabic or Hadith. Teachers and admins use `yoursite/#admin`.

Until you fill in `config.js`, the game runs in **demo mode**. In demo mode, everything is saved only in the browser, and the admin panel shows sample players that are made up.

## Files
- `index.html`: the game, the player panel and the admin panel
- `config.js`: your Supabase keys go here
- `schema.sql`: the database tables, the security rules and the server checks. It's safe to run again after every update.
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
- **GitHub Pages**: push the folder to a public repository and turn on Pages.

Share the link with your players. Give them the game code shown in your admin panel.

## What the admin panel does
- **Game code:** change it at any time. New players need the current code to join.
- **Levels open to players (1 to 20):** sets the highest level anyone can play.
- **Levels allowed before verification:** unverified players stop at this level until you verify them.
- **For each player:** you can edit the nickname, verify or unverify, block or unblock, see the time, moves and stars for each level, reset their progress, or delete them.
- **Live view:** the player list refreshes every 10 seconds.

The server checks every finished level. A player can't skip ahead, play past the cap or a missing verification, or save progress while blocked.

## Good to know
- Player accounts are tied to the browser and device the player joined on. If a player clears their browser data, they need to join again with a new nickname.
- Collect nicknames only, never real names or emails from children. If you publish the game widely, check the child-privacy rules where you are (GDPR and its age-of-consent rules in Europe, Morocco's law 09-08).
