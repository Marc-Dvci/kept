import { describe, it, expect, vi, beforeEach } from "vitest";

const request = vi.fn();
vi.mock("@forge/api", () => ({
  default: { asApp: () => ({ requestJira: request }) },
  route: (s: TemplateStringsArray, ...values: unknown[]) =>
    s.reduce((a, b, n) => a + b + (values[n] ?? ""), ""),
}));
vi.mock("@forge/kvs", () => ({ kvs: { get: vi.fn() } }));
import { webBase } from "../src/forge/jira";

const site = (baseUrl: string) => ({
  ok: true,
  status: 200,
  json: async () => ({ baseUrl }),
});

describe("links people can open", () => {
  beforeEach(() => request.mockReset());
  it("keeps a site address as it is", async () => {
    expect(
      await webBase("https://example.atlassian.net/rest/api/3/issue/10001"),
    ).toBe("https://example.atlassian.net");
    expect(request).not.toHaveBeenCalled();
  });
  it("replaces the API gateway with the site's own address", async () => {
    request.mockResolvedValueOnce(site("https://example.atlassian.net/"));
    expect(
      await webBase(
        "https://api.atlassian.com/ex/jira/11111111-2222-3333-4444-555555555555/rest/api/3/issue/10001",
      ),
    ).toBe("https://example.atlassian.net");
  });
  it("looks the address up once per site and keeps sites apart", async () => {
    request
      .mockResolvedValueOnce(site("https://first.atlassian.net"))
      .mockResolvedValueOnce(site("https://second.atlassian.net"));
    const a =
      "https://api.atlassian.com/ex/jira/aaaaaaaa-0000-0000-0000-000000000001/rest/api/3/issue/1";
    const b =
      "https://api.atlassian.com/ex/jira/bbbbbbbb-0000-0000-0000-000000000002/rest/api/3/issue/2";
    expect(await webBase(a)).toBe("https://first.atlassian.net");
    expect(await webBase(a)).toBe("https://first.atlassian.net");
    expect(await webBase(b)).toBe("https://second.atlassian.net");
    expect(request).toHaveBeenCalledTimes(2);
  });
  it("refuses to invent an address and retries after a failure", async () => {
    const self =
      "https://api.atlassian.com/ex/jira/cccccccc-0000-0000-0000-000000000003/rest/api/3/issue/3";
    request.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({}),
    });
    await expect(webBase(self)).rejects.toThrow(/site address/);
    request.mockResolvedValueOnce(site("https://third.atlassian.net"));
    expect(await webBase(self)).toBe("https://third.atlassian.net");
  });
});
