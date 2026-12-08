import { z } from "zod";
import { Temporal } from "@js-temporal/polyfill";
import { assess } from "./forecast";
import { propose } from "./capture";
import {
  issueKey,
  date,
  timezone,
  RULE_VERSION,
  STATES,
  type PromiseRecord,
  type Release,
  type Source,
  type State,
  type Work,
} from "./model";

/** The names people use in chat, mapped to Kept's states. */
const STATE_WORDS: Record<string, State> = {
  ON_TRACK: "ON_TRACK",
  AT_RISK: "AT_RISK",
  RISK: "AT_RISK",
  NEEDS_EVIDENCE: "UNKNOWN",
  UNKNOWN: "UNKNOWN",
  BROKEN: "BROKEN",
  MISSED: "BROKEN",
  KEPT: "KEPT",
  CANCELLED: "CANCELLED",
  CANCELED: "CANCELLED",
};
export const STATE_LABELS: Record<State, string> = {
  ON_TRACK: "On track",
  AT_RISK: "At risk",
  UNKNOWN: "Needs evidence",
  BROKEN: "Broken",
  KEPT: "Kept",
  CANCELLED: "Cancelled",
};
const ORDER: State[] = [
  "BROKEN",
  "AT_RISK",
  "UNKNOWN",
  "ON_TRACK",
  "KEPT",
  "CANCELLED",
];

export const findInput = z.object({
  customer: z.string().trim().min(1).max(100).optional(),
  workKey: issueKey.optional(),
  state: z.enum(STATES).optional(),
});
export type FindInput = z.infer<typeof findInput>;

const text = (v: unknown) =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

/**
 * Agent inputs arrive as free text. Blank values drop out, keys and states are normalised, and a
 * work item the agent was opened from becomes the default filter.
 */
export function parseFind(
  payload: Record<string, unknown>,
  boundKey?: string,
): FindInput {
  const word = text(payload.state)
    ?.toUpperCase()
    .replace(/[\s-]+/g, "_");
  if (word && !STATE_WORDS[word])
    throw new Error(
      `Unknown state "${text(payload.state)}". Use one of: ${Object.values(STATE_LABELS).join(", ")}.`,
    );
  return findInput.parse({
    customer: text(payload.customer),
    workKey: text(payload.workKey)?.toUpperCase() ?? boundKey,
    state: word ? STATE_WORDS[word] : undefined,
  });
}

export type PromiseRow = {
  id: string;
  title: string;
  customer: { id: string; name: string; renewalOn: string | null };
  owner: string;
  agreedDate: string;
  originalDate: string;
  timezone: string;
  state: State;
  status: string;
  reasons: string[];
  forecastOn: string | null;
  originalWords: string;
  sourceRequest: string;
  sourceUrl: string;
  workKeys: string[];
};

/** Deterministic lookup over the promises the caller may see. The rule engine decides every state. */
export function findPromises(
  records: PromiseRecord[],
  works: Work[],
  now: string,
  filter: FindInput,
  limit = 50,
) {
  const needle = filter.customer?.toLowerCase();
  const rows: PromiseRow[] = records
    .filter(
      (p) =>
        !needle ||
        p.customer.id.toLowerCase() === needle ||
        p.customer.name.toLowerCase().includes(needle),
    )
    .filter(
      (p) =>
        !filter.workKey ||
        p.workKeys.includes(filter.workKey) ||
        p.source.issueKey === filter.workKey,
    )
    .map((p) => {
      const a = assess(p, works, now);
      return {
        id: p.id,
        title: p.title,
        customer: {
          id: p.customer.id,
          name: p.customer.name,
          renewalOn: p.customer.renewalOn,
        },
        owner: p.owner.name,
        agreedDate: p.dueOn,
        originalDate: p.originalDueOn,
        timezone: p.timezone,
        state: a.state,
        status: STATE_LABELS[a.state],
        reasons: a.reasons,
        forecastOn: a.forecastOn,
        originalWords: p.excerpt,
        sourceRequest: p.source.issueKey,
        sourceUrl: p.source.url,
        workKeys: p.workKeys,
      };
    })
    .filter((r) => !filter.state || r.state === filter.state)
    .sort(
      (a, b) =>
        ORDER.indexOf(a.state) - ORDER.indexOf(b.state) ||
        a.agreedDate.localeCompare(b.agreedDate) ||
        a.id.localeCompare(b.id),
    );
  const counts = Object.fromEntries(
    ORDER.map((s) => [
      STATE_LABELS[s],
      rows.filter((r) => r.state === s).length,
    ]),
  );
  return {
    checkedAt: now,
    ruleVersion: RULE_VERSION,
    filter,
    total: rows.length,
    counts,
    promises: rows.slice(0, limit),
    truncated: rows.length > limit,
  };
}

/** What a reply commits to, as proposals a person must confirm in the Capture inbox. */
export function commitmentsIn(
  sources: Source[],
  releases: Release[],
  zone: string,
) {
  timezone.parse(zone);
  return sources
    .map((s) => ({
      commentId: s.id,
      author: s.author.name,
      writtenAt: s.createdAt,
      url: s.url,
      proposals: propose(s, releases, zone).map((c) => ({
        words: c.excerpt,
        dueOn: c.dueOn,
        precision: c.precision,
        needsReview: c.review,
        workKeys: c.workKeys,
      })),
    }))
    .filter((s) => s.proposals.length > 0);
}

/** Work keys a support reply names, so their releases can resolve "in Atlas 2.8". */
export function namedWork(sources: Source[]) {
  return [
    ...new Set(
      sources.flatMap((s) => s.body.match(/\b[A-Z][A-Z0-9_]*-\d+\b/g) ?? []),
    ),
  ].slice(0, 20);
}

/**
 * Turns "move Atlas 2.8 by a week" into the work item and date the preview needs. The release is
 * matched by name among the open releases of the visible promises' work; the new date is the
 * release's current date plus the given days (7 by default), unless an exact date is given.
 */
export function resolveMove(
  works: Work[],
  input: Record<string, unknown>,
): {
  workKey: string;
  releaseOn: string;
  release: string;
  from: string | null;
} {
  const text = (v: unknown) =>
    typeof v === "string" && v.trim() ? v.trim() : undefined;
  const open = (w: Work) =>
    w.versions.filter((v) => !v.released && !v.archived);
  const name = text(input.release)?.toLowerCase();
  const key = text(input.workKey)?.toUpperCase();
  let target: Work | undefined;
  let version: Work["versions"][number] | undefined;
  if (key) {
    target = works.find((w) => w.key === issueKey.parse(key));
    if (!target)
      throw new Error(`${key} is not delivery work behind a visible promise.`);
    version =
      open(target).find((v) => !name || v.name.toLowerCase() === name) ??
      open(target)[0];
  } else if (name) {
    const matches = works
      .filter((w) => open(w).some((v) => v.name.toLowerCase() === name))
      .sort((a, b) => a.key.localeCompare(b.key));
    target = matches[0];
    version = target && open(target).find((v) => v.name.toLowerCase() === name);
  }
  if (!target || !version) {
    const known = [
      ...new Set(works.flatMap((w) => open(w).map((v) => v.name))),
    ].sort();
    throw new Error(
      `Name a release or a work item. Open releases behind visible promises: ${known.join(", ") || "none"}.`,
    );
  }
  const exact = text(input.releaseOn);
  const days =
    input.days === undefined || input.days === null || input.days === ""
      ? 7
      : Number(input.days);
  if (!Number.isInteger(days) || days < -365 || days > 365)
    throw new Error("days must be a whole number between -365 and 365.");
  let releaseOn: string;
  if (exact) releaseOn = date.parse(exact);
  else if (version.releaseOn)
    releaseOn = Temporal.PlainDate.from(version.releaseOn)
      .add({ days })
      .toString();
  else
    throw new Error(
      `${version.name} has no release date yet. Give the proposed date as YYYY-MM-DD.`,
    );
  return {
    workKey: target.key,
    releaseOn,
    release: version.name,
    from: version.releaseOn,
  };
}
