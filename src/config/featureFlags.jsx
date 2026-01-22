// src/config/featureFlags.js

/**
 * This file serves as the single source of truth for feature flags in the application.
 * To enable or disable a feature, simply change its value to `true` or `false`.
 *
 * This allows for easy control over the visibility of different sections of the site
 * without needing to change code in multiple places.
 *
 * How to add a new feature:
 * 1. Add a new key-value pair to the `featureFlags` object (e.g., `shop: false`).
 * 2. In the relevant components, import this object: `import { featureFlags } from '@/config/featureFlags';`
 * 3. Wrap the UI for the new feature in a conditional render: `{featureFlags.shop && <ShopComponent />}`
 */

export const featureFlags = {
  // SET TO `true` TO ENABLE SITE-WIDE MAINTENANCE MODE
  // When true, all routes redirect to the `/please-hold` page.
  // The main application is inaccessible until this is set back to `false`.
  holdingPage: false,
  
  // Controls all UI related to the "About" page.
  // Governs: Header links, Footer links, Home page "Learn More" button.
  about: false,

  // Controls all UI related to the "Contact" page.
  // Governs: Header links, Footer links.
  contact: false,

  // Controls all UI related to the Newsletter.
  // Governs: Header subscribe button, Footer links, Footer signup form, Home page CTA.
  newsletter: false,
};