import React from 'react';

const Step3Review = ({ formData, setCurrentStep }) => {
  const reviewSections = [
    {
      title: 'Personal Information',
      step: 1,
      items: [
        { label: 'Full Name', value: formData.fullName },
        { label: 'Email Address', value: formData.email },
        { label: 'Phone Number', value: formData.phone },
      ],
    },
    {
      title: 'Account Details',
      step: 2,
      items: [
        { label: 'Username', value: formData.username },
        { label: 'Password', value: '••••••••' },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-slide-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Review & Confirm</h2>
        <p className="text-gray-600">Please review your information before submitting</p>
      </div>

      <div className="space-y-4">
        {reviewSections.map((section) => (
          <div
            key={section.title}
            className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(section.step)}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Edit
              </button>
            </div>
            <div className="space-y-3">
              {section.items.map((item) => (
                <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between">
                  <span className="text-sm font-medium text-gray-600">{item.label}:</span>
                  <span className="text-sm text-gray-900 font-medium mt-1 sm:mt-0">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <div className="flex items-start">
          <svg
            className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="text-sm font-medium text-blue-800">
              By submitting this form, you agree to our terms and conditions.
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Make sure all information is correct before proceeding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3Review;
