// Local calendar helpers. Day boundaries follow the browser timezone, not UTC.
(function (root) {
    function pad2(value) {
        return String(value).padStart(2, "0");
    }

    function getLocalDateString(date) {
        const value = date instanceof Date ? date : new Date();
        return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`;
    }

    function isIsoDateString(value) {
        return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
    }

    function parseLocalDate(isoDate) {
        if (!isIsoDateString(isoDate)) {
            return null;
        }
        const [year, month, day] = isoDate.split("-").map(Number);
        return new Date(year, month - 1, day);
    }

    function formatChartDateLabel(dateOrIso) {
        const date = typeof dateOrIso === "string" ? parseLocalDate(dateOrIso) : dateOrIso;
        if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
            return String(dateOrIso || "");
        }
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }

    const api = {
        getLocalDateString,
        isIsoDateString,
        parseLocalDate,
        formatChartDateLabel
    };

    root.SehatDates = api;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
