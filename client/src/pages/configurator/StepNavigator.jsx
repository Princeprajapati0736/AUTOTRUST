import React from 'react';

const STEPS = [
  { id: 1, label: 'Color' },
  { id: 2, label: 'Wheels' },
  { id: 3, label: 'Interior' },
  { id: 4, label: 'Accessories' },
  { id: 5, label: 'Summary' }
];

export default function StepNavigator({ currentStep, setStep }) {
  return (
    <div className="flex justify-between md:justify-center items-center overflow-x-auto hide-scrollbar gap-4 md:gap-12">
      {STEPS.map((step, index) => {
        const isActive = currentStep === step.id;
        const isPast = currentStep > step.id;
        
        return (
          <div 
            key={step.id} 
            className="flex items-center cursor-pointer shrink-0"
            onClick={() => setStep(step.id)}
          >
            <div className="flex flex-col items-center">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                ${isActive ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 
                  isPast ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-800 text-gray-500 hover:bg-gray-700'}`}
              >
                {step.id}
              </div>
              <span 
                className={`mt-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-300
                ${isActive ? 'text-blue-500' : isPast ? 'text-gray-300' : 'text-gray-600'}`}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className={`hidden md:block w-12 h-[2px] ml-12 transition-colors duration-300 ${isPast ? 'bg-gray-600' : 'bg-gray-800'}`} />
            )}       
          </div>
        );
      })}
    </div>
  );
}
