import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

const client = axios.create({ baseURL: API_BASE_URL });

/** One-shot analysis (no live progress). Used as a fallback if SSE isn't available. */
export async function analyzeCompany(company) {
    const { data } = await client.post("/api/analyze", { company });
    return data.data;
}

/**
 * Opens an SSE connection to /api/analyze/stream so the UI can show real
 * per-node progress from the LangGraph pipeline instead of a fake timer.
 * Returns a cleanup function that closes the connection.
 */
export function streamAnalyzeCompany(company, { onProgress, onComplete, onError } = {}) {
    const url = `${API_BASE_URL}/api/analyze/stream?company=${encodeURIComponent(company)}`;
    const source = new EventSource(url);

    source.addEventListener("progress", (event) => {
        onProgress?.(JSON.parse(event.data));
    });

    source.addEventListener("complete", (event) => {
        onComplete?.(JSON.parse(event.data));
        source.close();
    });

    source.addEventListener("error", (event) => {
        // The server sends a named "error" event with a JSON payload on
        // handled failures (e.g. company not found). The browser also fires a
        // plain "error" event (no .data) on network/connection drops.
        if (event.data) {
            onError?.(JSON.parse(event.data));
        } else {
            onError?.({ message: "Lost connection to the research stream." });
        }
        source.close();
    });

    return () => source.close();
}

export async function getAnalyses(limit = 100) {
    const { data } = await client.get("/api/analyses", { params: { limit } });
    return data.data;
}

export async function getAnalysisById(id) {
    const { data } = await client.get(`/api/analyses/${id}`);
    return data.data;
}

/** Real usage counts from the database — used instead of any made-up "10,000+ users" stat. */
export async function getStats() {
    const { data } = await client.get("/api/stats");
    return data.data;
}

export default client;
