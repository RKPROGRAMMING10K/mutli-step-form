import React from 'react';

const SuccessScreen = ({ formData, onReset }) => {
  return (
    <div className="animate-fade-in text-center">
      <div className="mb-8 flex justify-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
          <svg
            className="w-12 h-12 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
        Signup Successful 🎉
      </h2>
      
      <p className="text-lg text-gray-600 mb-8">
        Welcome aboard, <span className="font-semibold text-blue-600">{formData.fullName}</span>!
      </p>

      <div className="bg-white rounded-lg p-6 shadow-md mb-8 text-left max-w-md mx-auto">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Your Account Details
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm font-medium text-gray-800">{formData.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Username</p>
              <p className="text-sm font-medium text-gray-800">{formData.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Phone</p>
              <p className="text-sm font-medium text-gray-800">{formData.phone}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          A confirmation email has been sent to <strong>{formData.email}</strong>
        </p>
        
        <button
          onClick={onReset}
          className="btn-primary inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Another Account
        </button>
      </div>
    </div>
  );
};

export default SuccessScreen;
