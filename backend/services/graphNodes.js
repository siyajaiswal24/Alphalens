const { getModel } = require("../config/llm");
const { getCompanyData } = require("./yahooFinanceService");
const { getCompanyNews } = require("./newsService");
const { getCompetitors } = require("./competitorService");
const { extractJson } = require("../utils/jsonExtract");
const { reportSchema, sentimentSchema } = require("../schemas/reportSchema");
const buildInvestmentPrompt = require("../prompts/investmentPrompt");
const buildSentimentPrompt = require("../prompts/sentimentPrompt");

const model = getModel();

/**
 * Fetches financials for the given company symbol or name.
 * @param {Object} state - Current graph state
 */
async function fetchFinancials(state) {
    const companyData = await getCompanyData(state.company);
    return { companyData, ticker: companyData.symbol };
}

/**
 * Fetches recent news for the company.
 * @param {Object} state - Current graph state
 */
async function fetchNews(state) {
    const news = await getCompanyNews(state.companyData.companyName || state.ticker);
    return { news };
}

/**
 * Fetches competitors for the company.
 * @param {Object} state - Current graph state
 */
async function fetchCompetitors(state) {
    const competitors = await getCompetitors(state.ticker);
    return { competitors };
}

/**
 * Analyzes sentiment from the fetched news using an LLM.
 * @param {Object} state - Current graph state
 */
async function analyzeSentiment(state) {
    if (!state.news.length) {
        return { sentiment: { sentiment: "Neutral", sentimentScore: 0, summary: "No recent news coverage found." } };
    }

    const prompt = buildSentimentPrompt(state.news);

    try {
        const structuredModel = model.withStructuredOutput(sentimentSchema, { name: "news_sentiment" });
        const sentiment = await structuredModel.invoke(prompt);
        return { sentiment };
    } catch {
        // Fallback for models/providers without reliable tool-calling support.
        const response = await model.invoke(prompt);
        const sentiment = sentimentSchema.parse(extractJson(response.content));
        return { sentiment };
    }
}

/**
 * Synthesizes the final investment report using the LLM.
 * @param {Object} state - Current graph state
 */
async function synthesizeReport(state) {
    const prompt = buildInvestmentPrompt({
        companyData: state.companyData,
        news: state.news,
        competitors: state.competitors,
        sentiment: state.sentiment,
    });

    let result;
    try {
        const structuredModel = model.withStructuredOutput(reportSchema, { name: "investment_report" });
        result = await structuredModel.invoke(prompt);
    } catch {
        const response = await model.invoke(prompt);
        result = reportSchema.parse(extractJson(response.content));
    }

    // Trust our own resolved company name over whatever the LLM echoed back.
    result.company = state.companyData.companyName;

    return { result };
}

module.exports = {
    fetchFinancials,
    fetchNews,
    fetchCompetitors,
    analyzeSentiment,
    synthesizeReport
};
