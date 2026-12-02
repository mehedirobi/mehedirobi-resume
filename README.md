# Mehedi Robi — Resume

A clean, modern, and responsive personal resume built with React.js and Vite. The project presents a professional summary, technical skills, projects, education, languages, and contact information in a structured, recruiter-friendly format.

## Features

* Fully responsive design for mobile, tablet, and desktop
* Clean and modern resume layout
* Component-based React architecture
* Print-friendly and PDF-ready layout
* Fast development and build performance with Vite
* Easy-to-maintain structured sections
* Direct links to portfolio, GitHub, LinkedIn, and project demos
* Optimized spacing and typography for professional presentation

## Exporting to PDF

Use the browser's **Print** command (`Ctrl+P` or `Cmd+P`) and choose **Save as PDF**.
The resume uses native text and anchor elements so the saved PDF retains selectable
text and clickable links. The print stylesheet sets an A4 page with no browser-added
page margins.

## Tech Stack

* React.js
* Vite
* JavaScript (ES6+)
* Tailwind CSS
* HTML5
* CSS3

## Live Demo

[View Resume](https://mehedirobi-resume.netlify.app/)

## Project Structure

```text
src/
├── App.jsx
├── Resume.jsx
├── main.jsx
└── index.css

public/
└── favicon.svg
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mehedirobi/mehedirobi-resume.git
```

### 2. Navigate to the project directory

```bash
cd mehedi-robi-resume
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

### 5. Build for production

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

## Customization

Resume content can be easily updated from the React components.

You can modify:

* Personal information
* Professional summary
* Technical skills
* Projects
* Education
* Certifications
* Additional information
* Social and professional links

## Deployment

Netlify is configured in `netlify.toml`:

* Base directory: repository root
* Build command: `npm run build`
* Publish directory: `dist`

Connect the `mehedirobi/mehedirobi-resume` repository to Netlify, use `main` as the
production branch, and trigger a production deploy after pushing the latest workspace
changes. Confirm the deploy uses the latest commit; a successful build alone does not
update the public site until deployment completes.

## Author

**Mehedi Robi**

MERN Stack Developer

* Portfolio: [mehedirobi-portfolio.netlify.app](https://mehedirobi-portfolio.netlify.app/)
* GitHub: [github.com/mehedirobi](https://github.com/mehedirobi)
* LinkedIn: [linkedin.com/in/mehedirobii](https://www.linkedin.com/in/mehedirobii/)

## License

This project is created for personal portfolio and resume presentation purposes.
