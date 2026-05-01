/**
 * Client-side health score calculator mirroring backend logic.
 * @param {Object} report
 * @returns {{ overallScore: number, riskLevel: string, estimatedRepairCost: { min: number, max: number } }}
 */
export const healthScore = ({
  engineCondition, exteriorCondition, interiorCondition,
  tyresCondition, electricalsCondition = 8,
  accidentHistory, floodDamage
}) => {
  const weightedScore = (
    engineCondition * 0.30 +
    exteriorCondition * 0.20 +
    interiorCondition * 0.20 +
    tyresCondition * 0.15 +
    electricalsCondition * 0.15
  );
  const historyPenalty = (accidentHistory ? 1.5 : 0) + (floodDamage ? 2.0 : 0);
  const overallScore = Math.max(0, Math.round((weightedScore - historyPenalty) * 10) / 10);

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
