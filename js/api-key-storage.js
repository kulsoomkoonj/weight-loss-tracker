// Gemini API key lives in sessionStorage. Existing localStorage keys are migrated once, then cleared.
(function (root) {
    const API_KEY_STORAGE = "sehat_gemini_api_key";

    function migrateAndLoadGeminiApiKey(sessionStore, localStore) {
        const session = sessionStore || sessionStorage;
        const local = localStore || localStorage;
        const sessionKey = session.getItem(API_KEY_STORAGE) || "";
        const legacyKey = local.getItem(API_KEY_STORAGE);

        let key = sessionKey;
        if (!key && legacyKey) {
            key = legacyKey;
            session.setItem(API_KEY_STORAGE, key);
        }

        if (legacyKey !== null) {
            local.removeItem(API_KEY_STORAGE);
        }

        return key;
    }

    function saveGeminiApiKey(key, sessionStore, localStore) {
        const session = sessionStore || sessionStorage;
        const local = localStore || localStorage;
        const trimmed = (key || "").trim();

        if (trimmed) {
            session.setItem(API_KEY_STORAGE, trimmed);
        } else {
            session.removeItem(API_KEY_STORAGE);
        }
        local.removeItem(API_KEY_STORAGE);
        return trimmed;
    }

    function clearGeminiApiKey(sessionStore, localStore) {
        const session = sessionStore || sessionStorage;
        const local = localStore || localStorage;
        session.removeItem(API_KEY_STORAGE);
        local.removeItem(API_KEY_STORAGE);
    }

    const api = {
        API_KEY_STORAGE,
        migrateAndLoadGeminiApiKey,
        saveGeminiApiKey,
        clearGeminiApiKey
    };

    root.SehatApiKeyStorage = api;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
