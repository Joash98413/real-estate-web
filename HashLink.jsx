import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

/**
 * A custom Link component that smoothly scrolls to a hash link (#) on the page.
 * This is useful for "quick links" that should scroll the user to a specific section.
 */
const HashLink = ({ to, children, ...props }) => {
  const { pathname } = useLocation();

  const isSamePage = to.startsWith(`${pathname}#`);

  const handleClick = (event) => {
    if (isSamePage) {
      event.preventDefault();
      const id = to.split('#')[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <RouterLink to={to} onClick={isSamePage ? handleClick : undefined} {...props}>
      {children}
    </RouterLink>
  );
};

export default HashLink;