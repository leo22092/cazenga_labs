# Cazenga Labs - Corporate Website

A modern, fast, and fully responsive static corporate website built for Cazenga Labs, a pharmaceutical company focused on delivering high-quality healthcare solutions. 

The architecture of this site is specifically designed to separate design logic from data. This allows non-technical users to quickly update job listings, addresses, and product catalogs without needing to understand or edit HTML/CSS.

## 🚀 Features

- **Centralized Data Management (`site-data.js`)**: All dynamic content—including contact details, corporate addresses, the "About Us" text, job postings, and the product catalog—is centrally located in one JavaScript file. Editing this file updates the site universally.
- **Dynamic Content Injection**: `main.js` automatically fetches the correct data from `site-data.js` and injects it into the respective HTML components across all pages.
- **Premium UI / UX**: Employs Google's *Inter* typography, a trustworthy medical color palette (Blues & Teals), modern CSS styling, hover micro-animations, and responsive expandable product tiles.
- **Integrated Contact Form**: Direct-to-email contact form powered by Formsubmit, ensuring secure communication directly to the HR department without requiring a complex backend.
- **Zero-Friction Careers**: Dynamic job boards that seamlessly redirect prospective candidates to the company's official LinkedIn page for streamlined applications.

## 📁 Project Structure

```text
Cazenga_labs_2026_March/
├── index.html           # Landing page with hero banner & feature highlights
├── about.html           # Company history, Mission, Vision, and Corporate constraints
├── business.html        # Our Business page featuring an expandable product catalog
├── careers.html         # Dynamic career board showcasing open positions
├── contact.html         # Contact portal with Formsubmit integration
│
├── css/                 
│   ├── style.css        # Global CSS (variables, typography, headers, footers, components)
│   ├── index.css        # Specific styles for the Home page
│   ├── about.css        # Specific styles for the About page
│   ├── business.css     # Specific styles for the Product Catalog page
│   ├── career.css       # Specific styles for the Careers page
│   └── contact.css      # Specific styles for the Contact and Form page
│
├── js/                  
│   ├── site-data.js     # 📌 THE CONTENT HUB. Edit this file to update the site's text and data!
│   └── main.js          # Core JavaScript logic handling data injection and interactivity
│
└── images/              # Assets directory (Logos, SVGs, Hero backgrounds, etc.)
```

## 🛠️ How to Edit Content (For Non-Techies)

You do **not** need to touch the HTML files to change the text on the website!

1. Open `js/site-data.js` in any text editor (like VS Code, Notepad, or TextEdit).
2. Locate the section you want to change (e.g., `contact`, `addresses`, `companyTexts`, `products`, `jobs`).
3. Modify the text inside the quotation marks `" "`. 
4. Save the file.
5. Refresh your browser, and the entire website will automatically reflect your changes.

**Example: Adding a new Job Opening**
```javascript
// Inside js/site-data.js under the 'jobs' array:
{
    title: "Senior Pharmacist",
    department: "Medical Operations",
    location: "Kollam, Kerala",
    image: "images/job_new.png"
}
```

## 💻 Tech Stack

- **HTML5**: Semantic and accessible markup.
- **CSS3**: Vanilla CSS utilizing modern Custom Properties (Variables) and Flexbox/Grid layouts. No heavy frameworks (like Tailwind or Bootstrap) ensuring blazing fast load times.
- **JavaScript (ES6)**: Vanilla JS for DOM manipulation and data propagation without heavy dependencies like React or Vue.

## 🌐 Local Development & Serving

No complicated build steps (`npm install` or `build`) are required. Since this is a vanilla static site, you can view it by simply double-clicking `index.html`. 

However, for the best experience (and to avoid strict browser CORS policies), it is recommended to run a lightweight local server:

**Using Python:**
```bash
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

**Using Node.js / NPX:**
```bash
npx serve .
```

## 📬 Contact Form Initial Setup

The contact page uses `Formsubmit` to route messages. When you submit the form on `contact.html` for the very first time, Formsubmit will send an **Activation Email** to `hr@cazengalabs.in`. You must click the activation link in that email to authorize the form. After that, all future submissions will arrive silently in the inbox.
