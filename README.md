# WorkHub – Professional Business Website

## Overview
WorkHub is a clean, modern, responsive website template for a professional business or service.  
It features:

- **Dark mode** as the default theme with a light‑mode toggle (saved in `localStorage`).  
- Mobile‑first responsive layout using CSS Grid & Flexbox.  
- Smooth CSS animations and transitions for a polished feel.  
- Semantic HTML5 structure for accessibility and SEO.  
- Simple client‑side contact‑form validation with a simulated submission.  
- No external dependencies – pure HTML, CSS and vanilla JavaScript.

## Features
| Feature | Description |
|---------|-------------|
| Dark / Light Theme | Toggle button in the header, persists across visits. |
| Responsive Design | Works on mobile, tablet, and desktop screens. |
| Animations | Fade‑in hero, hover effects on cards and navigation. |
| Accessible Forms | Proper labels, `aria-live` status messages, and validation. |
| SEO‑Friendly | Semantic tags (`header`, `nav`, `section`, `footer`). |
| Easy Customisation | All colours are CSS custom properties; change them in `styles.css`. |

## Project Structure
```
/ (root)
│
├─ index.html       # Main page markup
├─ styles.css       # All styling, dark theme default
├─ script.js        # Theme toggle, form handling, footer year
└─ README.md        # This documentation
```

## Getting Started

1. **Clone / download** the repository.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. No build step or server required – everything runs client‑side.

### Customising the Site
- **Colors & fonts** – edit the CSS variables at the top of `styles.css`.
- **Content** – replace the placeholder text in `index.html` with your own copy.
- **Logo** – change the text inside `<h1 class="logo">` or replace it with an `<img>` tag.

## Development Notes
- The site uses `prefers-color-scheme` to detect the user's OS theme on first load.
- Theme preference is stored in `localStorage` under the key `theme`.
- Form submission is simulated with a `setTimeout`; replace the logic with an actual API call if needed.
- All animations are CSS‑based for performance; JavaScript only handles theme toggling and form feedback.

## License
This template is free to use for personal or commercial projects. No attribution required.