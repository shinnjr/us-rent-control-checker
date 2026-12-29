import assert from "node:assert/strict";
import test from "node:test";
import { checkRentCap } from "../src/index.mjs";

test("checkRentCap posts expected MCP JSON-RPC payload", async () => {
  let sent = null;
  const res = await checkRentCap({
    city: "Los Angeles",
    state: "ca",
    currentRent: 2400,
    proposedRent: 2700,
    fetchImpl: async (_url, init) => {
      sent = JSON.parse(init.body);
      return {
        async json() {
          return { result: { structuredContent: { ok: true, city: "Los Angeles" } } };
        },
      };
    },
  });
  assert.equal(sent.params.name, "check_rent_cap");
  assert.equal(sent.params.arguments.state, "CA");
  assert.equal(res.ok, true);
});
