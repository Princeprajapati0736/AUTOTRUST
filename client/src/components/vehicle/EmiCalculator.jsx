import { useState, useEffect } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

/**
 * EMI Calculator Component (#22)
 * Allows buyers to calculate monthly loan installments based on down payment, interest, and tenure.
 */
const EmiCalculator = ({ vehiclePrice }) => {
  const [downPayment, setDownPayment] = useState(vehiclePrice * 0.2); // Default 20% down
  const [interestRate, setInterestRate] = useState(9.5); // Default 9.5% pa
  const [tenureYears, setTenureYears] = useState(5); // Default 5 years
  const [emi, setEmi] = useState(0);

  useEffect(() => {
    // EMI Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
    const principal = Math.max(0, vehiclePrice - downPayment);
    const ratePerMonth = interestRate / 12 / 100;
    const tenureMonths = tenureYears * 12;

    if (principal > 0 && ratePerMonth > 0 && tenureMonths > 0) {
      const emiAmt = (principal * ratePerMonth * Math.pow(1 + ratePerMonth, tenureMonths)) / 
                     (Math.pow(1 + ratePerMonth, tenureMonths) - 1);
      setEmi(Math.round(emiAmt));
    } else if (principal === 0) {
      setEmi(0);
    } else {
      setEmi(principal / tenureMonths);
    }
  }, [vehiclePrice, downPayment, interestRate, tenureYears]);

  const loanAmount = Math.max(0, vehiclePrice - downPayment);
  const totalPayable = emi * (tenureYears * 12);
  const totalInterest = Math.max(0, totalPayable - loanAmount);

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mt-6">
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-xl font-bold text-gray-900">EMI Calculator</h3>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-md">Ad-Free</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sliders Section */}
        <div className="space-y-6">
          {/* Down Payment */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">Down Payment</label>
              <span className="text-sm font-bold text-primary">{formatCurrency(downPayment)}</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={vehiclePrice} 
              step={10000}
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">Interest Rate (p.a.)</label>
              <span className="text-sm font-bold text-primary">{interestRate}%</span>
            </div>
            <input 
              type="range" 
              min={7} 
              max={20} 
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Tenure */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">Loan Tenure</label>
              <span className="text-sm font-bold text-primary">{tenureYears} Years</span>
            </div>
            <input 
              type="range" 
              min={1} 
              max={7} 
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-gray-50 rounded-xl p-6 flex flex-col justify-center border border-gray-100">
          <div className="text-center mb-6">
            <p className="text-sm text-gray-500 font-medium mb-1">Your Monthly EMI</p>
            <p className="text-4xl font-extrabold text-primary">{formatCurrency(emi)}</p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Principal Amount</span>
              <span className="font-semibold text-gray-900">{formatCurrency(loanAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total Interest</span>
              <span className="font-semibold text-gray-900">{formatCurrency(totalInterest)}</span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between text-sm">
              <span className="font-semibold text-gray-700">Total Amount Payable</span>
              <span className="font-bold text-gray-900">{formatCurrency(totalPayable)}</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition shadow-sm">
            Check Loan Eligibility
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculator;
