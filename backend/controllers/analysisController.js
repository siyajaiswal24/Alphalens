const { runInvestmentGraph, streamInvestmentGraph } = require("../services/graphService");
const { insertAnalysis, listAnalyses, getAnalysisById, getStats } = require("../utils/db");
const { initSseStream } = require("../utils/sse");
const { CompanyNotFoundError } = require("../services/yahooFinanceService");

function persistReport(reportData) {
    return insertAnalysis({
        ticker: reportData.ticker,
        companyName: reportData.company,
        recommendation: reportData.recommendation,
        confidence: reportData.confidence,
        report: reportData,
    });
}

exports.analyzeCompany = async (req, res, next) => {
    try {
        const { company } = req.body;

        if (!company || !company.trim()) {
            return res.status(400).json({ success: false, message: "Company name is required" });
        }

        const result = await runInvestmentGraph(company.trim());
        const id = persistReport(result);

        res.json({ success: true, data: { id, ...result } });
    } catch (error) {
        next(error);
    }
};

/** SSE endpoint: streams one "progress" event per graph node, then one "complete" event. */
exports.streamAnalyzeCompany = async (req, res) => {
    const company = (req.query.company || "").trim();
    const stream = initSseStream(res);

    if (!company) {
        stream.send("error", { message: "Company name is required" });
        return stream.close();
    }

    // If the client disconnects (tab closed, React StrictMode's dev-mode
    // double-effect remount, etc.) we must stop the LangGraph run rather than
    // let it finish and persist a phantom row nobody asked for. Breaking a
    // for-await-of loop calls .return() on the generator, which cascades the
    // cancellation into streamInvestmentGraph's own for-await-of over the
    // LangGraph stream — no extra plumbing needed.
    let aborted = false;
    req.on("close", () => {
        aborted = true;
        stream.close();
    });

    try {
        for await (const update of streamInvestmentGraph(company)) {
            if (aborted) break;

            if (update.done) {
                const id = persistReport(update.data);
                stream.send("complete", { id, ...update.data });
            } else {
                stream.send("progress", { node: update.node, label: update.label });
            }
        }
    } catch (error) {
        if (!aborted) {
            console.error("[streamAnalyzeCompany]", error);
            const status = error instanceof CompanyNotFoundError ? 404 : 500;
            stream.send("error", { message: error.message, status });
        }
    } finally {
        stream.close();
    }
};

exports.getAnalyses = (req, res, next) => {
    try {
        const limit = Math.min(Number(req.query.limit) || 50, 200);
        const rows = listAnalyses({ limit });
        res.json({ success: true, data: rows });
    } catch (error) {
        next(error);
    }
};

exports.getAnalysis = (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const row = getAnalysisById(id);
        if (!row) {
            return res.status(404).json({ success: false, message: "Analysis not found" });
        }
        res.json({ success: true, data: row });
    } catch (error) {
        next(error);
    }
};

exports.getStats = (req, res, next) => {
    try {
        res.json({ success: true, data: getStats() });
    } catch (error) {
        next(error);
    }
};
