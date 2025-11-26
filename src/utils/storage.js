// LocalStorage utilities
const STORAGE_KEYS = {
    API_KEY: 'vibe_claude_api_key',
    GALLERY: 'vibe_generated_apps',
    CHAT_HISTORY: 'vibe_chat_history'
};

export function saveApiKey(apiKey) {
    localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
}

export function getApiKey() {
    return localStorage.getItem(STORAGE_KEYS.API_KEY);
}

export function saveGeneratedApp(app) {
    const apps = getGeneratedApps();
    apps.unshift(app); // Add to beginning
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(apps));
}

export function getGeneratedApps() {
    const apps = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return apps ? JSON.parse(apps) : [];
}

export function saveChatHistory(history) {
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(history));
}

export function getChatHistory() {
    const history = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY);
    return history ? JSON.parse(history) : [];
}
