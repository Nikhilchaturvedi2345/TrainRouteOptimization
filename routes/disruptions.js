const express = require("express");
const router = express.Router();
const disruptionController = require("../controllers/disruptionController");

// Disruption lifecycle
router.post("/", disruptionController.reportDisruption);
router.get("/", disruptionController.getAllDisruptions);
router.get("/:id", disruptionController.getDisruptionById);
router.put("/:id/resolve", disruptionController.resolveDisruption);

// Mitigation actions
router.post("/reroute", disruptionController.rerouteDueToDisruption);
router.post("/priority-shift", disruptionController.priorityShift);
router.post("/platform-reassign", disruptionController.platformReassign);
router.post("/weather", disruptionController.handleWeatherDisruption);
router.post("/emergency-halt", disruptionController.emergencyHalt);

// History
router.get("/history", disruptionController.getHistory);

module.exports = router;
