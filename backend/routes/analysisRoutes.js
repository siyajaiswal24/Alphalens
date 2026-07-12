const express = require("express");
const router = express.Router();

const {
    analyzeCompany,
    streamAnalyzeCompany,
    getAnalyses,
    getAnalysis,
    getStats,
} = require("../controllers/analysisController");

router.post("/analyze", analyzeCompany);
router.get("/analyze/stream", streamAnalyzeCompany);
router.get("/analyses", getAnalyses);
router.get("/analyses/:id", getAnalysis);
router.get("/stats", getStats);

module.exports = router;
