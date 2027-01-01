import { describe, expect, it } from "vitest";
import { formatChartDateLabel, getLocalDateString } from "../js/dates.js";

describe("local day boundaries", () => {
    it("uses the local calendar date when UTC has already rolled to the next day", () => {
        // 07:30 UTC on Jan 1 is still Dec 31 evening in America/Los_Angeles.
        const instant = new Date("2026-01-01T07:30:00.000Z");

        expect(instant.toISOString().split("T")[0]).toBe("2026-01-01");
        expect(getLocalDateString(instant)).toBe("2025-12-31");
    });

    it("keeps the local date after midnight in the browser timezone", () => {
        const instant = new Date("2026-01-01T08:30:00.000Z"); // 00:30 PST
        expect(getLocalDateString(instant)).toBe("2026-01-01");
    });

    it("formats ISO history dates with the local calendar label", () => {
        expect(formatChartDateLabel("2026-01-01")).toBe("Jan 1");
    });
});
