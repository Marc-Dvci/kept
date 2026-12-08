import type { Context } from "./access";

/** What Rovo and MCP pass to an action function: the caller as the principal, the work item in the payload. */
export type ActionContext = Context & {
  principal?: { accountId?: string };
};

/**
 * Maps an action invocation onto the context Kept's permission checks use. The caller always comes
 * from the invocation, never from the inputs; the work item Kept was opened from comes from the payload.
 */
export function invocation(
  payload: Record<string, unknown> | undefined,
  context: ActionContext | undefined,
): Context & { jira?: { issueKey?: string } } {
  const jira = (
    payload?.context as { jira?: { issueKey?: unknown } } | undefined
  )?.jira;
  return {
    ...(context ?? {}),
    accountId: context?.principal?.accountId ?? context?.accountId,
    jira:
      typeof jira?.issueKey === "string"
        ? { issueKey: jira.issueKey }
        : undefined,
  };
}

/** Tools answer with a readable error the agent can relay, instead of a failed invocation. */
export const safely =
  <P, R>(fn: (payload: P, context: Context) => Promise<R>) =>
  async (payload: P, context: ActionContext) => {
    try {
      return await fn(
        payload,
        invocation(payload as Record<string, unknown>, context),
      );
    } catch (error) {
      return { error: (error as Error).message };
    }
  };
