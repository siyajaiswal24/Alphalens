import { Database, Newspaper, Building2, Activity, Sparkles } from 'lucide-react';

export const SEARCH_TERMS = [
    "Search Apple...",
    "Search NVIDIA...",
    "Search Tesla...",
    "Search Microsoft...",
    "Search Amazon..."
];

export const CHIPS = ["Apple", "Tesla", "NVIDIA", "Microsoft", "Amazon", "Meta"];

export const PIPELINE_STEPS = [
    { key: 'fetchFinancials', label: 'Fetching Company Financials', icon: Database },
    { key: 'fetchNews', label: 'Scanning Market News', icon: Newspaper },
    { key: 'fetchCompetitors', label: 'Benchmarking Competitors', icon: Building2 },
    { key: 'analyzeSentiment', label: 'Scoring News Sentiment', icon: Activity },
    { key: 'synthesizeReport', label: 'Generating AI Recommendation', icon: Sparkles },
];

export const GRADIENTS = [
    'from-blue-500 to-indigo-600',
    'from-green-500 to-emerald-600',
    'from-red-500 to-rose-600',
    'from-gray-500 to-slate-700',
    'from-orange-500 to-yellow-600',
    'from-purple-500 to-fuchsia-600',
];
