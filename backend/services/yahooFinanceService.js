const yahooFinance = require("./yahooClient");
const { mapCompanyData } = require("../utils/mappers");

class CompanyNotFoundError extends Error {
    constructor(query) {
        super(`Could not resolve "${query}" to a known publicly traded company.`);
        this.name = "CompanyNotFoundError";
        this.statusCode = 404;
    }
}

/** Resolves a free-text company name or ticker to a real Yahoo Finance symbol. */
async function resolveTicker(query) {
    const trimmed = query.trim();

    const searchResults = await yahooFinance.search(trimmed, { quotesCount: 5, newsCount: 0 });
    const quotes = searchResults.quotes || [];
    const equityQuote = quotes.find((q) => q.isYahooFinance && q.quoteType === "EQUITY") || quotes[0];

    if (equityQuote?.symbol) return equityQuote.symbol;

    // Fall back to treating the raw input as a ticker (e.g. user typed "AAPL").
    return trimmed.toUpperCase();
}

/** Fetches and flattens the financial/company data used throughout the graph and prompts. */
async function getCompanyData(query) {
    const symbol = await resolveTicker(query);

    let quote;
    try {
        quote = await yahooFinance.quote(symbol);
    } catch {
        throw new CompanyNotFoundError(query);
    }

    if (!quote || !quote.symbol) {
        throw new CompanyNotFoundError(query);
    }

    const summary = await yahooFinance
        .quoteSummary(symbol, {
            modules: ["price", "summaryProfile", "assetProfile", "financialData", "defaultKeyStatistics", "recommendationTrend"],
        })
        .catch(() => ({}));

    return mapCompanyData(quote, summary);
}

module.exports = { getCompanyData, resolveTicker, CompanyNotFoundError };
