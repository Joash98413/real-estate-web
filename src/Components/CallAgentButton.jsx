import React from 'react';
import { FaPhone } from 'react-icons/fa';

const CallAgentButton = ({ phoneNumber }) => {
  const telLink = `tel:${phoneNumber}`;

  const handleClick = (e) => {
    e.stopPropagation();
  };

  return (
    <a
      href={telLink}
      onClick={handleClick}
      className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-base font-semibold text-white text-center shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <FaPhone /> Call Agent
    </a>
  );
};

export default CallAgentButton;