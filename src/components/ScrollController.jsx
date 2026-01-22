import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const listPaths = ['/recipes', '/nutrition'];

const scrollPositions = new Map();

const ScrollController = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const prevLocation = useRef(location);

  useEffect(() => {
    // This allows the browser to handle scroll restoration on Back/Forward (pop) navigations.
    // We use window.history to explicitly access the browser's history object, resolving the linting error.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }
  }, []);

  useEffect(() => {
    const fromPath = prevLocation.current.pathname;
    const toPath = location.pathname;

    // Save scroll position when leaving a list page for a detail page.
    if (listPaths.includes(fromPath) && toPath.startsWith(fromPath + '/')) {
      scrollPositions.set(fromPath, window.scrollY);
    }

    // Let the browser handle scroll restoration for POP events (Back/Forward).
    if (navType === 'POP') {
      // On returning to a list page via 'POP', restore the saved position.
      if (listPaths.includes(toPath) && scrollPositions.has(toPath)) {
        const y = scrollPositions.get(toPath);
        // Use a timeout to ensure the browser's default restoration runs first.
        setTimeout(() => window.scrollTo(0, y), 0);
      }
    } else {
      // For PUSH/REPLACE navigations, scroll to the top of the new page.
      window.scrollTo(0, 0);

      // For accessibility, move focus to the main content area on new page loads.
      const target = document.querySelector('main');
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true }); // preventScroll keeps the view at the top.
        // Clean up the tabindex after focus.
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
    }

    // Update the previous location ref for the next navigation.
    prevLocation.current = location;
  }, [location, navType]);

  return null; // This component does not render anything.
};

export default ScrollController;