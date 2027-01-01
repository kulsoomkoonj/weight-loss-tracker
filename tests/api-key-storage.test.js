import { describe, expect, it } from "vitest";
import {
    API_KEY_STORAGE,
    migrateAndLoadGeminiApiKey,
    saveGeminiApiKey
} from "../js/api-key-storage.js";

function memoryStore(initial = {}) {
    const data = { ...initial };
    return {
        getItem(key) {
            return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
        },
        setItem(key, value) {
            data[key] = String(value);
        },
        removeItem(key) {
            delete data[key];
        }
    };
}

describe("Gemini API key storage", () => {
    it("migrates a legacy localStorage key into sessionStorage and clears localStorage", () => {
        const session = memoryStore();
        const local = memoryStore({ [API_KEY_STORAGE]: "legacy-key" });

        const key = migrateAndLoadGeminiApiKey(session, local);

        expect(key).toBe("legacy-key");
        expect(session.getItem(API_KEY_STORAGE)).toBe("legacy-key");
        expect(local.getItem(API_KEY_STORAGE)).toBeNull();
    });

    it("saves the key in sessionStorage only", () => {
        const session = memoryStore();
        const local = memoryStore({ [API_KEY_STORAGE]: "old-local-key" });

        saveGeminiApiKey("session-key", session, local);

        expect(session.getItem(API_KEY_STORAGE)).toBe("session-key");
        expect(local.getItem(API_KEY_STORAGE)).toBeNull();
    });
});
