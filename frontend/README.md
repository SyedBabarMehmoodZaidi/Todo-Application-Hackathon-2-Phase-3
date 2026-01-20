# Professional Todo Web Application UI

A modern, responsive Todo application UI built with Next.js and Tailwind CSS.

## Features

- Professional, clean, and colorful design
- Fully responsive layout (desktop, tablet, mobile)
- Interactive Todo dashboard with task management
- Modern UI components with smooth transitions
- Accessibility-focused design

## Tech Stack

- Next.js 16+ with App Router
- React 18+
- TypeScript
- Tailwind CSS 3.x
- Headless UI

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with Tailwind styling
│   ├── page.tsx            # Home page with all sections
│   ├── globals.css         # Global styles and Tailwind directives
│   ├── components/         # Reusable UI components
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── Features/
│   │   ├── TodoDashboard/
│   │   └── Footer/
│   └── ui/                 # Shared UI primitives
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Input.tsx
├── public/                 # Static assets
├── styles/                 # Global styles
└── README.md               # This file
```

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)