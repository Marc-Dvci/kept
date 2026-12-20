# Done in Jira is not delivery: a replay scored from Jira

20 December 2026, Kept production 4.19.0 on a Forge demo site, after **Reset the demo** and **Load the demo**. Marc
Donovici owns the promises. Tom Becker is an engineer on Atlas who cannot open the support project.

Each result is read from Jira itself, not from Kept's screens:
- the internal notes from Kept on each Jira Service Management request, and whether each mentions the owner;
- the public comments on each request, which are what the customer sees;
- each work item's status.

Kept's state for each promise comes from its MCP tool `kept-find`. The expected result of every step was written
down before the run. Every step and its result: [replay-2026-12-20.json](replay-2026-12-20.json).

| ATL-2 is Done in Jira, and Kept tells the owner on the request | In Kept, the promise with recorded delivery is Kept; the other stays at risk |
|---|---|
| ![An internal note from Kept on SUP-52, mentioning Marc Donovici: the promise to Juniper for 31 December 2026 is now at risk; ATL-2: Jira work is done; customer availability still needs evidence. Below it, the agent's public reply links ATL-2, marked Done](images/done-not-delivered-jira.png) | ![Kept's promise register: Forma's regional hosting on ATL-2 is Kept; Juniper's regional hosting on the same ATL-2 is At risk, because Jira work is done and customer availability still needs evidence](images/done-not-delivered-kept.png) |

## The steps

| # | In Jira | What Jira shows afterwards | Kept's state |
|---|---|---|---|
| 1 | After the load, ATL-4 (invoice history) is Done. Northstar's delivery was recorded at the load; Orbit's was not | ATL-4 Done | Northstar Kept. Orbit Broken: 17 December passed with no recorded availability |
| 2 | Tom moves ATL-1 (workspace export) from Atlas 2.8, 24 December, to Atlas 2.9, 7 January | One internal note on SUP-45 and one on SUP-46, each mentioning Marc | Northstar's and Meridian's exports At risk |
| 3 | Tom saves Atlas 2.9 on ATL-1 again | No new note, watched for 61 s | Unchanged |
| 4 | Tom adds a label to ATL-1 | No new note, watched for 62 s | Unchanged |
| 5 | Kept's preview of Atlas 2.8 moving a week counts 1 promise newly at risk. Marc then moves Atlas 2.8 from 24 to 31 December | One internal note, on SUP-47 (Forma) | Forma's regional hosting At risk |
| 6 | Marc saves Atlas 2.8 with 31 December again | No new note, watched for 61 s | Unchanged |
| 7 | Marc moves ATL-2 (regional hosting) to Done | One internal note on SUP-47 and one on SUP-52: "ATL-2: Jira work is done; customer availability still needs evidence" | Forma and Juniper At risk, neither Kept |
| 8 | Marc records Forma's delivery in Kept, with the evidence link | No new note | Forma Kept. Juniper, on the same Done work item, still At risk |
| 9 | Marc records Meridian's agreed date, 10 January 2027, with its request as evidence | No new note | On track; 24 December stays as the original date |

On every request the customer still sees one public comment, the agent's reply. All 5 notes from Kept are internal.

## The score

- 8 promises, and none is Kept without a recorded delivery. Two work items were Done in Jira; of their four
  promises, only the two with a recorded delivery are Kept.
- 5 notes, each when a promise fell at risk or its reason changed, one per request, each mentioning the owner.
- No note after the repeated save of a release, the repeated save of a date or a label change.
- No new public comment on any of the 8 requests.

A repeated Jira event cannot be produced on demand; `events.test.ts` covers it ("does not note the owner again when
Jira delivers the same event twice").

Two expected results were corrected from Kept's own rules once the run had shown them. The demo dates Orbit's
promise 17 December, already past, so it is Broken rather than waiting for evidence. And Kept's rule
(`src/core/forecast.ts`) keeps a promise at risk and notes its owner when the work is Done without recorded
delivery, where the first expectation was a quiet "Needs evidence".
