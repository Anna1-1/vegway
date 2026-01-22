# VegWay - Plant-Based Living Blog

Welcome to the VegWay project! This is a modern, responsive blog website dedicated to vegan and plant-based living, nutrition, fitness, and longevity. This README provides a comprehensive guide to understanding, running, and editing the project.

## 🌱 About VegWay

VegWay is a lifestyle blog designed to help people live longer, healthier, and more compassionate lives through plant-based nutrition, wellness, and sustainable living. The site is built to be fresh, vibrant, and inspiring, reflecting health and growth.

## 🚀 Tech Stack & Tools

This project was built using a modern, frontend-focused stack, prioritizing performance, developer experience, and design.

- **Core Language**: JavaScript (ES6+)
- **Framework**: [React](https://react.dev/) `18.2.0` - A library for building user interfaces.
- **Build Tool**: [Vite](https://vitejs.dev/) `4.4.5` - A next-generation frontend tooling that provides a fast development server and optimized builds.
- **Styling**: [TailwindCSS](https://tailwindcss.com/) `3.3.3` - A utility-first CSS framework for rapid UI development.
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) - A collection of beautifully designed, accessible, and customizable components built on top of [Radix UI](https://www.radix-ui.com/) primitives.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) `10.16.4` - A production-ready motion library for React.
- **Routing**: [React Router](https://reactrouter.com/) `6.16.0` - For declarative routing in the React application.
- **Icons**: [Lucide React](https://lucide.dev/) `0.292.0` - A beautiful and consistent icon toolkit.
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Poppins) - For clean, modern typography.
- **Code Linting**: [ESLint](https://eslint.org/) with `eslint-config-react-app` for maintaining code quality.

## 📁 Project Structure Explained

The project follows a standard React application structure, organized for clarity and maintainability.

```
vegway-blog/
├── public/              # Static assets (images, favicon).
├── src/
│   ├── components/      # Reusable React components.
│   │   ├── layout/      # Major layout components like Header.jsx and Footer.jsx.
│   │   ├── ui/          # Core UI elements from shadcn/ui (e.g., button.jsx, toaster.jsx).
│   │   └── ScrollController.jsx # Handles application-wide scroll behavior.
│   ├── config/          # Project-wide configuration files.
│   │   └── featureFlags.js # Single source of truth for feature visibility toggles.
│   ├── data/            # Static data files that act as a mock database.
│   │   ├── recipes.js
│   │   ├── blogPosts.js
│   │   └── ...
│   ├── pages/           # Components that represent entire pages, mapped to routes.
│   │   ├── Home.jsx
│   │   └── HoldingPage.jsx # The maintenance mode page.
│   │   └── ...
│   ├── lib/             # Utility functions.
│   ├── App.jsx          # The main application component where routing is defined.
│   ├── main.jsx         # The entry point of the React application.
│   └── index.css        # Global styles and Tailwind directives.
├── .eslintrc.cjs        # ESLint configuration file.
├── index.html           # The main HTML file where the React app is mounted.
├── package.json         # Project metadata, dependencies, and scripts.
├── postcss.config.js    # Configuration for PostCSS.
├── tailwind.config.js   # Configuration file for TailwindCSS.
└── vite.config.js       # Configuration file for Vite.
```

## 🎨 How It Works: Implementation Details

- **Routing**: `src/App.jsx` uses `react-router-dom` to define routes for each page. It also contains the logic to enable the Holding Page.
- **Styling & Theming**: `src/index.css` and `tailwind.config.js` control the visual theme. Dark mode is managed in `src/App.jsx`.
- **Data Management**: Content is stored in `src/data/`. For a real application, this would be replaced with an API call to a headless CMS.
- **Feature Flags**: Feature visibility is controlled by a single file: `src/config/featureFlags.js`. By changing a value from `true` to `false`, you can hide all UI elements related to that feature across the site.

## 📜 Scroll Behavior & Navigation

The site uses a custom scroll controller to provide an enhanced and predictable user experience.

### Definitions
- **Scroll Restoration**: The browser's ability to restore the user's scroll position when they navigate using the Back/Forward buttons. We let the browser handle this by default.
- **Scroll-to-Top on Route Change**: When a user clicks a link to navigate to a new page, the site automatically scrolls to the top.
- **Preserve Scroll Position**: When navigating from a list page (like Recipes or Nutrition) to a detail page and then returning, the user is brought back to their previous position on the list.

### How It Works
- **Location**: The logic is contained in `src/components/ScrollController.jsx`.
- **Mechanism**: This component uses React Router's `useLocation` and `useNavigationType` hooks to determine how to handle scrolling for each navigation event.
- **Extending**: To add another list page to the "Preserve Scroll Position" behavior (e.g., a future `/shop` page), simply add its path to the `listPaths` array inside `ScrollController.jsx`.

## 🚩 Feature Switches

This project includes a simple feature switch system to control the visibility of certain features. This is useful for testing new features or for a phased rollout.

### Where to Find Feature Switches
The single source of truth for all feature flags is located at:
`src/config/featureFlags.js`

### Current Feature Switches
- `about`: Controls visibility of the "About" feature.
- `contact`: Controls visibility of the "Contact" feature.
- `newsletter`: Controls visibility of the "Newsletter" feature.
- `holdingPage`: Enables a site-wide maintenance mode page.

## 🛠️ Holding Page / Maintenance Mode

This feature allows you to display a site-wide holding page, which is useful for maintenance or before a big launch.

### Purpose
When enabled, the holding page redirects all traffic to a single, beautifully designed page, preventing access to the rest of the site while still allowing the dark mode toggle to function.

### How to Toggle
1.  Open `src/config/featureFlags.js`.
2.  Set the `holdingPage` value to `true` to enable maintenance mode, or `false` to disable it.
    ```javascript
    // Maintenance mode is ON
    export const featureFlags = {
      holdingPage: true,
      // ... other flags
    };
    ```

### How It Works
- **Routing**: The logic in `src/App.jsx` checks the `holdingPage` flag. If it's `true`, it renders a special set of routes that direct all paths to the `/please-hold` page. Otherwise, it renders the normal site.
- **Customization**: To edit the holding page's content (message, image, etc.), modify the `src/pages/HoldingPage.jsx` component. The theme toggle is passed as a prop to ensure it works correctly.

### Test Checklist
1.  Set `holdingPage` to `true`.
2.  Try to access any page (e.g., `/`, `/recipes`). You should be redirected to `/please-hold`.
3.  Verify the holding page looks correct and the dark mode toggle works.
4.  Set `holdingPage` to `false`.
5.  Verify the full site is accessible again and `/please-hold` is no longer reachable.

## 🛠️ How to Run the Project

1.  **Install Dependencies**: `npm install`
2.  **Start the Development Server**: `npm run dev`
3.  **Build for Production**: `npm run build`

## ✏️ How to Edit and Customize

- **Content**: Edit files in `src/data/`.
- **Styles**: Edit `tailwind.config.js` and component files.

## 🔮 Future Extensibility

- **Headless CMS**: Replace static data with API calls.
- **Database Integration**: Use a service like Supabase for user features.
- **Search Functionality**: Implement a site-wide search.

---

Made with 💚 for a healthier planet.