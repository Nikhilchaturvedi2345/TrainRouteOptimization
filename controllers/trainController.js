let trains = [
    { id: "EXP101", type: "Express", priority: 1, schedule: "10:00", status: "On time" },
    { id: "FRG202", type: "Freight", priority: 3, schedule: "11:30", status: "Delayed" }
];

const getTrains = (req, res) => res.json(trains);
const addTrain = (req, res) => { trains.push(req.body); res.json({ msg: "Train added", trains }); };
const getTrainById = (req, res) => res.json(trains.find(t => t.id === req.params.id));
const updateTrain = (req, res) => { /* update logic */ };
const deleteTrain = (req, res) => { /* delete logic */ };

const getLiveStatus = (req, res) => res.json(trains.map(t => ({ ...t, position: "Station X" })));
const getDelayedTrains = (req, res) => res.json(trains.filter(t => t.status === "Delayed"));
const assignPlatform = (req, res) => res.json({ msg: "Platform assigned", ...req.body });
const holdTrain = (req, res) => res.json({ msg: "Train held", ...req.body });
const releaseTrain = (req, res) => res.json({ msg: "Train released", ...req.body });

module.exports = {
    getTrains, addTrain, getTrainById, updateTrain, deleteTrain,
    getLiveStatus, getDelayedTrains, assignPlatform, holdTrain, releaseTrain
};
