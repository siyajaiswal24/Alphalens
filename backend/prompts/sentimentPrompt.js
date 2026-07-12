const sentimentPrompt = (news) => `
You are a financial news sentiment analyst.

Here are recent real headlines about a company:
${news.map((n) => `- [${n.publisher}] ${n.title}`).join("\n")}

Classify the overall market sentiment conveyed by these headlines.

Return ONLY valid JSON matching this exact structure:
{
  "sentiment": "Positive",
  "sentimentScore": 0,
  "summary": ""
}

Rules:
- sentiment MUST be "Positive", "Neutral", or "Negative"
- sentimentScore must be an integer between -100 (very negative) and 100 (very positive)
- summary must be 1-2 sentences
- Do NOT use markdown
- Return ONLY JSON
`;

module.exports = sentimentPrompt;
