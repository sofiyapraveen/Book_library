import React from 'react';

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="w-16 h-16 border-4 border-t-sky-600 border-gray-200 rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;
