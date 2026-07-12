/**
 * Maps the raw Yahoo Finance quote and summary data into a flattened, consistent structure.
 * 
 * @param {Object} quote - The basic quote data from Yahoo Finance.
 * @param {Object} summary - The expanded summary data (financials, modules, etc.).
 * @returns {Object} Flattened company data.
 */
function mapCompanyData(quote, summary) {
    return {
        symbol: quote.symbol,
        companyName: quote.longName || quote.shortName || quote.symbol,
        currentPrice: quote.regularMarketPrice ?? null,
        currency: quote.currency ?? null,
        marketCap: quote.marketCap ?? null,
        peRatioTrailing: quote.trailingPE ?? null,
        peRatioForward: summary.defaultKeyStatistics?.forwardPE ?? quote.forwardPE ?? null,
        eps: quote.epsTrailingTwelveMonths ?? null,
        dayChangePercent: quote.regularMarketChangePercent ?? null,
        fiftyTwoWeekHigh: quote.fiftyTwoWeekHigh ?? null,
        fiftyTwoWeekLow: quote.fiftyTwoWeekLow ?? null,
        sector: summary.summaryProfile?.sector || summary.assetProfile?.sector || null,
        industry: summary.summaryProfile?.industry || summary.assetProfile?.industry || null,
        website: summary.summaryProfile?.website || summary.assetProfile?.website || null,
        fullTimeEmployees: summary.assetProfile?.fullTimeEmployees ?? null,
        description: summary.summaryProfile?.longBusinessSummary || summary.assetProfile?.longBusinessSummary || null,
        profitMargins: summary.financialData?.profitMargins ?? null,
        revenueGrowth: summary.financialData?.revenueGrowth ?? null,
        grossMargins: summary.financialData?.grossMargins ?? null,
        operatingMargins: summary.financialData?.operatingMargins ?? null,
        totalCash: summary.financialData?.totalCash ?? null,
        totalDebt: summary.financialData?.totalDebt ?? null,
        debtToEquity: summary.financialData?.debtToEquity ?? null,
        currentRatio: summary.financialData?.currentRatio ?? null,
        returnOnEquity: summary.financialData?.returnOnEquity ?? null,
        freeCashflow: summary.financialData?.freeCashflow ?? null,
        targetMeanPrice: summary.financialData?.targetMeanPrice ?? null,
        recommendationKey: summary.financialData?.recommendationKey ?? null,
    };
}

module.exports = { mapCompanyData };
