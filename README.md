# us-rent-control-checker

Zero-dependency CLI and JavaScript library to check US statutory rent-increase caps, notice windows, and exemption rules across 420 global cities and 259,962 tracked rental buildings (zero API key required).

Powered by the live public [shinnslist. RentCap Atlas](https://shinnslist.com/rentcapmap) MCP gateway (`https://shinnslist.com/mcp`).

## Quick Start

```bash
npx -y github:shinnjr/us-rent-control-checker --city "Los Angeles" --state CA --current 2400 --proposed 2700
```

## JavaScript API

```js
import { checkRentCap } from "us-rent-control-checker";

const result = await checkRentCap({
  city: "Portland",
  state: "OR",
  currentRent: 1850,
  proposedRent: 2100,
});
console.log(result);
```

## Use Inside AI Agents

```bash
claude mcp add --transport http shinnslist https://shinnslist.com/mcp
npx skills add shinnjr/real-estate-agent-skills
```

## Disclaimer & License

Reference data only; always verify local ordinance exemptions with a qualified attorney or municipal housing board. MIT License.
