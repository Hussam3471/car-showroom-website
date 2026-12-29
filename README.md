# Apex Motors — Car Dealership & Showroom Website

A sleek dark-theme responsive dealership website showcasing curated vehicle inventory, seasonal specials, animated dealership metrics, and a test-drive booking workflow.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Design-Responsive-d62839)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

**Live Demo:** [https://Hussam3471.github.io/car-showroom-website/](https://Hussam3471.github.io/car-showroom-website/) *(update `Hussam3471` after enabling GitHub Pages)*

## Screenshots

| Desktop (`1440×900`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Apex Motors desktop view](docs/screenshots/desktop.png) | ![Apex Motors mobile view](docs/screenshots/mobile.png) |

## Features

- **Dark Showroom Aesthetic:** High-contrast automotive theme pairing atmospheric section backdrops with glassmorphic cards and crimson accents.
- **Curated Inventory & Specials:** Responsive vehicle cards with optimized WebP cutouts, powertrain tags, and highlighted limited-time offers.
- **One-Click Vehicle Pre-Fill:** Clicking *Enquire* or *Reserve Now* on any model jumps straight to the booking section, selects that exact vehicle in the dropdown, and drafts an enquiry message.
- **Animated Dealership Metrics:** `IntersectionObserver`-driven count-up statistics (`450k+` clients, `12` awards, `500k+` cars sold, `45` showrooms) honoring `prefers-reduced-motion`.
- **Responsive Navigation & Scroll-Spy:** Fixed header with scroll blur, active section indicator, and accessible mobile hamburger menu.
- **Static-Friendly Test-Drive Form:** Client-side validation, automatic minimum date set to today, honeypot spam protection, instant inline demo confirmation, and [Formspree](https://formspree.io/) support.

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** Modern CSS3 (Custom Properties, Grid, Flexbox, backdrop filters, responsive breakpoints)
- **Interactivity:** Zero-dependency Vanilla JavaScript (`js/main.js`)
- **Typography & Icons:** Google Fonts (*Rajdhani* & *Inter*) + bundled Font Awesome 6 webfonts
- **Media:** Compressed WebP vehicle cutouts & optimized JPEG backdrops

## Local Preview

Serve the repository folder locally using any static web server:

```bash
# Python 3
python -m http.server 8080

# Or with Node.js
npx serve .
```

Then visit [http://localhost:8080](http://localhost:8080).

## Configuration

- **Live Test-Drive Submissions (Formspree):** In `index.html`, replace `YOUR_FORM_ID` in `action="https://formspree.io/f/YOUR_FORM_ID"` with your Formspree form ID. While the placeholder remains, the form validates inputs locally and confirms requests in demo mode.
- **Social Preview Metadata:** Replace `Hussam3471` in the `og:image` and `og:url` tags inside `index.html` after publishing.

## GitHub Pages Deployment

All links and assets use relative paths for one-click GitHub Pages hosting:

1. Push the `main` branch to GitHub.
2. Go to **Settings → Pages**.
3. Select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.

## Project Structure

```text
car-showroom-website/
├── css/
│   ├── all.css                # Bundled Font Awesome icons stylesheet
│   └── style.css              # Dark automotive theme & responsive layout
├── docs/
│   └── screenshots/
│       ├── desktop.png        # 1440×900 desktop capture
│       └── mobile.png         # 390×844 mobile capture
├── img/                       # Optimized WebP car cutouts, hero & section backdrops
├── js/
│   └── main.js                # Nav menu, scroll-spy, vehicle pre-fill, counters & form
├── webfonts/                  # Self-hosted Font Awesome woff2 files
├── index.html
├── LICENSE
└── README.md
```

## Roadmap

- Add interactive inventory filtering by body style, fuel type, and price range.
- Include a monthly financing estimator calculator in the Offers section.
- Add vehicle comparison modal for side-by-side specifications.

## License

This project is licensed under the [MIT License](LICENSE). All dealership branding, pricing, team profiles, and contact details are fictional demo content.

## Author

Hussam Orabi — [GitHub](https://github.com/Hussam3471) · [LinkedIn](https://www.linkedin.com/in/hussam-orabi-947a31197/)
