import { describe, expect, it } from "vitest";
import { budgetStatus, nextMonthStart, previousMonthStart, savingsRate } from "@/lib/finance";

describe("budgetStatus", () => {
  it("is ok below 80% of the limit", () => expect(budgetStatus(799, 1000)).toBe("ok"));
  it("warns from 80% up to the limit", () => {
    expect(budgetStatus(800, 1000)).toBe("warning");
    expect(budgetStatus(1000, 1000)).toBe("warning");
  });
  it("is over above the limit", () => expect(budgetStatus(1001, 1000)).toBe("over"));
});

describe("savingsRate", () => {
  it("is the share of income left", () => expect(savingsRate(10000, 7500)).toBe(25));
  it("is 0 without income", () => expect(savingsRate(0, 500)).toBe(0));
});

describe("month helpers", () => {
  it("rolls over the year", () => {
    expect(nextMonthStart("2026-12-01")).toBe("2027-01-01");
    expect(previousMonthStart("2026-01-01")).toBe("2025-12-01");
  });
});
