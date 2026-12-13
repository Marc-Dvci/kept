import { beforeEach, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({
  values: new Map<string, unknown>(),
  replies: [] as { id: string; body: string }[],
}));
vi.mock("@forge/resolver", () => ({
  default: class {
    define() {}
    getDefinitions() {}
  },
}));
vi.mock("@forge/teamwork-graph", () => ({ graph: {} }));
vi.mock("@forge/kvs", () => ({
  WhereConditions: {},
  kvs: {
    get: async (key: string) => mock.values.get(key),
    set: async (key: string, value: unknown) => {
      mock.values.set(key, value);
    },
  },
}));
vi.mock("@forge/api", () => {
  const ok = (body: unknown) => ({
    ok: true,
    status: 200,
    json: async () => body,
  });
  // Jira Service Management lists a request's replies oldest first and gives at most 50 a page.
  const requestJira = async (path: string) => {
    const url = new URL(path, "https://site.atlassian.net");
    if (url.pathname === "/rest/servicedeskapi/request/SUP-1/comment") {
      const start = Number(url.searchParams.get("start") ?? 0);
      const limit = Math.min(50, Number(url.searchParams.get("limit") ?? 50));
      const values = mock.replies.slice(start, start + limit);
      return ok({
        values,
        isLastPage: start + values.length >= mock.replies.length,
      });
    }
    const one = url.pathname.match(/\/request\/SUP-1\/comment\/(\d+)$/)?.[1];
    if (one)
      return ok({
        ...mock.replies.find((r) => r.id === one),
        public: true,
        author: { accountId: "agent-1", displayName: "Agent" },
        created: { iso8601: "2026-11-02T09:00:00Z" },
      });
    if (url.pathname === "/rest/api/3/user")
      return ok({ accountType: "atlassian" });
    if (url.pathname === "/rest/api/3/myself")
      return ok({ timeZone: "Europe/Paris" });
    if (url.pathname.includes("/properties/"))
      return { ok: false, status: 404 };
    return ok({
      self: "https://site.atlassian.net/rest/api/3/issue/SUP-1/comment/1",
      updated: "2026-11-02T09:00:00Z",
    });
  };
  return {
    default: {
      asUser: () => ({ requestJira }),
      asApp: () => ({ requestJira }),
    },
    route: (s: TemplateStringsArray, ...v: unknown[]) =>
      s.reduce((a, b, n) => a + b + (v[n] ?? ""), ""),
  };
});
import { captureRequestAction } from "../src/index";

const thread = (length: number) =>
  Array.from({ length }, (_, n) => ({
    id: String(n + 1),
    body: "Thanks, we are looking into it.",
  }));
const capture = () =>
  captureRequestAction(
    { requestKey: "SUP-1" },
    { principal: { accountId: "agent-1" } },
  );

beforeEach(() => {
  mock.values.clear();
  mock.values.set("kept:settings", {
    captureProjects: ["SUP"],
    supportAgents: { SUP: ["agent-1"] },
  });
});
it("finds the commitment in the newest reply of a long thread", async () => {
  mock.replies = thread(120);
  mock.replies[119]!.body =
    "We will deliver the workspace export by 20 November 2026.";
  expect(await capture()).toMatchObject({
    repliesRead: 50,
    olderRepliesNotRead: 70,
    queued: 1,
    commitments: [{ commentId: "120" }],
    skipped: [],
  });
  expect(mock.values.has("kept:source:SUP-1:120")).toBe(true);
});
it("reads every reply of a short thread and leaves none out", async () => {
  mock.replies = thread(3);
  const result = await capture();
  expect(result).toMatchObject({ repliesRead: 3, queued: 0 });
  expect(result).not.toHaveProperty("olderRepliesNotRead");
});
