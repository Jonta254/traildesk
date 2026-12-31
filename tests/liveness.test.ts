import { describe, expect, it } from "vitest";
import { GET } from "../app/api/live/route";

describe("deployment liveness", () => {
  it("responds without a dependency on storage or external providers", async () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(await response.json()).toEqual({ status: "live", workspace: "local-first" });
  });
});
