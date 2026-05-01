import { formatCurrency } from '../../utils/formatCurrency';
import { RISK_COLORS } from '../../utils/constants';

/**
 * Displays a vehicle inspection report with score rings,
 * risk level, repair costs, and inspector details.
 * @param {{ report: Object }} props
 */
const InspectionReportView = ({ report }) => {
  if (!report) return null;

  const scoreColor = report.overallScore >= 7 ? '#22C55E' : report.overallScore >= 4 ? '#F59E0B' : '#EF4444';
  const riskStyle = RISK_COLORS[report.riskLevel] || RISK_COLORS.Medium;

  const conditions = [
    { label: 'Engine', score: report.engineCondition },
    { label: 'Exterior', score: report.exteriorCondition },
    { label: 'Interior', score: report.interiorCondition },
    { label: 'Tyres', score: report.tyresCondition },
    { label: 'Electricals', score: report.electricalsCondition || 0 }
  ];

  const ScoreRing = ({ score, size = 64, label }) => {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 10) * circumference;
    const color = score >= 7 ? '#22C55E' : score >= 4 ? '#F59E0B' : '#EF4444';

    return (
      <div className="flex flex-col items-center gap-1.5">
        <svg width={size} height={size} className="score-ring">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E2E8F0" strokeWidth="4" />
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="4"
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" className="transition-all duration-1000" />
        </svg>
        <span className="text-lg font-bold" style={{ color }}>{score}/10</span>
        <span className="text-xs text-gray-500">{label}</span>
      </div>
    );
  };

  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">AutoTrust Verified Inspection</h3>
            {report.inspectorId && (
              <p className="text-xs text-gray-500">
                by {report.inspectorId.name || 'Certified Inspector'}
              </p>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${riskStyle.bg} ${riskStyle.text}`}>
          {report.riskLevel} Risk
        </span>
      </div>

      {/* Overall Score */}
      <div className="flex justify-center mb-8">
        <ScoreRing score={report.overallScore} size={100} label="Overall Score" />
      </div>

      {/* Condition Scores */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        {conditions.map(c => (
          <ScoreRing key={c.label} score={c.score} size={64} label={c.label} />
        ))}
      </div>

      {/* History Flags */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className={`p-3 rounded-xl text-center text-sm font-medium ${report.accidentHistory ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {report.accidentHistory ? '⚠️ Accident Reported' : '✅ No Accident History'}
        </div>
        <div className={`p-3 rounded-xl text-center text-sm font-medium ${report.floodDamage ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {report.floodDamage ? '⚠️ Flood Damage' : '✅ No Flood Damage'}
        </div>
      </div>

      {/* Repair Cost */}
      {report.estimatedRepairCost && (
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Estimated Repair Cost</p>
          <p className="text-lg font-bold text-gray-900">
            {formatCurrency(report.estimatedRepairCost.min)} – {formatCurrency(report.estimatedRepairCost.max)}
          </p>
        </div>
      )}

      {/* Remarks */}
      {report.remarks && (
        <div className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50/50 rounded-r-xl">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Inspector Remarks</p>
          <p className="text-sm text-gray-700 leading-relaxed">{report.remarks}</p>
        </div>
      )}
    </section>
  );
};

export default InspectionReportView;
