---
name: sofia-publish
description: >-
  Write and publish a social-media post with Sofia. Use when asked to post, draft, schedule or
  publish something to Instagram, Facebook, X or LinkedIn, to reuse a media from the library, to
  add a photo, to connect a social network that is missing, or to check whether a post went out.
  Drives the Sofia MCP tools.
---

# Publishing with Sofia

The `sofia` tools come with this plugin. You do not add an MCP server, and there is no key to
paste: the first call returns a 401, your client follows it to Sofia's consent screen, and the
user approves in their browser. The first consent asks for every scope at once (`read`, `write`,
`publish`, `stats`, `media`).

## Which establishment

Every tool takes an optional `establishmentId` or `establishmentName`. With one establishment,
Sofia resolves it. With several, a tool answers `{ kind: "choose_establishment", establishments:
[...] }`: that is **not an error**, and nothing is done yet. Follow what the result says: where it shows
a view, the user picks there, so do not list the establishments in text; without a view, list them and
ask. Then call the same tool again with the chosen id, and pass it to every later call. Never pick for
the user.

## The order that works

1. **`list_connected_accounts`**: a network is publishable only if it is `connected` and its
   `publishPermission` is not `missing`. It also lists `missingPlatforms`, the networks Sofia
   offers that this establishment has not connected yet.
2. **The visual**, chosen by the user (see below). Instagram needs one.
3. **`create_publication_draft`**: the post, saved as a draft. Nothing is scheduled, nothing goes
   out. It shows the user a card of the post, with what it still lacks. When the user gave a time,
   pass it as `suggestedSchedule`: it pre-fills the card and schedules nothing.
4. **`schedule_publication`** to send it later, or **`publish_publication`** to send it now. Both
   send to a real audience: confirm with the user first. `validate_publication`, which approves a
   post waiting for validation, does too.
5. **`get_publication`** to confirm what actually went out, network by network. When one network
   failed, `retry_publication` sends to that one again and leaves the others alone: it reaches the
   real audience too, so confirm first.

`show_publication` shows a post to the user when they ask to see it; `get_publication` shows
nothing. `share_publication` makes a public preview link that anyone can open: confirm first.

`unschedule_publication` puts a scheduled post back to draft; `reschedule_publication` moves it;
`update_publication` rewrites it. `delete_publication` cannot be undone: it deletes the post in
Sofia, and a post already published on Facebook, X or LinkedIn is removed from the network too. On
the other networks, Instagram included, the published post stays online. Say which applies and wait
for the user's confirmation before calling it. `create_publication` is a legacy tool: prefer
`create_publication_draft`, and never use it for TikTok.

A request sent from a Sofia view ends with a line that names its establishment. Do what it asks:

- **It asks to create a post**: the user set everything there, so create the draft in the same turn,
  without a question, unless it carries no visual.
- **It confirms a sending** (publish now, or send again to a network that failed): the view already
  asked. Call `publish_publication` or `retry_publication` with the ids it gives, without a new draft, a
  question about the visual or a second confirmation. One case remains: a TikTok notice that the message
  does not say was agreed to, as when it sends again. Show it and wait for a yes.

When Sofia does not answer, the post may still have been saved or sent: do not tell the user that nothing
left, and read before you try again. With a `publicationId`, call `get_publication`. After a creation
that gave you none, look for the post with `list_publications`.

## The visual is the user's choice

Sofia refuses a media of the library that the user did not choose (`media_not_chosen`): nothing is
created. Finding a good one yourself is not a choice, even when it is the only candidate. Three ways
count:

- **They pick it.** `pick_media` shows one to six candidates; the click comes back as a message with
  an id. Pass that id **exactly as written**: it proves the choice.
- **They name the file.** Find it with `find_media`, then pass its id and the name they said in
  `namedMedia`. What the photo shows is not its name. In a client that shows no view, list the file
  names in words and use the one they answer. Lite refuses a search
  (`plan-library-search-not-included`): read the library page by page, without `search`.
- **They just added it**, through you or in Sofia.

When they gave no visual, ask before the draft: one of their library, a file of theirs, or text only
where the network takes it. `search_media` shows them the library.

To import a file you hold, `create_media_upload` reserves an upload: run its `curlExample` in your
shell, then call `confirm_media_upload`. The sandbox of claude.ai and Cowork rarely reaches that
address, so there, check first with `curl -sI https://upload.sofia-post.com`: a 404 means it is
reachable. On any other answer, or when you have no shell, call **`show_media_upload`**: its view lets
the user add the file themselves. Once they say it is done, `find_media` returns it, with no
`confirm_media_upload`.

## TikTok

Offer it only when `list_connected_accounts` lists it.

- `get_publishing_options` gives what the connected account may choose there (audiences,
  interactions, video length). The other networks have no options to read.
- When a publication or a campaign carries `publishingTerms`, show the user each notice **word for
  word** before you schedule, validate, publish or accept, and go on only once they agree. The
  network requires that the person sees it before the upload.

## YouTube is done in Sofia

No tool takes YouTube, not even for a draft, and its figures and comments are not served here. Say
so, and send the user to <https://app.sofia-post.com>, where they choose YouTube and approve each
video themselves. Do not offer to try.

## When a network is missing

The user connects a network **themselves, in their browser, on Sofia**, never in this
conversation. You never ask for a password, a code or a token.

1. Call **`connect_social_account { platform }`** (same establishment as the rest of the
   conversation). Its view opens Sofia on the network's authorization.
2. Relay its `instructions`, then wait for the user to say it is done. Do not poll.
3. Call **`list_connected_accounts`** again and continue once the network is `connected`.

`platform_already_connected` and `platform_not_offered` are answers, not failures: say them, do
not retry.

## Media references travel whole

Pass the `{ id, url }` of a media **exactly as Sofia gave it**. Do not rebuild the URL, strip its
query string or keep one from a previous session: media addresses expire.

## Scheduling

Two mutually exclusive fields, never both:

- `scheduledLocal { dateTime, timeZone, disambiguation? }`: a wall-clock time in a named zone. Use
  it whenever the user says "Tuesday at 9". `get_establishment` gives the zone in
  `location.timezone`.
- `scheduledAt`: an absolute ISO instant, with its offset.

Sofia refuses a naive datetime rather than guessing an offset. When a clock goes back, an hour
happens twice: Sofia answers `ambiguous` with both instants, show them and ask. When it goes
forward, an hour does not exist: Sofia answers `skipped`, and the user picks another time.

## When the plan says no

Each establishment has its own offer: Free, Lite or Plus. Free has a monthly number of posts per
network, and it does not open the library: a photo the user sends still works. Lite lets the user browse
the library, Plus also searches it. An account from before these offers may hold an older plan with
other limits: go by what Sofia answers, not by this list. A post beyond the monthly quota is refused
with `plan-publication-quota-reached`. Call `get_subscription` with that `reason`, `upgradeTo`,
`renewsAt` and `platforms`: it shows the user their plan and the offer that lifts the limit, taken on
Sofia. Never work around the limit.
