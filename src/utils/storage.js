const STORAGE_KEY = "pkh_data_v1"

export function readStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        return JSON.parse(raw);
    } catch (err) {
        console.error("Failed to parse localStorage:", err)

        return null
    }
}

export function writeStorage(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (err) {
        console.error("Failed to write to localStorage:", err)
    }
}

export function initStorage(defaultData) {
    const existing = readStorage()
    if (!existing) {
        writeStorage(defaultData)
        return defaultData
    }
    return existing
}