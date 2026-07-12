const yahooFinance = require("./yahooClient");

/** Real recent headlines for a company, used as the basis for the sentiment node (no fabricated news). */
async function getCompanyNews(query, count = 6) {
    try {
        const results = await yahooFinance.search(query, { newsCount: count, quotesCount: 0 });
        return (results.news || []).slice(0, count).map((item) => ({
            title: item.title,
            publisher: item.publisher,
            link: item.link,
            publishedAt: item.providerPublishTime ? new Date(item.providerPublishTime).toISOString() : null,
        }));
    } catch (error) {
        console.error(`[newsService] Failed to fetch news for "${query}":`, error.message);
        return [];
    }
}

module.exports = { getCompanyNews };
