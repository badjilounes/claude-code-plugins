---
name: sofia-get-started
description: >-
  Start with Sofia after connecting it. Use at the start of a conversation about Sofia, when the
  user has just connected it, or asks how to begin, which establishment and networks are ready, or
  what their Sofia plan includes. Drives the Sofia MCP tools.
---

# Getting started with Sofia

Sofia publishes social media posts for one establishment at a time: a restaurant, a shop or a
service business.

A request that already names its establishment, such as one sent from a Sofia view, goes straight to
the tool that serves it: check nothing first. Otherwise:

1. Call **`get_establishment`** first. When your client does not offer it (claude.ai lets a user
   block a connector's read-only tools), call **`list_establishments`**: it carries the same
   `setup` state.
2. **Not named yet** (`setup.isNamed` false): call `list_establishments`. Before the setup it
   answers with a view where the user chooses to finish here or on the Sofia website, gives the
   name and activity, connects a first network and says how Sofia publishes. Let the view run;
   without a view, ask the name and the activity yourself and call `set_up_establishment`.
3. **Named, no network yet** (`setup.hasActivity` true, `setup.isOnboardingCompleted` false): call
   `list_establishments` too. It answers with the view that connects a first network; let it run
   and do not offer a network in text. Without a view, offer one with `connect_social_account`; the
   user authorizes it in their browser, on Sofia. Then call `set_up_establishment` again with the
   `controlMode` the user chose (`auto` or `manual`: ask, never choose for them). A mode given
   before the first network is saved at once, and the answer says so. Before they choose, tell them
   what it changes: closing the setup can start a first campaign. With `auto`, its posts can go out
   without another approval; with `manual`, they wait for it.
4. **Ready**: say in one sentence which establishment and networks are ready, then offer the next
   useful step: a first post when nothing has been published yet.

A tool that refuses with `establishment_not_set_up` sends you back to step 2: call
`list_establishments`, do not retry the refused call.

Never ask for a password or a network credential, and never publish or schedule anything yourself
during the setup.

## The brand

`open_establishment` shows everything the user can adjust: identity, time zone, signature, products,
and the strategy Sofia writes with. When a text does not sound like them:

- `preview_brand_strategy` shows the next post with other settings and saves nothing;
  `change_brand_strategy` saves them once the user agrees.
- `comment_brand_strategy` tells Sofia what sounds wrong, and she works that part out again.
- `restore_brand_strategy` goes back to what Sofia worked out.

## The plan

`get_subscription` shows the user their Sofia plan (Free, Lite, Plus or Business), what it allows
and what the next offer adds, in a view whose button opens Sofia, where they take it in their
browser. Nothing is paid in the conversation. Call it when the user asks about their plan,
and whenever a tool refuses with a plan code (`plan-…`) or `plan-exhausted`, passing that `reason`,
`upgradeTo`, `renewsAt` and `platforms`. Each establishment has its own plan. Never work around a
limit of the plan.
