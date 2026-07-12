const YahooFinance = require("yahoo-finance2").default;

// Single shared client so search/quote/news/competitor lookups reuse the same
// session instead of each service spinning up its own instance.
const yahooFinance = new YahooFinance();

module.exports = yahooFinance;
