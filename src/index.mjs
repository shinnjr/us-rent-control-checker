const DEFAULT_BASE = "https://shinnslist.com";

export async function checkRentCap({
  city = "",
  state = "",
  currentRent = undefined,
  proposedRent = undefined,
  cpiPct = undefined,
  baseUrl = DEFAULT_BASE,
  fetchImpl = globalThis.fetch,
} = {}) {
  const args = {};
  if (city) args.city = String(city);
  if (state) args.state = String(state).toUpperCase();
  if (currentRent !== undefined && Number.isFinite(Number(currentRent))) {
    args.current_rent_usd = Number(currentRent);
  }
  if (proposedRent !== undefined && Number.isFinite(Number(proposedRent))) {
    args.proposed_rent_usd = Number(proposedRent);
  }
  if (cpiPct !== undefined && Number.isFinite(Number(cpiPct))) {
    args.cpi_pct = Number(cpiPct);
  }

  const endpoint = `${String(baseUrl).replace(/\/+$/, "")}/mcp`;
  const res = await fetchImpl(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "check_rent_cap", arguments: args },
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "Rent cap check failed");
  return data?.result?.structuredContent ?? data?.result ?? data;
}
