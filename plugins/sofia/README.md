# Sofia (Claude Code plugin)

Drive **Sofia**, the multi-channel AI social-publishing platform, from Claude: Claude Code, claude.ai and Cowork.

## Install

```bash
claude plugin marketplace add badjilounes/claude-code-plugins
claude plugin install sofia@badjilounes
```

Then ask for anything Sofia does. The first call returns a 401, Claude Code follows it to Sofia's
consent screen, you approve in your browser, and that is the whole setup.

**No key to paste. No password in a config file.** The plugin's entire configuration is one URL:

```json
{ "mcpServers": { "sofia": { "type": "http", "url": "https://mcp.sofia-post.com" } } }
```

Any valid Sofia account works. There is no waiting list.

## What you are agreeing to

The consent screen names the application asking, the domain it will redirect to, and the
permissions it wants. The first consent asks for all four at once: claude.ai does not come back
for a narrower one later, so asking one at a time left it stuck on a refusal.

| Scope | What it opens |
| --- | --- |
| `read` | profile, connected accounts, media library, publications, campaigns, plan |
| `write` | create and modify posts, campaigns and media, and hand you a link to connect a missing network — nothing is sent to a network |
| `publish` | send a post, schedule one, accept a campaign plan |
| `stats` | reach, engagement, per-post metrics, comments |

You can narrow the grant when you consent; a tool outside it answers `insufficient_scope`.

An application you do not recognise is flagged as such on the consent screen. A recognised
integration is only ever labelled recognised when **both** its declared identity and its
redirection match what Sofia expects — a familiar-looking domain is not enough.

## Revoking

**Sofia → Settings → Connected applications → Revoke.** It takes effect on the connector's next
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
`get_brand_analysis`, `apply_brand_analysis`, `update_brand_profile`, `add_brand_product`

**Networks** — `list_connected_accounts`, `connect_social_account` (a link to Sofia where you
authorize a missing network in your browser), `get_supported_platforms`, `get_publishing_options`

**Media** — `find_media`, `get_media`, `search_media`, `pick_media`, `show_media`,
`create_media_upload`, `confirm_media_upload`

**Publications** — `create_publication_draft`, `get_publication`, `list_publications`,
`update_publication`, `schedule_publication`, `reschedule_publication`, `unschedule_publication`,
`publish_publication`, `validate_publication`, `share_publication`, `revoke_publication_share`,
`delete_publication`, and the legacy `create_publication`

**Campaigns** — `prepare_campaign_plan`, `create_campaign`, `propose_campaign_plan`,
`list_campaigns`, `get_campaign`, `accept_campaign_plan`, `reject_campaign_plan`,
`edit_planned_publication`, `remove_planned_publication`, `attach_campaign_media`,
`update_campaign`, `add_publication_to_campaign`, `get_sofia_capabilities`

**Statistics** — `get_cross_network_insights`, `get_network_insights`,
`list_network_publications`, `get_publication_metrics`, `list_post_comments`, `get_content_audit`

**Plan** — `get_subscription`: your plan, what it allows and the next offer, with a button that
opens Sofia to take it. Nothing is paid in the conversation.

## Skills

- **`sofia-get-started`** — where the establishment stands, the setup in the conversation, and
  the plan.
- **`sofia-publish`** — accounts → media → draft → schedule or publish → verify. Scheduling in a
  named timezone, and what Sofia does on the two nights a year when an hour happens twice or not
  at all.
- **`sofia-campaign`** — Sofia writes the plan and the user reviews it, or the user dictates it;
  why the control level is a Sofia preference rather than an agent parameter.
- **`sofia-stats`** — read `status` before `value`; `unavailable` is not zero.

## Elsewhere than Claude Code

The same server works with any MCP client that speaks OAuth. The URL is always
`https://mcp.sofia-post.com` — the bare domain, nothing to append. The former address,
`https://mcp.sofia-post.com/mcp`, keeps working for connections that already use it.

| Client | How |
| --- | --- |
| Claude Code | this plugin, or `claude mcp add --transport http sofia https://mcp.sofia-post.com` |
| claude.ai | Settings → Connectors → Add custom connector, paste the URL |
| Cursor | add an MCP server of type `http` with that URL |
| ChatGPT | developer mode → add a connector |
| Gemini | add an MCP server with that URL |

> **Interop is verified client by client, and this table says what is configured, not what was
> observed.** Each client's real behaviour — how it registers, whether it follows a step-up on
> `insufficient_scope`, how it handles refresh and revocation — is recorded in the Sofia
> repository as it is actually tested. Where a client has not been through that yet, expect the
> connection to work and the finer points to be unproven.

## Requires

Sofia 2026.09 or later, and a Claude Code that supports HTTP MCP servers with OAuth.
