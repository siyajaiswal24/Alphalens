const yahooFinance = require("./yahooClient");

/**
 * Real peer/competitor tickers from Yahoo's own similarity model (recommendationsBySymbol),
 * enriched with a live quote each. Falls back to an empty list rather than
 * hallucinating peers for tickers Yahoo has no similarity data for (thin/small caps).
 */
async function getCompetitors(ticker, limit = 4) {
    try {
        const recommendations = await yahooFinance.recommendationsBySymbol(ticker);
        const peers = (recommendations.recommendedSymbols || [])
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);

        const detailed = await Promise.all(
            peers.map(async (peer) => {
                try {
                    const quote = await yahooFinance.quote(peer.symbol);
                    return {
                        symbol: peer.symbol,
                        name: quote.longName || quote.shortName || peer.symbol,
                        similarityScore: Number((peer.score * 100).toFixed(1)),
                        marketCap: quote.marketCap ?? null,
                        peRatio: quote.trailingPE ?? quote.forwardPE ?? null,
                        price: quote.regularMarketPrice ?? null,
                        changePercent: quote.regularMarketChangePercent ?? null,
                    };
                } catch {
                    return null;
                }
            })
        );

        return detailed.filter(Boolean);
    } catch (error) {
        console.error(`[competitorService] Failed to fetch competitors for ${ticker}:`, error.message);
        return [];
    }
}

module.exports = { getCompetitors };
