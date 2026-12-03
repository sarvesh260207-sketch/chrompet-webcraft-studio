import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { PRICING } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the Starter package price and catalogue deliverables", () => {
    const starter = PRICING.find((tier) => tier.name === "Starter");

    expect(starter?.price).toBe("₹12,000 – ₹15,000");
    expect(starter?.features).toEqual(
      expect.arrayContaining(["Free domain registration", "Custom-designed catalogue website"]),
    );
  });

  it("keeps the Premium package price and live ordering deliverables", () => {
    const premium = PRICING.find((tier) => tier.name === "Premium");

    expect(premium?.price).toBe("₹45,000 – ₹60,000");
    expect(premium?.features).toEqual(
      expect.arrayContaining([
        "Real-time order status tracking",
        "Real-time analytics dashboard",
        "Homepage hero video",
      ]),
    );
  });
});
