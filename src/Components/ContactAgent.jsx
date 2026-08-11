import React from 'react';
import { FaEnvelope } from 'react-icons/fa';
const ContactAgent = ({ agentEmail, propertyName }) => {
  // Construct the mailto link
  const subject = `Inquiry about ${propertyName}`;
  const mailtoLink = `mailto:${agentEmail}?subject=${encodeURIComponent(subject)}`;

  const handleClick = (e) => {
    // This prevents the link from navigating if it's inside a React Router <Link>
    e.stopPropagation();
  };

  return (
    <a
      href={mailtoLink}
      onClick={handleClick}
      className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-5 py-2 text-base font-semibold text-white text-center shadow-md transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <FaEnvelope /> Email Agent
    </a>
  );
};

export default ContactAgent;