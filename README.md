# OSINT Lite (Static Edition)

This is a static, client-side OSINT tool designed to be hosted on platforms like GitHub Pages or embedded in Google Sites. It provides a collection of OSINT resources, a username format checker, and a password strength meter.

## Features

*   **OSINT Resource Directory:** A searchable and filterable list of OSINT tools and websites.
*   **Username Format Checker:** Validates usernames against common platform rules (Twitter, Instagram, LinkedIn, GitHub, Reddit).
*   **Password Strength Checker:** Provides a basic assessment of password strength.
*   **Curated Links:** A categorized list of useful OSINT links.

## Technology Stack

*   HTML
*   CSS
*   JavaScript

## Project Structure

```
osint-lite-static/
├── data/
│   ├── resources.json
│   └── username_rules.json
├── index.html
├── style.css
└── script.js
```

## Data Files

*   `data/resources.json`: Contains details about OSINT resources, including name, description, URL, and categories.
*   `data/username_rules.json`: Defines username constraints (length, allowed characters) for various platforms.

## How to Use

1.  Open `index.html` in your web browser to access the OSINT Lite tool.
2.  Use the different sections to:
    *   Search and filter OSINT resources.
    *   Check username formats for different platforms.
    *   Assess password strength.
    *   Browse curated OSINT links.

## Deployment

This project is designed for static hosting. You can deploy it to:

1.  **GitHub Pages:**
    *   Create a new repository on GitHub.
    *   Push the `osint-lite-static` directory contents to your repository.
    *   Enable GitHub Pages in your repository settings (usually under Settings -> Pages). Choose the `main` branch or a `docs/` folder as the source.
    *   Your site will be available at `https://<your-username>.github.io/<repository-name>/`.

2.  **Google Sites:**
    *   Host the project files on GitHub Pages or another static hosting service.
    *   In your Google Site, go to 'Insert' > 'By URL'.
    *   Paste the URL of your hosted GitHub Pages site.
    *   Adjust the iframe size as needed.

## Development Notes

*   All functionality is client-side JavaScript. No backend server is required.
*   Future enhancements could include adding more resources, platforms, or client-side tools.
