# Mere Christianity working session

A guided, card-by-card walk through C. S. Lewis's case in *Mere Christianity*, at
`brauckmann.xyz/mere-christianity`. The page is not linked from the site navigation and is
marked `noindex`.

## How it works

- 21 steps in six short parts. Each step: a question, Lewis's point in a few sentences, then
  "does this link hold?" (holds / not sure / breaks).
- When a link breaks or is unsure, the reader picks a sticking point and gets a deeper answer,
  a thought experiment, and what critics still say, then re-judges the link. Free-text notes are
  supported for "something else".
- The chain at the top shows every link. A broken link makes the links that depend on it hang
  (dimmed); a link that held after digging in gets a gold weld.
- "Reinforced" is only given when the reader opened a sticking point or wrote their own note.
- The current card is in the URL (`#step-3-judge`), so Back, Forward and reload keep your place.
- "Listen" reads the current card aloud using the browser's built-in speech.

Files:

| Path | What it is |
| --- | --- |
| `app/mere-christianity/content.ts` | All steps, sticking points and dependencies between links |
| `app/mere-christianity/Session.tsx` | The client-side session, chain and progress store |
| `app/mere-christianity/session.css` | Styles, all scoped under `.mc` |
| `functions/api/mc-progress.ts` | Cloudflare Pages Function that stores progress per signed-in person |
| `app/(site)/layout.tsx` | The site header and footer, moved here so the session page has its own layout |

## Saving progress

Without any setup, progress saves in the reader's browser on that device.

With the setup below, the reader signs in through Cloudflare Access (a one-time code emailed
to them) and their progress saves to their login, so it follows them across devices. Progress
is stored in KV under a SHA-256 hash of their email. There is no page or endpoint that shows
one person's progress to anyone else. The account owner can still open the KV namespace in the
Cloudflare dashboard.

Each signed-in person's progress also has its own copy in the browser, so people sharing a
browser don't see or save over each other's answers. Answers saved before sign-in was turned on
are only added to a login if the reader says they're theirs. Signing out from the page removes the
browser copy once it has been saved to the login.

This assumes the site is a Cloudflare **Pages** project (as `CLOUDFLARE_DEPLOYMENT.md`
describes), since Pages builds the `functions/` folder automatically. If it's a Workers
project instead, the function is ignored and the page keeps saving on the device.

### 1. Put the page behind Cloudflare Access

1. Open the Zero Trust dashboard (one.dash.cloudflare.com). If it's your first time, pick a
   team name; the free plan covers up to 50 users.
2. Go to **Access → Applications → Add an application → Self-hosted**.
3. Name it "Mere Christianity". Add two public hostnames, both on `brauckmann.xyz`:
   - path `mere-christianity`
   - path `api/mc-progress`
4. Add a policy: **Action** Allow, **Include** Emails, listing your brother's email (and yours
   if you want to try it).
5. Leave **One-time PIN** as the login method (it's on by default), and save.
6. From the application's overview, copy the **Application Audience (AUD) Tag**.
7. Note your team domain from **Settings**: `https://<team>.cloudflareaccess.com`.

### 2. Create the KV store and bind it

1. In the main Cloudflare dashboard, go to **Storage & Databases → KV** (or **Workers & Pages → KV**)
   and create a namespace called `mc-progress`.
2. Open the Pages project for this site, then **Settings → Bindings → Add → KV namespace**.
   Variable name: `MC_PROGRESS`; namespace: `mc-progress`. Add it for Production.

### 3. Add the two variables

In the Pages project, **Settings → Variables and Secrets**, add for Production:

| Name | Value |
| --- | --- |
| `ACCESS_TEAM_DOMAIN` | `https://<team>.cloudflareaccess.com` |
| `ACCESS_AUD` | the AUD tag from step 1 |

### 4. Redeploy and check

Redeploy the latest production deployment so the bindings take effect. Then open
`brauckmann.xyz/mere-christianity` in a private window: you should get the Cloudflare sign-in,
receive a code by email, land on the page, and see **Saved** in the top-right after answering a
question.

The function checks the Access token's signature, audience, issuer and expiry on every request.
It returns `503` until all three settings exist, which the page treats as "save on this device".

## Editing the content

Everything the reader sees is in `content.ts`. Each step has the question and answers, a short
summary (`s`), Lewis's fuller reasoning (`l`), the skeptic's view (`ob`/`re`), the claim being
judged (`c`), which earlier steps it leans on (`dep`), and three sticking points (`d`). All of it
is paraphrased; keep quotations from the book short.
