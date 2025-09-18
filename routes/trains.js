const express = require("express");
const router = express.Router();
const trainController = require("../controllers/trainController");

// CRUD
router.get("/", trainController.getTrains);
router.post("/", trainController.addTrain);
router.get("/:id", trainController.getTrainById);
router.put("/:id", trainController.updateTrain);
router.delete("/:id", trainController.deleteTrain);

// Operations
router.get("/live", trainController.getLiveStatus);
router.get("/delays", trainController.getDelayedTrains);
router.post("/assign-platform", trainController.assignPlatform);
router.post("/hold", trainController.holdTrain);
router.post("/release", trainController.releaseTrain);

module.exports = router;
