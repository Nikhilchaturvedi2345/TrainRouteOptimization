// Dummy in-memory disruptions
let disruptions = [
  { id: 1, trainId: "EXP101", issue: "Engine failure", status: "Active" },
  { id: 2, trainId: "FRG202", issue: "Track block", status: "Resolved" }
];
let disruptionIdCounter = disruptions.length + 1;

const reportDisruption = (req, res) => {
  const { trainId, issue } = req.body;
  const newDisruption = { id: disruptionIdCounter++, trainId, issue, status: "Active" };
  disruptions.push(newDisruption);
  res.json({ message: "Disruption reported", disruption: newDisruption });
};

const getAllDisruptions = (req, res) => res.json(disruptions);

const getDisruptionById = (req, res) => {
  const disruption = disruptions.find(d => d.id == req.params.id);
  disruption ? res.json(disruption) : res.status(404).json({ error: "Not found" });
};

const resolveDisruption = (req, res) => {
  const disruption = disruptions.find(d => d.id == req.params.id);
  if (disruption) {
    disruption.status = "Resolved";
    res.json({ message: "Disruption resolved", disruption });
  } else {
    res.status(404).json({ error: "Not found" });
  }
};

const rerouteDueToDisruption = (req, res) => {
  const { trainId, alternateRoute } = req.body;
  res.json({ message: `Train ${trainId} rerouted`, alternateRoute });
};

const priorityShift = (req, res) => {
  const { trainId, newPriority } = req.body;
  res.json({ message: `Priority shifted for ${trainId}`, newPriority });
};

const platformReassign = (req, res) => {
  const { trainId, newPlatform } = req.body;
  res.json({ message: `Platform reassigned for ${trainId}`, newPlatform });
};

const handleWeatherDisruption = (req, res) => {
  const { section, severity } = req.body;
  res.json({ message: "Weather disruption handled", section, severity });
};

const emergencyHalt = (req, res) => {
  const { section } = req.body;
  res.json({ message: "Emergency halt applied", section });
};

const getHistory = (req, res) => {
  const history = disruptions.filter(d => d.status === "Resolved");
  res.json({ history });
};

module.exports = {
  reportDisruption,
  getAllDisruptions,
  getDisruptionById,
  resolveDisruption,
  rerouteDueToDisruption,
  priorityShift,
  platformReassign,
  handleWeatherDisruption,
  emergencyHalt,
  getHistory
};
