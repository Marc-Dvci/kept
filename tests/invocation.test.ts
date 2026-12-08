import { describe, it, expect } from "vitest";
import { invocation, safely } from "../src/forge/invocation";

describe("Rovo and MCP invocations", () => {
  it("takes the caller from the invocation principal", () => {
    expect(
      invocation({}, { principal: { accountId: "user-1" } }).accountId,
    ).toBe("user-1");
  });
  it("never takes the caller from the inputs", () => {
    const ctx = invocation(
      { accountId: "attacker", context: { accountId: "attacker" } },
      { principal: { accountId: "user-1" } },
    );
    expect(ctx.accountId).toBe("user-1");
  });
  it("reads the work item the agent was opened from out of the payload context", () => {
    expect(
      invocation(
        { context: { jira: { issueKey: "ATL-1" } } },
        { principal: { accountId: "user-1" } },
      ).jira,
    ).toEqual({ issueKey: "ATL-1" });
    expect(invocation({}, { accountId: "user-1" }).jira).toBeUndefined();
  });
  it("returns errors as readable text for the agent", async () => {
    const tool = safely(async () => {
      throw new Error("This work item is unavailable or inaccessible");
    });
    expect(await tool({}, { principal: { accountId: "user-1" } })).toEqual({
      error: "This work item is unavailable or inaccessible",
    });
  });
  it("passes the mapped context to the tool", async () => {
    const tool = safely(async (_p: unknown, c) => c.accountId);
    expect(await tool({}, { principal: { accountId: "user-2" } })).toBe(
      "user-2",
    );
  });
});
