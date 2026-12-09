# Lelisa's Portfolio Website

A modern, responsive, and animated personal portfolio website built with React and TypeScript. This project showcases my development skills, technical knowledge, selected projects, and contact information through a visually engaging user interface.
<p align="center">
  <a href="YOUR_LIVE_PORTFOLIO_URL">
    <img
      src="./portfolio-preview.png"
      alt="Lelisa Temesgen Portfolio Website"
      width="100%"
    />
  </a>
</p>

<p align="center">
  <a href="[YOUR_LIVE_PORTFOLIO_URL](https://vercel.com/laloo-td/portfolio)">
    🌐 Visit My Live Portfolio
  </a>
</p>
## Overview

This portfolio is designed to present my work as a Full-Stack Web Developer. It features a modern design system with animated elements, interactive project cards, responsive layouts, and carefully designed sections.

The website provides visitors with an overview of my background, technical skills, projects, and ways to connect with me.

## Features

- **Hero Section:** Personal introduction with animated text, profile image, and interactive elements.
- **About Me:** Developer introduction, background, and professional interests.
- **Skills & Technologies:** Organized display of technical skills and development tools.
- **Projects Showcase:** Reusable project cards supporting descriptions, technology badges, GitHub links, and optional live demos.
- **Contact Section:** Contact information, social media links, and message form.
- **Responsive Design:** Layouts optimized for desktop, tablet, and mobile devices.
- **Animations:** Smooth transitions, scroll animations, and interactive hover effects.
- **Modern UI:** Gradient backgrounds, glassmorphism, glowing accents, and custom visual styling.

## Technology Stack

The project uses the following technologies (verify against the actual dependencies in `package.json`):

- React
- TypeScript
- JavaScript
- Vite
- Tailwind CSS
- CSS
- Framer Motion
- Lucide React / React Icons

## Project Structure

```text
portfolio/
├── public/
│   ├── images/
│   └── projects/
├── src/
│   ├── assets/
│   ├── components/
│   ├── sections/
│   ├── data/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

*The structure is illustrative. Update it to match the actual project folders.*

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Lelisa19/YOUR-PORTFOLIO-REPOSITORY.git
```

**2. Navigate to the project directory**

```bash
cd YOUR-PORTFOLIO-REPOSITORY
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit `http://localhost:5173` in your browser.

## Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Customization

You can customize the portfolio by updating:

- **Personal information:** Modify the relevant section components.
- **Profile image:** Replace the image in the `public` directory while preserving the referenced filename or updating its path.
- **Projects:** Add or update project objects in the project data file.
- **Skills:** Update the skills and technology information.
- **Social links:** Update the profile URLs in the Contact and Footer components.
- **Colors and styling:** Modify the relevant CSS or Tailwind styles.

### Adding a New Project

The Projects section uses reusable project cards. To add another project, add a new object to the existing project data array with its title, description, image, technologies, GitHub URL, and optional live demo URL.

The same card design will automatically be reused.

## Deployment

This project can be deployed using services such as:

- Vercel
- Netlify
- GitHub Pages

For Vite deployment instructions, see the [Vite documentation](https://vite.dev/guide/static-deploy.html).

## Author

**Lelisa Temesgen**

Full-Stack Web Developer

- GitHub: [@Lelisa19](https://github.com/Lelisa19)
- Email: lalootam@gmail.com
- Location: Dire Dawa, Ethiopia

## License

This project is intended to showcase my personal development work. Contact me before reusing substantial portions of the design or source code.

---

<p align="center">
  Built with React, TypeScript, and creativity.
  <br/>
  <strong>Learning • Building • Improving</strong>
</p>
