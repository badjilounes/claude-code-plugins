---
name: sofia-publish
description: >-
  Write and publish a social-media post with Sofia. Use when asked to post, draft, schedule or
  publish something to Instagram, Facebook, X, LinkedIn or another network connected to Sofia, to
  reuse a media from the library, to add a photo, to connect a social network that is missing, or to check whether a post went out.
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
[...] }`: that is **not an error**, show the list, ask, then call again with the chosen id. Once
the user picked one, pass its `establishmentId` to every later call. Never pick for the user.

## The order that works

1. **`list_connected_accounts`**: a network is publishable only if it is `connected` and its
   `publishPermission` is not `missing`. It also lists `missingPlatforms`, the networks Sofia
   offers that this establishment has not connected yet.
2. **Media**: to reuse one for the post you write, `find_media` then `get_media` (neither shows a
   view). `search_media` is for showing the library to the user. To add a file, `create_media_upload`
   reserves an upload. If you hold the file in a sandbox, run its `curlExample`, then call
   `confirm_media_upload`. If you cannot, give the user its `userUploadUrl`: they drop the file on
   Sofia, and `find_media` returns it. Do not call `confirm_media_upload` for that deposit.
3. **`create_publication_draft`**: the post, saved as a draft. Nothing is scheduled, nothing goes
   out. It shows the user a card of the post.
4. **`schedule_publication`** to send it later, or **`publish_publication`** to send it now. Both
   send to a real audience: confirm with the user first.
5. **`get_publication`** to confirm what actually went out, network by network.

`unschedule_publication` puts a scheduled post back to draft; `reschedule_publication` moves it;
`update_publication` rewrites it. `delete_publication` cannot be undone: it deletes the post in
Sofia, and a post already published on Facebook, X or LinkedIn is removed from the network too. On
the other networks, Instagram included, the published post stays online. Say which applies and wait
for the user's confirmation before calling it. `create_publication` is a
legacy tool: prefer `create_publication_draft`, and never use it for YouTube or TikTok.

## YouTube and TikTok

Offer one of these networks only when `list_connected_accounts` lists it.

- `get_publishing_options` gives what the connected account may choose there (audiences,
  interactions, video length). The other networks have no options to read.
- On YouTube, Sofia publishes Shorts: a vertical video of 3 minutes at most, with a title.
- When a publication or a campaign carries `publishingTerms`, show the user each notice **word for
  word** before you schedule, validate, publish or accept, and go on only once they agree. The
  network requires that the person sees it before the upload.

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

A post beyond the plan's monthly quota is refused with `plan-publication-quota-reached`. Call
`get_subscription` with that `reason`, `upgradeTo`, `renewsAt` and `platforms`: it shows the user their plan
and the offer that lifts the limit, taken on Sofia. Never work around the limit.
