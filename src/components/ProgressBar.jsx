import React from "react";

export default function ProgressBar({ step, goTo }) {
  const steps = [
    { label: "Personal Details" },
    { label: "Review Order" },
    { label: "Payment" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-white rounded-lg shadow-sm py-4 px-6">
        <div className="flex items-center justify-between">
          {steps.map((stepItem, idx) => {
            const stepNumber = idx + 1;
            const completed = stepNumber < step;
            const active = stepNumber === step;

            return (
              <div
                key={stepItem.label}
                className="flex items-center flex-1 min-w-0 cursor-pointer"
                onClick={() => goTo(stepNumber)}  // ✅ safe now
              >
                <div className="flex items-center">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold
                      ${completed ? "bg-yellow-500 text-white" :
                        active ? "bg-yellow-500 text-white" :
                        "bg-gray-200 text-gray-600"}
                      hover:bg-yellow-600 hover:text-white transition-colors`}
                  >
                    {stepNumber}
                  </div>
                </div>

                <div className="ml-3 mr-4">
                  <div
                    className={`text-xs ${
                      active ? "text-gray-800 font-medium" :
                      completed ? "text-gray-600" :
                      "text-gray-400"
                    }`}
                  >
                    {stepItem.label}
                  </div>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden md:block flex-1 h-0.5 bg-gray-200 mx-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
