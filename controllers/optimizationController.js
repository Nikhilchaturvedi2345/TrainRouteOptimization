// Dummy in-memory data
let optimizedPlan = [
  { trainId: "EXP101", action: "Proceed", scheduledTime: "10:05" },
  { trainId: "FRG202", action: "Hold at Station X", scheduledTime: "10:10" }
];

const optimizeSchedule = (req, res) => {
  const { trains, constraints } = req.body;
  // Simple placeholder: sort by priority
  optimizedPlan = trains.sort((a, b) => a.priority - b.priority);
  res.json({ message: "Optimization complete", optimizedPlan });
};

const getCurrentSchedule = (req, res) => res.json(optimizedPlan);

const updatePriority = (req, res) => {
  const { trainId, newPriority } = req.body;
  optimizedPlan = optimizedPlan.map(t =>
    t.trainId === trainId ? { ...t, priority: newPriority } : t
  );
  res.json({ message: "Priority updated", optimizedPlan });
};

const recalculateOptimization = (req, res) => {
  // Dummy re-optimization: reverse order
  optimizedPlan.reverse();
  res.json({ message: "Re-optimization done", optimizedPlan });
};

const runWhatIfScenario = (req, res) => {
  const { scenario } = req.body;
  res.json({ message: "What-if scenario simulated", scenario, result: optimizedPlan });
};

const getConflicts = (req, res) => {
  // Dummy: detect overlapping scheduled times
  const conflicts = optimizedPlan.filter((_, i) => i % 2 === 0);
  res.json({ conflicts });
};

const getUtilization = (req, res) => {
  res.json({ trackUtilization: "85%", platformUtilization: "72%" });
};

const rerouteTrain = (req, res) => {
  const { trainId, newRoute } = req.body;
  res.json({ message: `Train ${trainId} rerouted`, newRoute });
};

const assignCrossing = (req, res) => {
  const { junction, precedence } = req.body;
  res.json({ message: "Crossing assigned", junction, precedence });
};

const savePlan = (req, res) => {
  res.json({ message: "Optimized plan saved", plan: optimizedPlan });
};

module.exports = {
  optimizeSchedule,
  getCurrentSchedule,
  updatePriority,
  recalculateOptimization,
  runWhatIfScenario,
  getConflicts,
  getUtilization,
  rerouteTrain,
  assignCrossing,
  savePlan
};
