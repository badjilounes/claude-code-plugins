# Sofia (Claude Code plugin)

Use **Sofia** from Claude to draft, schedule and publish posts, plan campaigns and compare
results across your connected social networks. You need a Sofia account and authorize access
in your browser.

## Install

In the Claude app, open **Customize → Plugins**, add the `badjilounes/claude-code-plugins`
marketplace and install **Sofia**. See the [Claude setup guide](https://www.sofia-post.com/en-US/ai-agents/claude).

In Claude Code, run these two commands.

```bash
claude plugin marketplace add badjilounes/claude-code-plugins
claude plugin install sofia@badjilounes
```

Your first request opens Sofia's consent screen in your browser. Sign in or create your Sofia
account there, approve, and come back to the conversation.

You do not need an API key or a password in a config file. The plugin connects to one MCP server.

```json
{ "mcpServers": { "sofia": { "type": "http", "url": "https://mcp.sofia-post.com" } } }
```

## First steps

Sofia needs these before it can publish. Both start in the conversation:

1. **Set up your business.** Write to Claude: `Set up Sofia for my business`. Give its name and
   what it does.
2. **Connect a network.** Choose Instagram, Facebook, X, LinkedIn or TikTok if available.
   Authorize the network in your browser, on Sofia. Claude never needs your network password.
   YouTube is not open to assistants: its videos are approved in the Sofia app.

During the setup you also choose how Sofia publishes: automatically, or only after you approve. If
you choose automatic, campaign posts can go out without another approval, starting with a first
campaign Sofia may prepare after the setup.

## Try it

- `Which networks are connected to my business in Sofia?`
- `Draft a Facebook post in Sofia announcing our weekend brunch. Save it as a draft only.`
- `Show me how my Instagram posts performed in Sofia over the last 28 days.`

## Add a photo or video

Choose an existing item or ask to add a specific file to an establishment. With native file
transfer enabled, Claude asks for approval and sends the selected file to `upload.sofia-post.com`.
Sofia receives a file reference, type, size and any supplied name or digest to prepare the transfer.
Only after approval does Claude send the file itself. Sofia checks the file and adds it to the
selected establishment's library. Decline to stop the transfer.

If native transfer is unavailable, choose your file in Sofia's upload view. Without a view, use
the link to the media library on <https://app.sofia-post.com>. Tell Claude when the upload finishes
so it can find your file. If a transfer was interrupted, check the library before adding it again.

Saving a draft or adding a photo does not schedule a post. Check the post, audience and time
before approving publication. Anyone with a public preview link can view the shared post.

## What Sofia can do in your name

- **Publish:** send or schedule posts to your networks, retry a failed post, approve a post or a
  campaign plan. Your real audience sees them.
- **Delete:** remove a post from Sofia. On Facebook, X and LinkedIn, a published post is deleted from
  the network too. Remove a product or a planned post.
- **Change:** edit your posts, campaigns, business profile, products, writing style, time zone and
  post signature. Add photos and videos.
- **Access:** connect a network once you authorize it. Open or close a public preview link of a post.

No tool pays, changes your Sofia plan or manages your team.

## Sofia promotion in your posts

Off by default. If you turn on the Sofia signature, each new caption ends with "✦ Posted with Sofia",
in your language, on every network. You can sign with your brand name instead, or remove the
signature, by asking Claude or in Sofia's settings.

## What you are agreeing to

The consent screen names the application, the domain it will redirect to and the permissions
it requests. The first consent requests all five scopes together.

| Scope | What it opens |
| --- | --- |
| `read` | profile, connected accounts, media library, publications, campaigns, plan |
| `write` | Create and edit posts, campaigns and media, connect networks and complete setup. Automatic mode can start a campaign. Deleting a post also removes it from Facebook, X and LinkedIn if already published there. |
| `publish` | send a post, schedule one, accept a campaign plan |
| `stats` | reach, engagement, per-post metrics, comments |
| `media` | add photos and videos to your media library |

If you see `insufficient_scope`, check the permissions in Sofia. Reconnect only if you want to
grant the missing permission. Never paste passwords or access tokens into the conversation.

## Revoking

**Sofia → Settings → Connected apps → Revoke.** It takes effect on the connector's next
call — not when some token expires. Signing out of all your devices on the web revokes your
connectors too; the reverse is not true.

## Choosing the establishment

If you manage several establishments, choose one in the Sofia view or name it in the conversation.
The connector can access only establishments you belong to. When you leave one, the connector
loses access to it.

## The tools

**Setup** — `get_establishment`, `list_establishments`, `set_up_establishment`,
`rename_establishment`, `get_sofia_profile`, `get_profile_build_status`, `analyze_brand_site`,
`get_brand_analysis`, `apply_brand_analysis`, `open_home`, `open_establishment`,
`set_establishment_time_zone`, `set_publication_signature`

**Brand** — `update_brand_profile`, `add_brand_product`, `update_brand_product`,
`remove_brand_product`, `preview_brand_strategy`, `change_brand_strategy`,
`comment_brand_strategy`, `restore_brand_strategy`, `refresh_brand_source`

**Networks** — `list_connected_accounts`, `connect_social_account` (a link to Sofia where you
authorize a missing network in your browser), `get_supported_platforms`, `get_publishing_options`

**Media** — `find_media`, `get_media`, `search_media`, `pick_media`, `show_media`,
`show_media_upload`, `choose_media_cover`, `restore_media_cover`, `rerun_media_analysis`.
When available, `import_media_file` handles a single JPEG, PNG or WebP up to 10 MiB or an MP4
or MOV up to 100 MiB. Other clients can still use `create_media_upload` and `confirm_media_upload`.

**Publications** — `create_publication_draft`, `get_publication`, `show_publication`,
`list_publications`, `update_publication`, `schedule_publication`, `reschedule_publication`,
`unschedule_publication`, `publish_publication`, `retry_publication`, `validate_publication`,
`share_publication`, `revoke_publication_share`, `delete_publication`, and the legacy `create_publication`

**Campaigns** — `prepare_campaign_plan`, `create_campaign`, `propose_campaign_plan`,
`list_campaigns`, `get_campaign`, `accept_campaign_plan`, `reject_campaign_plan`,
`edit_planned_publication`, `rewrite_planned_publication`, `remove_planned_publication`,
`retry_campaign_planning`, `attach_campaign_media`, `update_campaign`,
`add_publication_to_campaign`, `get_sofia_capabilities`

**Statistics** — `get_statistics`, `rank_publications`, `get_publication_performance`,
`dismiss_statistics_advice`, `restore_statistics_advice`, `get_cross_network_insights`,
`get_network_insights`, `list_network_publications`, `get_publication_metrics`,
`list_post_comments`, `get_content_audit`

**Plan** — `get_subscription` shows your current plan and available options on request.
You manage your subscription in Sofia.

## Skills

- **`sofia-get-started`** checks setup, connected networks, brand settings and plan details.
- **`sofia-publish`** helps you choose media, draft a post, approve a time and verify delivery.
- **`sofia-campaign`** helps you prepare, revise and approve a series of posts.
- **`sofia-stats`** compares performance and explains missing or delayed figures.

## Elsewhere than Claude Code

The same server works with any MCP client that speaks OAuth. The URL is always
`https://mcp.sofia-post.com` — the bare domain, nothing to append. The former address,
`https://mcp.sofia-post.com/mcp`, keeps working for connections that already use it.

| Client | How |
| --- | --- |
| Claude Code | this plugin, or `claude mcp add --transport http sofia https://mcp.sofia-post.com` |
| claude.ai | choose Sofia in the Connectors Directory for native transfers |
| Cursor | add an MCP server of type `http` with that URL |
| ChatGPT | developer mode → add a connector |
| Gemini | add an MCP server with that URL |

Support for interactive views, file transfer and permission changes varies by client.
[Claude file transfers](https://claude.com/docs/connectors/building/files) require a Directory
connection, an approved file host and access on your account. Adding a server by URL or installing
this plugin alone does not grant that access. If you have two Sofia connections, choose the
Directory connection for transfers.

## Data and support

The plugin contains four skills and a remote MCP connection. It installs no local service
or hooks. Claude sends tool arguments to <https://mcp.sofia-post.com> under your Sofia account.
Depending on the request, these can include business details, post text, media references,
campaign goals, selected networks and publication times. Sofia returns the requested account
information, media, posts, statistics or comments. When you authorize publication, Sofia sends
the post and its selected media to the chosen networks.

Sofia records usage information associated with your account, including tool names, time taken,
outcome, the application, the model when provided and interactions with its views. Sofia does not ask
Claude why it calls a tool, and these records leave out the content of your requests and the results.
When the application identifies its own session, they keep only a fingerprint of it, to group calls.
See the [privacy policy](https://www.sofia-post.com/en-US/privacy-policy)
for details on analytics, retention and your rights. The [terms of use](https://www.sofia-post.com/en-US/terms-of-use)
cover the service.

If a request times out, check your posts or calendar in Sofia before retrying to avoid
duplicates. For setup help, see the [connector guide](https://support.sofia-post.com/en-US/aide/agent/ai-connector).
For support or security reports, [contact Sofia](https://www.sofia-post.com/en-US/contact)
or email `support@sofia-post.com`.

## Requires

Sofia 2026.09 or later, and a Claude Code that supports HTTP MCP servers with OAuth.
