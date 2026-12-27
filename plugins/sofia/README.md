# Sofia (Claude Code plugin)

Drive **Sofia**, the multi-channel AI social-publishing platform, from Claude: Claude Code, claude.ai and Cowork.

## Install

```bash
claude plugin marketplace add badjilounes/claude-code-plugins
claude plugin install sofia@badjilounes
```

Your first request opens Sofia's consent screen in your browser. Sign in or create your Sofia
account there, approve, and come back to the conversation.

**No key to paste. No password in a config file.** The plugin's entire configuration is one URL:

```json
{ "mcpServers": { "sofia": { "type": "http", "url": "https://mcp.sofia-post.com" } } }
```

Any valid Sofia account works. There is no waiting list.

## First steps

Sofia needs these before it can publish. Both start in the conversation:

1. **Set up your business.** Write to Claude: `Set up Sofia for my business`. Give its name and
   what it does.
2. **Connect a network.** Instagram, Facebook, X or LinkedIn: Claude gives you a link, and you
   authorize the network in your browser, on Sofia. Claude never sees your network password.
   YouTube is not open to assistants: its videos are approved in the Sofia app.

During the setup you also choose how Sofia publishes: automatically, or only after you approve. If
you choose automatic, campaign posts can go out without another approval, starting with a first
campaign Sofia may prepare after the setup.

Then ask for a first post:

- `Draft an Instagram post announcing our new weekend brunch`
- `Schedule this draft for Tuesday at 9am`
- `How did my posts perform over the last 28 days?`

## What you are agreeing to

The consent screen names the application asking, the domain it will redirect to, and the
permissions it wants. The first consent asks for all of them at once: claude.ai does not come back
for a narrower one later, so asking one at a time left it stuck on a refusal.

| Scope | What it opens |
| --- | --- |
| `read` | profile, connected accounts, media library, publications, campaigns, plan |
| `write` | create and modify posts, campaigns and media, and hand you a link to connect a missing network; also delete a post, which removes it from Facebook, X and LinkedIn when it is already published there, and finish the setup, which in automatic mode can start a first campaign |
| `publish` | send a post, schedule one, accept a campaign plan |
| `stats` | reach, engagement, per-post metrics, comments |
| `media` | add photos and videos to your media library |

A tool outside the permissions you granted answers `insufficient_scope` and does nothing.

An application you do not recognise is flagged as such on the consent screen. A recognised
integration is only ever labelled recognised when **both** its declared identity and its
redirection match what Sofia expects — a familiar-looking domain is not enough.

## Revoking

**Sofia → Settings → Connected apps → Revoke.** It takes effect on the connector's next
call — not when some token expires. Signing out of all your devices on the web revokes your
connectors too; the reverse is not true.

## Choosing the establishment

If your account manages several establishments, you pick one **in the conversation**: the tool
answers `{ kind: "choose_establishment", establishments: [...] }`, the assistant shows you the
list and calls again with your answer. One establishment and it never asks. The consent you gave carries no
establishment — it says "this person, on whichever establishment they are currently a member of".
Leave one, and the connector loses it at the same moment you do.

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
`create_media_upload`, `confirm_media_upload`, `show_media_upload`, `choose_media_cover`,
`restore_media_cover`, `rerun_media_analysis`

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

**Plan** — `get_subscription`: your plan, what it allows and the next offer, with a button that
opens Sofia to take it. Nothing is paid in the conversation.

## Skills

- **`sofia-get-started`** — where the establishment stands, the setup in the conversation, how
  Sofia writes for the brand, and the plan.
- **`sofia-publish`** — accounts → visual, chosen by the user → draft → schedule or publish →
  verify. Scheduling in a named timezone, what Sofia does on the two nights a year when an hour
  happens twice or not at all, and the notice a network requires before a post is sent to it.
- **`sofia-campaign`** — Sofia writes the plan and the user reviews it, or the user dictates it;
  why the control level is a Sofia preference rather than an agent parameter.
- **`sofia-stats`** — which tool answers which question, how old the figures are, and why an
  absent figure is not zero.

## Elsewhere than Claude Code

The same server works with any MCP client that speaks OAuth. The URL is always
`https://mcp.sofia-post.com` — the bare domain, nothing to append. The former address,
`https://mcp.sofia-post.com/mcp`, keeps working for connections that already use it.

| Client | How |
| --- | --- |
| Claude Code | this plugin, or `claude mcp add --transport http sofia https://mcp.sofia-post.com` |
| claude.ai | find Sofia in the connectors directory, or add a custom connector with the URL |
| Cursor | add an MCP server of type `http` with that URL |
| ChatGPT | developer mode → add a connector |
| Gemini | add an MCP server with that URL |

> **Interop is verified client by client, and this table says what is configured, not what was
> observed.** Each client's real behaviour — how it registers, whether it follows a step-up on
> `insufficient_scope`, how it handles refresh and revocation — is recorded in the Sofia
> repository as it is actually tested. Where a client has not been through that yet, expect the
> connection to work and the finer points to be unproven.

## Data and support

The plugin runs no code on your machine: it holds skills and the address of Sofia's server. What
you ask Claude to do with Sofia is sent to `https://mcp.sofia-post.com`, under your account.

- Privacy policy: <https://www.sofia-post.com/en/privacy-policy>
- Help: <https://support.sofia-post.com/en/aide/agent/ai-connector>, or `support@sofia-post.com`

## Requires

Sofia 2026.09 or later, and a Claude Code that supports HTTP MCP servers with OAuth.
