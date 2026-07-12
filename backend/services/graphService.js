const { StateGraph, START, END, Annotation } = require("@langchain/langgraph");

const {
    fetchFinancials,
    fetchNews,
    fetchCompetitors,
    analyzeSentiment,
    synthesizeReport
} = require("./graphNodes");

// --- Graph state -----------------------------------------------------------
const AnalysisState = Annotation.Root({
    company: Annotation(),
    ticker: Annotation(),
    companyData: Annotation(),
    news: Annotation(),
    competitors: Annotation(),
    sentiment: Annotation(),
    result: Annotation(),
});

// --- Graph wiring ------------------------------------------------------------

const graph = new StateGraph(AnalysisState);

graph.addNode("fetchFinancials", fetchFinancials);
graph.addNode("fetchNews", fetchNews);
graph.addNode("fetchCompetitors", fetchCompetitors);
graph.addNode("analyzeSentiment", analyzeSentiment);
graph.addNode("synthesizeReport", synthesizeReport);

graph.addEdge(START, "fetchFinancials");
graph.addEdge("fetchFinancials", "fetchNews");
graph.addEdge("fetchNews", "fetchCompetitors");
graph.addEdge("fetchCompetitors", "analyzeSentiment");
graph.addEdge("analyzeSentiment", "synthesizeReport");
graph.addEdge("synthesizeReport", END);

const app = graph.compile();

const STEP_LABELS = {
    fetchFinancials: "Fetching company financials",
    fetchNews: "Scanning market news",
    fetchCompetitors: "Benchmarking competitors",
    analyzeSentiment: "Scoring news sentiment",
    synthesizeReport: "Generating AI investment recommendation",
};

function buildPayload(finalState) {
    return {
        ...finalState.result,
        ticker: finalState.ticker,
        financials: finalState.companyData,
        news: finalState.news,
        competitors: finalState.competitors,
        sentiment: finalState.sentiment,
    };
}

/** Non-streaming entry point (used by POST /api/analyze). */
async function runInvestmentGraph(company) {
    const finalState = await app.invoke({ company });
    return buildPayload(finalState);
}

/** Streaming entry point (used by GET /api/analyze/stream, SSE). */
async function* streamInvestmentGraph(company) {
    const stream = await app.stream({ company }, { streamMode: "updates" });

    let finalState = { company };
    for await (const update of stream) {
        const [nodeName, nodeOutput] = Object.entries(update)[0];
        finalState = { ...finalState, ...nodeOutput };
        yield { node: nodeName, label: STEP_LABELS[nodeName] || nodeName, done: false };
    }

    yield { node: "complete", label: "Report ready", done: true, data: buildPayload(finalState) };
}

module.exports = { runInvestmentGraph, streamInvestmentGraph };
