import { describe, expect, it } from "vitest";
import { computeWeeklySummary, getRealHistory } from "../js/summary.js";

describe("weekly summary", () => {
    it("shows an empty state when there is no real history", () => {
        const summary = computeWeeklySummary({
            history: [],
            eatenKcal: 0,
            tdee: 2050
        });

        expect(summary.kind).toBe("empty");
        expect(summary.message).toMatch(/real intake/i);
    });

    it("excludes demo and legacy mock history from personal forecasts", () => {
        const history = [
            { date: "Dec 26", caloriesConsumed: 900, waterGlasses: 8 },
            { date: "2025-12-27", caloriesConsumed: 800, waterGlasses: 7, demo: true },
            { date: "2025-12-28", caloriesConsumed: 1600, waterGlasses: 8 }
        ];

        expect(getRealHistory(history)).toEqual([
            { date: "2025-12-28", caloriesConsumed: 1600, waterGlasses: 8 }
        ]);

        const summary = computeWeeklySummary({
            history,
            eatenKcal: 1400,
            tdee: 2000
        });

        expect(summary.kind).toBe("loss");
        expect(summary.averageConsumed).toBe(1500);
        expect(summary.averageDeficit).toBe(500);
        expect(summary.weeklyWeightChangeKg).toBe(0.45);
    });

    it("does not treat leftover mock-only history as real stats", () => {
        const summary = computeWeeklySummary({
            history: [
                { date: "Dec 20", caloriesConsumed: 1200 },
                { date: "Dec 21", caloriesConsumed: 1800 }
            ],
            eatenKcal: 500,
            tdee: 2000
        });

        expect(summary.kind).toBe("empty");
    });
});
