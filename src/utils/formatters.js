export const formatMarketCap = (value) => {
    if (value == null) return 'N/A';
    const abs = Math.abs(value);
    if (abs >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (abs >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
};

export const formatPercent = (value) => (value == null ? 'N/A' : `${(value * 100).toFixed(1)}%`);

export const formatRatio = (value) => (value == null ? 'N/A' : value.toFixed(1));

export const formatDate = (sqliteUtcString) => {
    if (!sqliteUtcString) return '';
    const date = new Date(`${sqliteUtcString.replace(' ', 'T')}Z`);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};
