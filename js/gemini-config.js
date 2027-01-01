// Default Gemini Flash model. Override at runtime with window.SEHAT_GEMINI_MODEL.
(function (root) {
    const GEMINI_FLASH_MODEL = "gemini-3.8-flash";
    const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

    function getGeminiFlashModel() {
        if (root && typeof root.SEHAT_GEMINI_MODEL === "string" && root.SEHAT_GEMINI_MODEL.trim()) {
            return root.SEHAT_GEMINI_MODEL.trim();
        }
        return GEMINI_FLASH_MODEL;
    }

    function getGeminiGenerateContentUrl(apiKey) {
        const model = encodeURIComponent(getGeminiFlashModel());
        return `${GEMINI_API_BASE}/${model}:generateContent?key=${encodeURIComponent(apiKey || "")}`;
    }

    function extractGeminiResponseText(data) {
        const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content
            ? data.candidates[0].content.parts || []
            : [];
        const texts = parts
            .filter((part) => part && typeof part.text === "string" && !part.thought)
            .map((part) => part.text);
        if (texts.length > 0) {
            return texts.join("");
        }
        return parts[0] && typeof parts[0].text === "string" ? parts[0].text : "";
    }

    const api = {
        GEMINI_FLASH_MODEL,
        getGeminiFlashModel,
        getGeminiGenerateContentUrl,
        extractGeminiResponseText
    };

    root.SehatGemini = api;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
