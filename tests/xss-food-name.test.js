import { describe, expect, it } from "vitest";
import { renderLoggedFoodList } from "../js/render.js";

describe("logged food rendering", () => {
    it("renders a malicious food name as text", () => {
        const list = document.createElement("ul");
        const payload = '<img src=x onerror="window.__xss=1"><script>window.__xss=1</script>';

        renderLoggedFoodList(list, [
            {
                id: "food-1",
                name: payload,
                calories: 250,
                timestamp: "12:00 PM"
            }
        ]);

        const nameEl = list.querySelector("strong");
        expect(nameEl).not.toBeNull();
        expect(nameEl.textContent).toBe(payload);
        expect(list.querySelector("img")).toBeNull();
        expect(list.querySelector("script")).toBeNull();
        expect(list.innerHTML).not.toContain("<img");
        expect(list.innerHTML).not.toContain("<script>");
        expect(window.__xss).toBeUndefined();
    });
});
