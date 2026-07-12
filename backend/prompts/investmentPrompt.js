function formatCompetitors(competitors) {
    if (!competitors?.length) return "No comparable peer data was available for this ticker.";
    return competitors
        .map(
            (c) =>
                `- ${c.name} (${c.symbol}): Market Cap ${c.marketCap ?? "N/A"}, P/E ${c.peRatio ?? "N/A"}, Similarity ${c.similarityScore ?? "N/A"}%`
        )
        .join("\n");
}

function formatNews(news) {
    if (!news?.length) return "No recent news coverage was found.";
    return news.map((n) => `- [${n.publisher}] ${n.title}`).join("\n");
}

const investmentPrompt = ({ companyData, news, competitors, sentiment }) => `
You are a professional equity research analyst producing an institutional-grade investment report.

Base your analysis ONLY on the data supplied below. Do not invent figures that are not present or
reasonably inferable from this data. If a data point is missing, reason qualitatively instead of
guessing a number.

## Company Financial Data (live, from Yahoo Finance)
${JSON.stringify(companyData, null, 2)}

## Recent News Headlines
${formatNews(news)}

## Pre-computed News Sentiment
${JSON.stringify(sentiment, null, 2)}

## Comparable Competitors (real peer data from a market similarity model)
${formatCompetitors(competitors)}

Evaluate the company across:
1. Business Model
2. Financial Health (reference the actual margins, cash, and debt figures above)
3. Industry Position
4. Competitive Advantage (explicitly compare against the peers listed above)
5. Valuation (reference P/E and market cap versus peers)
6. Growth Potential
7. Key Risks (factor in the news sentiment above)
8. Overall Investment Thesis

Return ONLY valid JSON matching this exact structure:

{
  "company": "",
  "recommendation": "INVEST",
  "confidence": 0,
  "summary": "",
  "businessModel": "",
  "financialHealth": "",
  "industryAnalysis": "",
  "competitiveAdvantage": "",
  "valuation": "",
  "growthPotential": "",
  "riskAnalysis": "",
  "pros": [],
  "cons": []
}

Rules:
- recommendation MUST be either "INVEST" or "DON'T INVEST"
- confidence must be an integer between 0 and 100
- pros and cons must each contain 3-5 short bullet points
- Do NOT use markdown
- Do NOT explain outside JSON
- Return ONLY JSON
`;

module.exports = investmentPrompt;
