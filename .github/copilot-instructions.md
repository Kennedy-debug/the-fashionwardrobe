# .github/copilot-instructions.md

## Project Overview
This is an online shop web project with multiple product pages (e.g., Home, Women, Men, Accessories, Footwear, Trending) built using HTML, CSS, and JavaScript. The backend is Node.js (see `backend/`). The frontend features animated cards, carousels, testimonials, and interactive UI elements. Responsive design and modern UI patterns (flexbox, grid, gradients, glassmorphism) are used throughout.

## Architecture & File Structure
- **Frontend:** HTML files for each product/category page, shared CSS (`styles.css`, `shopgallery.css`), and JS (`script.js`, `shopgallry.js`).
- **Backend:** Node.js server (`backend/server.js`), package config (`backend/package.json`).
- **Assets:** Images organized by category in `images folder/`.
- **New Pages:** `men.html`, `accessories.html`, `footwear.html`, `trending.html` follow the layout and style of `trial.html` (home page).

## Coding Conventions
- **HTML:** Use semantic tags, modular sections (hero, carousel, trending, testimonials, etc.), and consistent class naming.
- **CSS:** Prefer flexbox/grid for layout, use gradients and glassmorphism for modern look, keep styles modular and reusable.
- **JavaScript:** Modular functions for UI features (carousel, animated cards, testimonials, lazy loading, modals, accordions). Use event listeners and IntersectionObserver for interactivity and performance.
- **Responsive Design:** Ensure all pages and features work on mobile and desktop. Test with different screen sizes.
- **Accessibility:** Use alt text for images, ARIA attributes for interactive elements, and keyboard navigation where possible.

## Workflows
- **Feature Placement:** All new features (animated cards, testimonials, etc.) should be added below the trending section, preserving hero/carousel arrangement.
- **Page Alignment:** When creating new pages, replicate the structure and style of `trial.html`. Update text, images, and links as needed for each category.
- **Navigation:** Keep header navigation consistent across all pages. Highlight active page. Ensure links work and are accessible.
- **Bug Fixes:** For carousel/hero alignment, animated effects, and interactive features, update relevant JS/CSS modules. Test changes in browser and VS Code.
- **Direct File Manipulation:** Make changes directly to HTML/CSS/JS files. Confirm edits and validate in browser.

## Integration Points
- **VS Code Extensions:** Enable file editing, auto-save, and formatting extensions. Allow AI agents to manipulate code directly.
- **Backend Integration:** Connect frontend forms and actions to backend endpoints in `backend/server.js` as needed.
- **Image Assets:** Reference images using relative paths. Organize new assets in appropriate category folders.

## AI Agent Guidelines
- **Edits:** Make direct file changes, not just code snippets. Confirm changes and validate for errors.
- **Features:** Implement advanced, animated, and interactive UI features with minimal changes to existing HTML structure.
- **Documentation:** Update this file with new conventions, workflows, or integration points as the project evolves.
- **Troubleshooting:** Diagnose and fix bugs in carousel, hero alignment, and interactive features. Provide readable, maintainable code.

## Contact & Feedback
For unclear or incomplete sections, request feedback and iterate. Document new workflows and conventions as needed.
