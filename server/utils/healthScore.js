/**
 * Calculates vehicle health score from inspection data.
 * Uses weighted averages with penalties for accident/flood history.
 * @param {Object} report - Inspection report fields
 * @param {number} report.engineCondition - Engine condition (1-10)
 * @param {number} report.exteriorCondition - Exterior condition (1-10)
 * @param {number} report.interiorCondition - Interior condition (1-10)
 * @param {number} report.tyresCondition - Tyres condition (1-10)
 * @param {number} [report.electricalsCondition=8] - Electricals condition (1-10)
 * @param {boolean} report.accidentHistory - Has accident history
 * @param {boolean} report.floodDamage - Has flood damage
 * @returns {{ overallScore: number, riskLevel: string, estimatedRepairCost: { min: number, max: number } }}
 */
const healthScore = ({
  engineCondition,
  exteriorCondition,
  interiorCondition,
  tyresCondition,
  electricalsCondition = 8,
  accidentHistory,
  floodDamage
}) => {
  // Weighted average
  const weightedScore = (
    engineCondition * 0.30 +
    exteriorCondition * 0.20 +
    interiorCondition * 0.20 +
    tyresCondition * 0.15 +
    electricalsCondition * 0.15
  );

  // Penalty for history
  const historyPenalty = (accidentHistory ? 1.5 : 0) + (floodDamage ? 2.0 : 0);
  const overallScore = Math.max(0, Math.round((weightedScore - historyPenalty) * 10) / 10);

  // Risk level and repair cost
  let riskLevel, estimatedRepairCost;
  if (overallScore >= 7) {
    riskLevel = 'Low';
    estimatedRepairCost = { min: 5000, max: 20000 };
  } else if (overallScore >= 4) {
    riskLevel = 'Medium';
    estimatedRepairCost = { min: 20000, max: 80000 };
  } else {
    riskLevel = 'High';
    estimatedRepairCost = { min: 80000, max: 300000 };
  }

  return { overallScore, riskLevel, estimatedRepairCost };
};

module.exports = healthScore;
