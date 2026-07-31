import type { ReadmeTemplate } from "@/types/readme-generator";

export const README_GENERATOR_DEFAULT_TEMPLATE_ID = "blank-template";

export const README_TEMPLATES: ReadmeTemplate[] = [
  {
    id: "portfolio-project",
    name: "Portfolio Project",
    description: "A polished personal project README for portfolios and case studies.",
    content: `# Project Name

> A short, value-driven summary of what this project does.

## Features

- Clean and responsive UI
- Fast interactions
- Easy deployment

## Technologies

- Next.js
- TypeScript
- Tailwind CSS

## Installation

\`\`\`bash
git clone https://github.com/username/project-name.git
cd project-name
npm install
npm run dev
\`\`\`

## Usage

1. Start the app
2. Open the browser
3. Explore the experience

## License

MIT`,
  },
  {
    id: "frontend-project",
    name: "Frontend Project",
    description: "Great for UI-heavy apps, landing pages, and component libraries.",
    content: `# Frontend Project

## Overview

Build a modern frontend experience with reusable components and responsive layouts.

## Features

- Component-driven architecture
- Responsive design
- Accessible interactions

## Setup

\`\`\`bash
npm install
npm run dev
\`\`\`

## Folder Structure

\`\`\`
src/
  components/
  app/
  lib/
\`\`\`

## Contributing

- Fork the repository
- Create a feature branch
- Open a pull request`,
  },
  {
    id: "backend-project",
    name: "Backend Project",
    description: "A structured README for APIs, services, and backend systems.",
    content: `# Backend Project

## Overview

Reliable backend service with clear routes, validation, and deployment notes.

## Features

- REST API endpoints
- Authentication-ready structure
- Environment-based configuration

## API

| Method | Route | Description |
| --- | --- | --- |
| GET | /api/items | Fetch all items |
| POST | /api/items | Create an item |

## Environment Variables

\`\`\`env
PORT=3000
DATABASE_URL=your_database_url
\`\`\`

## Run

\`\`\`bash
npm run dev
\`\`\``,
  },
  {
    id: "mern-stack-project",
    name: "MERN Stack Project",
    description: "A full-stack README with client, server, and deployment sections.",
    content: `# MERN Stack Project

## Overview

A full-stack application built with MongoDB, Express, React, and Node.js.

## Features

- Full-stack architecture
- Realtime-ready workflow
- Scalable project structure

## Tech Stack

- MongoDB
- Express
- React
- Node.js

## Installation

\`\`\`bash
git clone https://github.com/username/mern-project.git
cd mern-project
npm install
\`\`\`

## Demo

- Frontend: http://localhost:3000
- Backend: http://localhost:5000`,
  },
  {
    id: "nextjs-project",
    name: "Next.js Project",
    description: "Ideal for App Router projects, dashboards, and production apps.",
    content: `# Next.js Project

## Overview

This project is built with Next.js App Router and TypeScript.

## Features

- Server and client components
- Route handlers
- Responsive UI

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Deployment

Deploy to your preferred hosting provider and configure environment variables.

## License

Apache-2.0`,
  },
  {
    id: "open-source-project",
    name: "Open Source Project",
    description: "A friendly README layout for community-driven repositories.",
    content: `# Open Source Project

## Why this project exists

This repository solves a practical problem with a simple, open workflow.

## Features

- Clear contribution guide
- Issue and pull request workflow
- Minimal setup

## Contributing

1. Read the code of conduct
2. Open an issue
3. Submit a pull request

## Code of Conduct

Be respectful and constructive.`,
  },
  {
    id: "package-library",
    name: "Package Library",
    description: "Useful for published packages, SDKs, utilities, and modules.",
    content: `# Package Library

## Installation

\`\`\`bash
npm install package-name
\`\`\`

## Usage

\`\`\`ts
import { createClient } from 'package-name';

const client = createClient({ apiKey: 'demo' });
\`\`\`

## API Reference

- \`createClient(options)\`
- \`client.connect()\`
- \`client.disconnect()\`

## Versioning

Follow semantic versioning.`,
  },
  {
    id: "blank-template",
    name: "Blank Template",
    description: "Start from scratch with the standard README structure.",
    content: `# Project Name

## Overview

## Features

## Technologies

## Installation

## Usage

## Environment Variables

## Deployment

## License`,
  },
];

export const README_QUICK_SNIPPETS = [
  {
    id: "snippet-heading",
    name: "Heading Block",
    value: "\n## Section Title\n\nWrite your section summary here.\n",
  },
  {
    id: "snippet-task-list",
    name: "Task List",
    value: "\n- [x] Done item\n- [ ] Pending item\n",
  },
  {
    id: "snippet-table",
    name: "Table",
    value: "\n| Column 1 | Column 2 |\n| --- | --- |\n| Value A | Value B |\n",
  },
  {
    id: "snippet-code",
    name: "Code Block",
    value: "\n```ts\nconst message = 'Hello README';\nconsole.info(message);\n```\n",
  },
  {
    id: "snippet-image",
    name: "Image",
    value: "\n![Alt text](https://placehold.co/1200x600/png)\n",
  },
  {
    id: "snippet-link",
    name: "Link",
    value: "\n[Visit the docs](https://example.com)\n",
  },
] as const;
