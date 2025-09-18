const express = require("express");
const router = express.Router();
const optimizationController = require("../controllers/optimizationController");

// Core Optimization
router.post("/", optimizationController.optimizeSchedule);
router.get("/current", optimizationController.getCurrentSchedule);
router.post("/priority-update", optimizationController.updatePriority);
router.post("/recalculate", optimizationController.recalculateOptimization);
router.post("/whatif", optimizationController.runWhatIfScenario);

// Monitoring & Metrics
router.get("/conflicts", optimizationController.getConflicts);
router.get("/utilization", optimizationController.getUtilization);
router.post("/reroute", optimizationController.rerouteTrain);
router.post("/assign-crossing", optimizationController.assignCrossing);
router.post("/save-plan", optimizationController.savePlan);

module.exports = router;
