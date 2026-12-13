import { beforeEach, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({
  values: new Map<string, unknown>(),
  request: vi.fn(),
  pinStatus: 202,
}));
vi.mock("@forge/api", () => ({
  default: {
    asUser: () => ({ requestJira: mock.request }),
    asApp: () => ({ requestJira: mock.request }),
  },
  getAppContext: () => ({
    appAri: { appId: "app-1" },
    environmentAri: { environmentId: "env-1" },
  }),
  route: (s: TemplateStringsArray, ...v: unknown[]) =>
    s.reduce((a, b, n) => a + b + (v[n] ?? ""), ""),
}));
vi.mock("@forge/kvs", () => ({
  WhereConditions: { beginsWith: (prefix: string) => prefix },
  kvs: {
    get: async (key: string) => mock.values.get(key),
    set: async (key: string, value: unknown) => {
      mock.values.set(key, value);
    },
  },
}));
import { loadDemo } from "../src/forge/demo";
import { releases } from "../src/demo/data";

const PIN = "/rest/api/3/forge/panel/action/bulk/async";
const me = { id: "admin-1", name: "Admin" };
const reply = (status: number, body: unknown) => ({
  ok: status < 300,
  status,
  json: async () => body,
  text: async () => JSON.stringify(body),
});
const pins = () =>
  mock.request.mock.calls
    .filter(([path]) => path === PIN)
    .map(([, init]) => JSON.parse(init.body));
// The load stops at serverInfo, the call after the panel is pinned.
const load = () => loadDemo("ATL", "SUP", me, "2026-12-13T10:00:00Z");

beforeEach(() => {
  mock.values.clear();
  mock.pinStatus = 202;
  mock.request.mockReset();
  mock.request.mockImplementation(async (path: string) => {
    if (path === PIN) return reply(mock.pinStatus, { taskId: "1" });
    if (path === "/rest/api/3/field") return reply(200, []);
    if (path === "/rest/api/3/project/ATL")
      return reply(200, {
        id: "1",
        issueTypes: [{ id: "10", name: "Story", subtask: false }],
      });
    return reply(503, { stoppedAt: path });
  });
});
it("takes up the releases a removed install left in the project", async () => {
  const before = mock.request.getMockImplementation()!;
  mock.request.mockImplementation(async (path: string, init?: any) => {
    if (path === "/rest/api/3/serverInfo") return reply(200, { baseUrl: "" });
    if (path === "/rest/api/3/project/ATL/versions")
      return reply(
        200,
        releases.map((r, n) => ({ id: String(900 + n), name: r.name })),
      );
    return before(path, init);
  });
  // Nothing is created: the load goes on to restore the first release's plan.
  await expect(load()).rejects.toThrow("/rest/api/3/version/900");
  expect(
    mock.request.mock.calls.filter(([path]) => path === "/rest/api/3/version"),
  ).toEqual([]);
});

it("pins the panel once to the delivery and support projects", async () => {
  await expect(load()).rejects.toThrow("serverInfo");
  await expect(load()).rejects.toThrow("serverInfo");
  expect(pins()).toEqual([
    {
      moduleId:
        "ari:cloud:ecosystem::extension/app-1/env-1/static/kept-promise-panel",
      projectList: [
        { projectIdOrKey: "ATL", action: "PIN" },
        { projectIdOrKey: "SUP", action: "PIN" },
      ],
    },
  ]);
});
it("loads the demo when Jira refuses the pin", async () => {
  mock.pinStatus = 403;
  await expect(load()).rejects.toThrow("serverInfo");
  expect(pins()).toHaveLength(1);
  expect(mock.values.has("kept:demo-pinned:ATL")).toBe(false);
});
