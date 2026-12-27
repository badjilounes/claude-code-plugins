---
name: sofia-campaign
description: >-
  Run a Sofia campaign, a series of posts around one objective. Use when asked to plan a
  campaign, propose a schedule of posts, review, accept or reject a plan Sofia proposed. Drives
  the Sofia MCP campaign tools.
---

# Campaigns with Sofia

A campaign is one objective and a plan of publications.

## The usual way: Sofia writes the plan, the user reviews it

Call **`prepare_campaign_plan`** with the objective. Sofia writes the plan in about a minute and
it **waits for the user's approval whatever the establishment's preference**: nothing is scheduled before
the user has reviewed it. Tell the user, then follow it with **`get_campaign`**, which carries
`planning` (how far along it is) until the status is `awaiting_plan_validation`. Its view shows
the plan day by day.

Then **`accept_campaign_plan`** (it schedules the posts: confirm with the user first, and when
`get_campaign` carries `publishingTerms`, show each notice word for word before accepting; a message
from the view that accepts the plan is that confirmation) or
**`reject_campaign_plan`** with a reason; the reason steers the plan Sofia writes next. If Sofia
cannot write that next plan, `get_campaign` says so (status `failed`, the last plan `rejected`):
call `retry_campaign_planning`, which does not count as a new campaign. `planningRetriesLeft` says how
many retries remain; once there are none, the Sofia team takes over (Contact support, in Sofia). Do not
create another campaign for it.

Before accepting:

- `edit_planned_publication` changes an entry's title, text, day or time as the user dictates it.
- `rewrite_planned_publication` has Sofia write one entry again, with an instruction if they give one.
- `remove_planned_publication` drops an entry.
- `attach_campaign_media` adds a visual, which the user chooses: with `pick_media`, by naming the file,
  or by sending it. A media you chose yourself is refused (`media_not_chosen`).

## When the user dictates the posts

Only then write the plan yourself: `get_sofia_capabilities` lists the valid templates, tones and
posting strategies, use those **exact** values. Create the campaign with `prepare_campaign_plan`,
follow `get_campaign` until the status is `awaiting_plan_validation`, show the user your plan, and once
they agree, hand it over with `propose_campaign_plan`, the only tool that takes one: it replaces the plan
Sofia wrote. Handed over earlier, your plan could be replaced by Sofia's. Sofia refuses a plan whole, with
a named reason, rather than keeping half of it: fix and resubmit.

**Always confirm the plan with the user before calling `propose_campaign_plan`.** When the establishment
publishes automatically, submitting the plan may schedule its posts at once. Only a campaign created with
`prepare_campaign_plan` is sure to wait for `accept_campaign_plan`. On any other campaign, never assume that
a separate approval will follow: read the status in the answer, and tell the user whether the posts are
scheduled or still waiting. A plan with TikTok goes only to a campaign created with `prepare_campaign_plan`,
since its notice must be shown before anything is scheduled.

`create_campaign` takes no plan and follows the establishment's preference: when it is automatic, the
plan Sofia writes is accepted at once and its posts are scheduled. Use it only when the user explicitly
asks Sofia to proceed without reviewing the plan, and never for a campaign on TikTok, whose notice must
be shown before the plan is scheduled. YouTube takes no campaign here: it is done in Sofia.

## The control level is not yours

Whether a campaign runs with a human in the loop is the **establishment's preference**, set in Sofia.
No tool takes a `controlLevel`, and the API refuses one coming from a connector. A user who wants
"fully automatic" changes it in Sofia: one screen, and it is their decision.

## When the plan says no

Each establishment has its own offer. Free includes no campaign. Lite allows one a month, of 7 days at
most; Plus as many as they want, of 31 days at most. An account from before these offers may hold an
older plan with other limits: go by what Sofia answers, not by this list. A refusal comes with a plan
code (`plan-campaign-not-included`, `plan-campaign-too-long`, `plan-campaign-quota-reached`). Call
`get_subscription` with that `reason`, `upgradeTo` and `renewsAt`: it shows the user their plan and the
offer that lifts the limit, with a button that opens Sofia. Never work around it, for instance by
writing the posts of a refused campaign one by one.
