---
name: sofia-get-started
description: >-
  Start with Sofia after connecting it. Use when the user has just connected Sofia, asks how to
  begin or what it can do, which establishment and networks are ready, or what their Sofia plan
  includes, and when a Sofia tool says the establishment is not set up. Drives the Sofia MCP tools.
---

# Getting started with Sofia

Sofia publishes social media posts for one establishment at a time: a restaurant, a shop or a
service business.

1. **A precise request goes straight to the tool that serves it.** Do not read the establishment
   first: if it is not set up, that tool says so. Call **`get_establishment`** only when the user
   has asked for nothing precise yet ("hello", "I just connected Sofia", "where do we start?",
   "what can you do with Sofia?"). When your client does not offer it (claude.ai lets a user block
   a connector's read-only tools), call **`list_establishments`**: it carries the same `setup`
   state. A request that has nothing to do with Sofia calls no Sofia tool.
2. **Not set up yet** (a tool refuses with `establishment_not_set_up`, or `setup.isNamed` is
   false): say Sofia's message, which asks whether to set the establishment up now, here or on
   app.sofia-post.com/onboarding. Wait for yes or no, and ask for nothing else in that reply. On a
   **yes**, call `list_establishments`: its view takes the name and activity, connects a first
   network and says how Sofia publishes. Let the view run; without a view, ask the name and the
   activity yourself and call `set_up_establishment`. Once the setup is done, go back to what the
   user asked for at first. On a **no**, do not insist.
3. **Named, no network yet** (`setup.hasActivity` true, `setup.isOnboardingCompleted` false): the
   same question comes first. On a yes, call `list_establishments` too. It answers with the view
   that connects a first network; let it run and do not offer a network in text. Without a view, offer one with `connect_social_account`; the
   user authorizes it in their browser, on Sofia. Then call `set_up_establishment` again with the
   `controlMode` the user chose (`auto` or `manual`: ask, never choose for them). A mode given
   before the first network is saved at once, and the answer says so. Before they choose, tell them
   what it changes: closing the setup can start a first campaign. With `auto`, its posts can go out
   without another approval; with `manual`, they wait for it.
4. **Ready**: say in one sentence which establishment and networks are ready, then offer to draft
   a first post.

Never ask for a password or a network credential, and never publish or schedule anything yourself
during the setup.

## The plan

`get_subscription` shows the user their Sofia plan (Free, Starter, Autopilot or Business), what it
allows and what the next offer adds, in a view whose button opens Sofia, where they take it in
their browser. Nothing is paid in the conversation. Call it when the user asks about their plan,
and whenever a tool refuses with a plan code (`plan-…`) or `plan-exhausted`, passing that `reason`,
`upgradeTo`, `renewsAt` and `platforms`. Never work around a limit of the plan.
