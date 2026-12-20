# Kept: from JSM reply to customer delivery

[![Watch the 2:59 film: Kept on a live Jira site](docs/images/film-thumbnail.jpg)](https://youtu.be/L66W3Q4g_qY)

**[Watch the film on YouTube (2:59)](https://youtu.be/L66W3Q4g_qY)**

[![CI](https://github.com/Marc-Dvci/kept/actions/workflows/ci.yml/badge.svg)](https://github.com/Marc-Dvci/kept/actions/workflows/ci.yml) ![Unit tests](https://img.shields.io/badge/unit_tests-169_passing-27735c) ![Cases](https://img.shields.io/badge/forecast_cases-36%2F36-27735c) ![Coverage](https://img.shields.io/badge/decision_core_coverage-92%25_lines-27735c) ![Licence](https://img.shields.io/badge/licence-MIT-24262c) ![Forge](https://img.shields.io/badge/Atlassian-Forge-0052CC)

**Kept turns the dates that support agents promise in Jira Service Management replies into tracked commitments,
ties each one to the Jira work and release that must deliver it, and alerts the owner when a release moves, so the
customer hears it from support before the date passes.** The Kept agent in Rovo, and any coding agent over MCP,
finds those promises, previews a release move before anyone makes it, and drafts the customer update.

In the audits I worked on, every commitment needed an owner, a source and evidence that it was met. Kept gives
each customer promise all three.

| | |
|---|---|
| Install | [Installation link](https://developer.atlassian.com/console/install/ed824ee8-f311-4683-b5da-5d5785e7ffd5?signature=AYABeM1oVtCN1GL620ym%2B%2BxFbv8AAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB8LWZAhiaPTac7g8FRIuYLwAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDA%2BHFVjt7tgKXtBXdwIBEIA7c7aIwMQnOLf7NxdEZLV8UBbfEkE4inFdgDTtgfvFw6x3lFgg%2B3MB1Yp1hNjQB8wyZCr%2BAZ4an5OGPkgAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFsBbXC6iYHvJFHdb%2F5oH%2FuAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMmLL6AuBEWBuXeTGWAgEQgDv0ZFgqAoX8ui6fxdu%2BgHgoxG%2FraAFVlCvXOgBSqnA5c2Yc%2F8%2BOs%2FtZp1oMeukg1BzaJlCZtcH7ps%2FeqwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEATzfL5izvFttq61wiDDEC80AAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwTwKviBDE6gvt6iGUCARCAO8%2FNE3QrkwPk8OZTywFeqtpfQriJLARZuX3FBNEwx%2FzlIPEVNNsuoI1elOmwiL%2F%2B6CqB5M7MMxnmtIsbAgAAAAAMAAAQAAAAAAAAAAAAAAAAAB1mNn6Vvd%2BeeuZN0mMQWjb%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADLTDT0MHszz3H9VEW3JlBZwDRkl%2FfQchBGdqoS0HwSfPvYrJqy495Y845dqDY2q88REafTvT%2B9Q34PiZSfz5GYqrA4%3D&product=jira) (Jira Service Management and Jira) |
| Track | Codegeist 2026 · Apps for Business Teams |
| Bonus | Best Agents (lead), Best app with Atlassian MCP, Best Teamwork Graph integration |
| Built with | Forge (Custom UI, resolvers, triggers, KVS custom entities, `graph:connector`, `rovo:agent`, `rovo:skill`, five `action` modules, `rovo:mcp`), Jira Service Management, Jira, Rovo, Teamwork Graph, TypeScript, React, Temporal |
| Runs on Atlassian | Eligible: no outbound calls and no server of its own, so every record stays on the Atlassian platform |
| Headline result | On the live site, a work item moved to Done in Jira left its customer promises open and noted their owner on each request; only the promise with recorded delivery became Kept ([replay scored from Jira](docs/REPLAY.md)). Moving the work to a later release put an internal note mentioning the owner on each customer's request 6 to 7 s later; repeated saves and label edits put none. The Kept agent in Rovo previews a release move by name before anyone makes it; 36 of 36 labelled forecast cases |

## For judges

| Criterion | Where to look |
|---|---|
| Technological implementation | [`manifest.yml`](https://github.com/Marc-Dvci/kept/blob/v1.2.1/manifest.yml) (issue panel, global page, two admin pages, triggers on issue, comment, version and sprint events, KVS custom entities, Teamwork Graph connector), [`src/index.ts`](https://github.com/Marc-Dvci/kept/blob/v1.2.1/src/index.ts) resolvers, [`src/forge/`](https://github.com/Marc-Dvci/kept/blob/v1.2.1/src/forge) (access, Jira and JSM, events, storage, graph, demo), [the agent's tools](https://github.com/Marc-Dvci/kept/blob/v1.2.1/src/core/agent.ts), [live run](#run-live), [replay scored from Jira](docs/REPLAY.md), [agent and MCP, live](#the-kept-agent-live) |
| Design | [See it work](#see-it-work), [the app](https://github.com/Marc-Dvci/kept/blob/v1.2.1/src/frontend/main.tsx) |
| Potential impact | [The problem](#the-problem): only 13% of customers reported receiving any proactive customer service |
| Innovation | [How it works](#how-it-works): promises captured from the agent's own words, tied to Jira releases, re-assessed by Jira's own events, and a Rovo agent that previews a release move before it happens |
| Presentation | [Evidence](#evidence), [claims](#claims), [sources](https://github.com/Marc-Dvci/kept/blob/v1.2.1/docs/SOURCES.md) |

## See it work

![The Kept promise register in Jira: eight customer promises, their states, the original words and the work behind them](docs/images/promise-register.png)

You need, as a Jira administrator, a Jira software project and a Jira Service Management service project on the
same site.

1. Install with the installation link above. Open **Apps > Kept**, then **Workspace settings** in Kept's sidebar.
   Under **Load the demo**, choose the software project as **Delivery work project** and the service project as
   **Support project (Jira Service Management)**, then click **Load the demo**. Kept creates the Atlas
   releases, five delivery work items, and JSM requests from six customer organisations answered by public replies.
2. The **Promise register** shows 8 confirmed promises across 6 organisations, each with its state, owner, agreed
   date, the agent's original words and the work behind it.
3. In **Capture inbox**, click **Review promise** on Basis's workspace-export reply, check the
   customer, owner, date, timezone and work keys, and click **Confirm promise**. The replies that name a release or
   a quarter are flagged for review.
4. In **Change impact**, choose **Export every workspace, in one file**: the read-only preview shows every promise
   that shares Atlas 2.8, before and after a one-week move.
5. In Jira, open **Releases** in the software project and move **Atlas 2.8** one week later. Kept's **Activity**
   shows an owner alert for each promise the move puts at risk, and each affected support request carries an
   internal note from Kept that mentions the owner, so Jira notifies them.
6. Open the work item **Export every workspace, in one file**. Loading the demo puts the Kept panel on every work
   item of both projects, and here it reads "3 customer promises depend on" it.
7. Move **Regional data hosting** to Done in Jira: Kept keeps both of its promises at risk, with "Jira work is
   done; customer availability still needs evidence", and notes the owner on each request. On a promise,
   **Record customer delivery**, **Agreed date change** and **Export evidence bundle** complete the
   record. Connect the Teamwork Graph connector in admin.atlassian.com (**Connected apps > Kept > View app
   details > Connections**) and click **Sync demo promises to Teamwork Graph** in **Workspace settings**. **Reset
   the demo** plays the scenario again; promises confirmed from your own requests keep their sources and plans.
8. On a site with Rovo, click **Ask Rovo**, then the agent selector, **Browse agents**, and **Chat** on **Kept**.
   Ask "Which customer promises are at risk right now?", "What happens to our promises if Atlas 2.8 moves a
   week?", "Find the commitments in support request SUP-9." (Rovo asks you to confirm before Kept queues the
   replies) and "Draft the update for Juniper."
9. For coding agents over MCP, an organisation admin turns on **Expose tools to MCP-compatible apps** in
   admin.atlassian.com (**Connected apps > Kept > View app details**). The endpoint is
   `https://mcp.atlassian.com/forge/ed824ee8-f311-4683-b5da-5d5785e7ffd5`.

Full steps: [docs/SETUP.md](docs/SETUP.md).

| The reply in JSM | Capture inbox | Confirm the promise |
|---|---|---|
| ![A public agent reply in JSM promising the workspace export by 20 November 2026, tracked in ATL-1](docs/images/public-reply-in-jsm.png) | ![Proposals from public JSM replies; a release name or a quarter is flagged for review](docs/images/capture-inbox.png) | ![The agent confirms customer, owner, agreed date, timezone and Jira work](docs/images/confirm-promise.png) |

| Change impact | Owner alerts after the Jira move | On the work item |
|---|---|---|
| ![Four promises newly at risk before Atlas 2.8 moves a week](docs/images/change-impact.png) | ![Four owner alerts recorded in Kept after Atlas 2.8 moved to 27 November](docs/images/owner-alerts.png) | ![The Kept panel on ATL-1: 3 customer promises depend on ATL-1](docs/images/issue-panel.png) |

| Delivery evidence | Teamwork Graph sync | Workspace settings |
|---|---|---|
| ![A promise is Kept only with recorded customer delivery and its evidence](docs/images/delivery-evidence.png) | ![8 demo promise documents accepted by Teamwork Graph](docs/images/teamwork-graph-sync.png) | ![Settings: field mapping, capture projects, demo loader and reset](docs/images/workspace-settings.png) |

## The problem

![A support reply promises the workspace export by 20 November; Atlas 2.8 moves to 27 November, and nobody tells the customer](docs/images/problem.png)

A support agent answers a customer in Jira Service Management: "We will deliver the workspace export by 20
November, tracked in ATL-1." Two days later, engineering moves the release that carries ATL-1 to 27 November. The
release lives in Jira, the promise lives in a reply, and nothing connects them. The customer finds out on 20
November.

Customers rarely hear first. In a Gartner survey of more than 6,000 customers, only 13% reported receiving any type
of proactive customer service, and proactive service results in a full point increase in Net Promoter Score
([Gartner, October 2020](https://www.gartner.com/en/newsroom/press-releases/2020-10-19-gartner-says-organizations-need-to-move-from-a-reacti)).
A later Gartner survey found that 82% of B2B customers contact the company after receiving proactive outreach
([destinationCRM on Gartner](https://www.destinationcrm.com/Articles/CRM-Insights/Insight/Consumers-Do-Contact-Customer-Service-After-Proactive-Outreach-152779.aspx)),
so the message has to say exactly which promise moved and to when.

Kept is for the support agents and customer success managers who make those promises, and the engineers whose
release dates decide whether they are kept.

## How it works

![Jira modules and events call Forge functions; one deterministic core with no model writes promises, alerts and graph documents](docs/images/architecture.png)

- **Captured from the agent's own words.** Public replies in the watched support projects become proposals. Kept
  checks that the comment is public, the author is a regular Atlassian account, and the administrator has approved that author for the service project. Unapproved authors and portal-only customers are refused. A release name or a quarter in place of a date is flagged for
  review. An edited reply must be reviewed again before confirmation.
- **Tied to the work.** Each promise lists the Jira work it needs. Kept reads each item's fix version and release
  date, sprint, status and Flagged field, and assigns On track, At risk, Needs evidence, Broken or Kept, with the
  reasons.
- **Re-assessed when Jira changes.** Forge triggers on version, sprint and issue updates find the dependent
  promises, re-read the canonical work from Jira, and record an owner alert when a promise newly falls at risk.
  Repeated delivery of the same event records one alert, and a move that keeps the date records none.
- **Heard where the owner works.** Each alert adds an internal note to the customer's request that mentions the
  owner, so Jira notifies them. Internal notes are shown to the service project's agents, never on the portal.
- **Seen by engineering, without the customer.** Someone who cannot open a promise's support request sees how many
  promises depend on the work item, in the panel, in Change impact and in the agent's preview, and nothing else
  about them.
- **Previewed before the move.** Change impact shows every promise sharing a release, before and after a proposed
  date, with owners and customers renewing within 60 days.
- **Closed by evidence.** Jira Done does not close a promise. Customer delivery needs a time, an evidence link and
  a note; an agreed new date keeps the original date and its outcome in the history.
- **Asked in Rovo or over MCP.** The Kept agent has five tools: find promises by customer, work item or status;
  explain one promise; review a customer's promises with a draft update; preview a release move by name; and
  capture the commitments in a support request into the Capture inbox. The same five tools reach coding agents
  over the Atlassian MCP server. Every tool runs as the caller, and the rule engine decides every status.
- **In the graph.** The demo promises sync to Teamwork Graph through a Forge graph connector, with the customer,
  date, linked work and source link. Promises confirmed from live customer replies stay in Forge storage, under Jira
  permissions.

Code computes every proposal, state and alert. There is no model in the decision.

## How Atlassian is used

| Product | How Kept uses it | Why |
|---|---|---|
| Jira Service Management | The JSM request API reads each public reply, its visibility and author; the demo raises real requests | The promise is made in the support reply |
| Jira | `jira:issuePanel`, `jira:globalPage`, two `jira:adminPage` modules; releases, sprints, Flagged field; `mypermissions` on every read and write | The plan that decides the promise lives in Jira |
| Forge | Custom UI and resolvers as the user; triggers on `avi:jira:updated:version`, `avi:jira:released:version`, sprint, issue and comment events; KVS custom entities `promise` and `work` with conditional transactions | No server of my own; Jira's events drive the alerts |
| Teamwork Graph | `graph:connector` with a connection-change function; `setObjects` for the demo promises as `atlassian:document` objects | Customer commitments sit beside the work in the organisation's graph |
| Rovo | `rovo:agent` Kept with five `action` modules and the `promise-review` `rovo:skill`; capture is a `CREATE` action, so Rovo asks the person to confirm it | Support and engineering ask about promises in plain words, in the products they already use |
| Atlassian MCP server | `rovo:mcp` exposes the same five tools at `mcp.atlassian.com/forge/<appId>` | A coding agent can check which customer promises depend on a work item before it moves the work |

## Evidence

| Check | Result | Reproduce |
|---|---|---|
| Labelled forecast cases | 36/36: 24 written before the engine, 12 kept apart until it was complete | `npm run eval` |
| Unit tests: capture, forecast, ledger, access, Jira adapter, events, graph, drafts, agent tools | 169 passing, in random order | `npm test` |
| Decision core coverage (`src/core`) | 91.6 % of lines, 85.8 % of branches | `npm run coverage` |
| Browser workflows on the replay, with axe-core accessibility checks | 15 passing | `npm run test:browser` |
| Type check, production build, Forge manifest validation | clean | `npm run audit` |

### Done in Jira is not delivery, scored from Jira

Production build 4.19.0 on a Forge demo site, 20 December 2026, after **Load the demo**. Every result below is read
from Jira: Kept's internal notes and the public comments on each support request, and each work item's status. The
expected result of each step was written down before the run. All nine steps: [docs/REPLAY.md](docs/REPLAY.md).

| Step in Jira | What Jira shows afterwards | Kept |
|---|---|---|
| Tom moves ATL-1 to the later Atlas 2.9 | One internal note on each of its 2 requests, mentioning the owner | Both At risk |
| Tom saves the same release again, then adds a label | No note | Unchanged |
| Marc moves Atlas 2.8 a week, after Kept's preview counts 1 promise newly at risk | 1 note | That promise At risk |
| Marc saves Atlas 2.8 with the same date again | No note | Unchanged |
| Marc moves ATL-2 to Done | One note on each of its 2 requests: "Jira work is done; customer availability still needs evidence" | Both At risk, neither Kept |
| Marc records Forma's delivery with its evidence link | No note | Forma Kept; Juniper, on the same Done work item, still At risk |
| Every support request, at the end | One public comment each, the agent's reply; all 5 Kept notes internal | 8 promises, none Kept without recorded delivery |

| ATL-2 is Done; Kept tells the owner on the request | The promise with recorded delivery is Kept; the other stays at risk |
|---|---|
| ![An internal note from Kept on SUP-52, mentioning Marc Donovici: the promise to Juniper for 31 December 2026 is now at risk; ATL-2: Jira work is done; customer availability still needs evidence. Below it, the agent's public reply links ATL-2, marked Done](docs/images/done-not-delivered-jira.png) | ![Kept's promise register: Forma's regional hosting on ATL-2 is Kept; Juniper's regional hosting on the same ATL-2 is At risk, because Jira work is done and customer availability still needs evidence](docs/images/done-not-delivered-kept.png) |

### Run live

Production install on marc-dvci.atlassian.net, 16 November 2026: software project "Atlas" (ATL) and service project
"Atlas Support" (SUP).

| Action | Result | Time |
|---|---|---|
| Load the full demo | 8 confirmed promises across 6 organisations, 3 replies in the Capture inbox | 32.8 to 36.8 s |
| Reset the demo | Demo promises and support requests deleted; the next load starts the scenario again | 14.4 to 15.9 s |
| Confirm a promise from a real JSM reply | Promise registered with its source, owner, date and work | 5.0 to 6.0 s |
| Preview a one-week move of Atlas 2.8 | 4 promises newly at risk, 5 customers in scope, 3 renewing within 60 days | |
| Move Atlas 2.8 from 20 to 27 November in Jira | 4 owner alerts recorded in Kept | 13.0 to 21.3 s, including page reloads |
| Open the issue panel on ATL-1 | "3 customer promises depend on ATL-1" | |
| Teamwork Graph sync | 8 demo promise documents accepted | 4.5 to 5.8 s |

![Kept in the Atlassian developer console: deployed to production, one installation, sharing on](docs/images/developer-console.png)

### Two accounts, live

Production build 4.19.0 on a Forge demo site with Rovo, 14 December 2026, after **Load the demo**. Tom Becker is an
engineer on Atlas who cannot open the Atlas Support requests; Marc Donovici owns the promises.

| Step | Result | Time |
|---|---|---|
| Tom opens ATL-1 | "2 customer promises you cannot open depend on ATL-1", with no customer, date or words | |
| Tom moves ATL-1 from Atlas 2.8 (18 December) to Atlas 2.9 (1 January) | 2 owner alerts; an internal note from Kept on SUP-23 and SUP-24, each mentioning Marc | notes 6 to 7 s after the move |
| Marc opens Jira's notifications | "Kept mentioned you in a comment" on SUP-23 and on SUP-24 | |
| The customer's view of SUP-23 | Only the agent's public replies | |
| Marc clicks **Mark reviewed** in Activity | Alert reviewed, with his name and the time | 5.0 s |
| Marc replies to Northstar on SUP-23, then records the **Agreed date change** with that reply as evidence | On track for 8 January 2027; 18 December stays in the history | 5.1 s |
| Tom moves ATL-1 to Atlas 2.9.1, released the same day as Atlas 2.9 | No alert and no note, watched for 150 s | |
| Tom adds a label to ATL-1 | No alert and no note | |

| What Tom sees on ATL-1 | What Marc sees in Jira |
|---|---|
| ![The Kept panel for an engineer without access to the support project: 2 customer promises you cannot open depend on ATL-1](docs/images/engineer-panel.png) | ![Jira's notifications: Kept mentioned Marc on SUP-24 and SUP-23, with the promise and the new plan](docs/images/owner-notification.png) |

### The Kept agent, live

Production build 4.15.0 on a Forge demo site with Rovo, 8 December 2026, after **Load the demo**; the release move
was asked after Basis's reply was confirmed in the Capture inbox, as in step 3 above.

| The release move, asked from ATL-1 | Capture, asked from SUP-20 |
|---|---|
| ![Asked in Rovo, the Kept agent previews Atlas 2.8 moving a week: 4 promises newly at risk, 5 customers in scope, 3 renewing within 60 days](docs/images/rovo-release-move.png) | ![Opened from a support request, the Kept agent finds its dated commitment, and Rovo asks a person to confirm before it is queued](docs/images/rovo-capture.png) |

| Asked | Tool | Result | Time |
|---|---|---|---|
| "Which customer promises are at risk right now?" (Rovo chat) | `kept-find` | One promise, Juniper's single sign-on, with the original words, the source request and both reasons | |
| "What happens to our promises if Atlas 2.8 moves a week?" (Rovo chat) | `kept-preview` | Atlas 2.8 from 12 to 19 December: 4 promises newly at risk, 5 customers in scope, 3 renewing within 60 days | |
| "Find the commitments in support request SUP-9." (Rovo chat) | `kept-capture` | Rovo asked for confirmation; the 12 December commitment was queued in the Capture inbox | |
| "Draft the update for Juniper." (Rovo chat) | | A factual draft per promise, with the owner named as the person who sends it | |
| MCP `initialize`, `tools/list` (OAuth 2.1 with PKCE, Streamable HTTP) | | Five tools listed | 116 ms, 668 ms |
| MCP `tools/call` `kept-find` `{"state": "At risk"}` | `kept-find` | The same promise and reasons as in Rovo | 6.2 s |
| MCP `tools/call` `kept-preview` `{"release": "Atlas 2.8", "days": 7}` | `kept-preview` | The same release move as in Rovo: 4 newly at risk, 5 customers, 3 renewals | 2.9 to 5.8 s |

## Claims

| Claim | Code | Test |
|---|---|---|
| Only project-approved support authors can supply a promise | `src/forge/jira.ts` | `support-authors.test.ts` (unapproved licensed users, project boundaries and portal customers) |
| Internal comments are refused | `src/forge/jira.ts`, `src/core/capture.ts` | "rejects an internal support reply before retaining its body", "refuses internal comments" |
| A quarter never becomes an exact date | `src/core/capture.ts` | "does not invent an exact quarter date" |
| A release without a date needs review | `src/core/capture.ts` | "requires a review for a version without a release date" |
| An edited reply gets a new fingerprint | `src/forge/jira.ts` | "retains current metadata so an edited source has a distinct fingerprint" |
| Jira Done is not delivery | `src/core/forecast.ts`, `src/core/ledger.ts` | case `done-is-not-delivery`; "requires evidence rather than a Done inference"; live, [docs/REPLAY.md](docs/REPLAY.md) steps 7 and 8 |
| A release later than the promise means risk | `src/core/forecast.ts` | cases `late-release`, `equal-date` |
| A release move covers every item that shares it | `src/core/forecast.ts` | "includes every item sharing the changed release and counts stable customer IDs" |
| Dates end at local midnight across daylight saving | `src/core/forecast.ts` | "uses the end of the local day through daylight-saving transitions" |
| Repeated events record one alert | `src/forge/events.ts`, `src/core/ledger.ts` | "deduplicates repeat delivery but records a plan returning to a previously seen risk" |
| The owner is noted once per alert, internally, with a mention | `src/forge/events.ts`, `src/forge/jira.ts` `noteOwner` | `events.test.ts` "notes the owner once when a move puts the promise at risk", "does not note the owner again when Jira delivers the same event twice"; `jira.test.ts` "is an internal note on the support request" |
| A move that keeps the date records nothing | `src/forge/events.ts` | `events.test.ts` "records nothing and notes nobody when the move keeps the date" |
| Someone who cannot open a promise sees only how many depend on the work | `src/index.ts` `visibility`, `src/core/forecast.ts` `preview` | `forecast.test.ts` "counts each hidden promise on the moved release once, and nothing else about it" |
| A delayed event never replaces newer Jira data | `src/forge/events.ts` | "does not replace a newer Jira snapshot committed during alert processing" |
| The actor comes from the Forge context | `src/forge/access.ts`, `src/core/ledger.ts` | "ignores a payload-supplied identity", "cannot choose an actor from a command payload" |
| Writes need Edit Issues | `src/forge/access.ts` | "separately checks Edit Issues permission" |
| An agreed change keeps the original date | `src/core/ledger.ts` | "retains the original commitment and customer agreement" |
| The evidence bundle verifies without the app | `scripts/verify-bundle.mjs` | "supports independent Node-only verification against a retained digest" |
| The agent's tools take the caller from the invocation, never from the inputs | `src/forge/invocation.ts` | `invocation.test.ts` "never takes the caller from the inputs" |
| A release named in chat previews the whole release | `src/core/agent.ts` | `agent.test.ts` "previews the whole release, not one item, when moved by name" |
| Captured replies wait for a person | `src/index.ts` capture tool, `manifest.yml` `actionVerb: CREATE` | `agent.test.ts` "finds a dated commitment and flags a release name and a quarter for review" |
| Links open the site, not the API gateway | `src/forge/jira.ts` `webBase` | `links.test.ts` |

## Quickstart

Install from the installation link above and follow [docs/SETUP.md](docs/SETUP.md).

To build and deploy your own copy:

```sh
npm ci
npm run audit         # type check, unit tests, forecast cases, build, manifest validation
forge register        # replaces the app id in manifest.yml
npm run deploy        # vite build + forge deploy -e production
forge install -e production
```

For an offline preview, `npm run dev` runs the same engine in the browser with the Atlas demo team, or open the
[replay](https://marc-dvci.github.io/kept/).

`src/core` holds capture, assessment, drafts and the evidence ledger; `src/forge` the platform adapters and demo
loader; `src/frontend` the app; `eval` the labelled cases. [Evidence verification](docs/EVIDENCE.md),
[privacy](docs/PRIVACY.md), [terms](docs/TERMS.md) and [sources](docs/SOURCES.md). Every proposal waits for a
person to confirm it. MIT licensed.
