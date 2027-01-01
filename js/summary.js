// Weekly forecast uses only real logged history. Demo or unlabeled mock rows are ignored.
(function (root) {
    function isRealHistoryEntry(entry) {
        if (!entry || entry.demo) {
            return false;
        }
        return typeof entry.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(entry.date);
    }

    function getRealHistory(history) {
        return (history || []).filter(isRealHistoryEntry);
    }

    function computeWeeklySummary(options) {
        const history = getRealHistory(options && options.history);
        const eatenKcal = Number(options && options.eatenKcal) || 0;
        const tdee = Number(options && options.tdee) || 0;

        if (history.length === 0) {
            return {
                kind: "empty",
                averageConsumed: eatenKcal,
                averageDeficit: 0,
                weeklyWeightChangeKg: 0,
                message: "Log meals for a few days to see a weekly forecast based on your real intake."
            };
        }

        const values = history.map((entry) => Number(entry.caloriesConsumed) || 0);
        values.push(eatenKcal);
        const averageConsumed = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
        const averageDeficit = tdee - averageConsumed;

        if (averageDeficit > 0) {
            const weeklyWeightLossKg = Math.round(((averageDeficit * 7) / 7700) * 100) / 100;
            return {
                kind: "loss",
                averageConsumed,
                averageDeficit,
                weeklyWeightChangeKg: weeklyWeightLossKg,
                message: `Based on your daily average calorie intake, you are maintaining a healthy calorie deficit. You are expected to lose around ${weeklyWeightLossKg} kg this week!`
            };
        }

        if (averageDeficit < 0) {
            const weeklyWeightGainKg = Math.round(((Math.abs(averageDeficit) * 7) / 7700) * 100) / 100;
            return {
                kind: "gain",
                averageConsumed,
                averageDeficit,
                weeklyWeightChangeKg: weeklyWeightGainKg,
                message: `Your average calorie intake is above your target budget. If this trend continues, you may gain approximately ${weeklyWeightGainKg} kg this week. Please try to reduce portion sizes.`
            };
        }

        return {
            kind: "stable",
            averageConsumed,
            averageDeficit,
            weeklyWeightChangeKg: 0,
            message: "Your calorie intake matches your daily energy expenditure. Your weight will remain stable at this level."
        };
    }

    const api = {
        isRealHistoryEntry,
        getRealHistory,
        computeWeeklySummary
    };

    root.SehatSummary = api;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
