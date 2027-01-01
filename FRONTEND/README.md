# DeployMate Frontend

DeployMate is a frontend prototype for a DevOps monitoring and troubleshooting workspace. It brings deployment status, service health, and incident review into one responsive interface. The screens currently use sample data; backend services are not connected.

## Implemented features

- Responsive Home page with a mobile navigation menu, hero section, feature cards, and footer.
- Dashboard page with sample service health metrics and recent activity.
- Deployments page with sample deployment rows, search, status and environment filters, and pagination. Creating or opening deployment details shows a backend-coming-soon notice.
- AI Assistant page where sample incidents can fill the form and a local placeholder response is shown. It does not call an AI service.
- Login page with email and password fields and Google sign-in artwork. Authentication and account recovery are not connected.

## Technology

- React
- Vite
- Tailwind CSS
- React Router

## Project structure

```text
FRONTEND/
├── public/                 # Logo and sign-in image assets
├── src/
│   ├── assets/             # Frontend assets
│   ├── components/         # Navbar, Hero, FeatureCard, Footer
│   ├── pages/              # Home, Dashboard, Deployments, Assistant, Login
│   ├── App.jsx             # Routes and shared page layout
│   ├── App.css
│   ├── index.css           # Global and responsive styles
│   └── main.jsx            # React entry point
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm

## Install and run locally

Open a terminal in the `FRONTEND` directory, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Useful commands:

```bash
npm run build   # Create a production build in dist/
npm run lint    # Run Oxlint
npm run preview # Preview the production build locally
```

## Frontend routes

| Page | Path |
| --- | --- |
| Home | `/` |
| Dashboard | `/dashboard` |
| Deployments | `/deployments` |
| AI Assistant | `/ai-assistant` |
| Login | `/login` |
