import React from 'react';

const Button = ({ children,classData }) => {
  const baseClasses = 'py-4 px-7 rounded-full text-xl transition font-medium ';

  return (
    <button className={`${baseClasses} ${classData}`}>
      {children}
    </button>
  );
};

export default Button