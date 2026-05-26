import React from 'react';
import { MdError } from 'react-icons/md';

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return (
    <div className="error-message">
      <MdError size={20} />
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;