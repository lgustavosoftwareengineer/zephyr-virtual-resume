# Virtual Resume

Virtual resume application built with React, TypeScript, and Tailwind CSS, deployed with Zephyr Cloud.

> **Note:** This project uses Zephyr Cloud for deployment

## Live Demo

🌐 **Deployed Application**: [https://t-web-latest-luiz-gustavo-zephyr-virtual-resume-zephy-b6726f-ze.zephyrcloud.app/](https://t-web-latest-luiz-gustavo-zephyr-virtual-resume-zephy-b6726f-ze.zephyrcloud.app/)

## Project Structure

- **zephyr_virtual_resume**: Main application containing all components (port 3000)
  - `src/components/LinkedInSection.tsx` - LinkedIn profile section
  - `src/components/GitHubSection.tsx` - GitHub profile section

## How to Run

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start the development server

```bash
pnpm dev
```

### 3. Access the application

Open your browser at `http://localhost:3000` to see the virtual resume.

## Features

- **LinkedIn Section**: Displays professional information from the LinkedIn profile
- **GitHub Section**: Displays information from the GitHub profile, including repositories, stars, and highlights

## Technologies

- React 18
- TypeScript
- Tailwind CSS v4
- Rsbuild
- Zephyr Cloud (for deployment)

## Deploying to Zephyr Cloud

This project is configured to deploy to Zephyr Cloud. Follow these steps to deploy:

### Prerequisites

1. **Zephyr Cloud Account**: Make sure you have a Zephyr Cloud account and are logged in
2. **Browser Extension**: Install the Zephyr Cloud browser extension (required for authentication)
3. **Git Repository**: Your project should be in a Git repository (preferably pushed to GitHub)

### Installation

Install dependencies (Zephyr plugin is included):

```bash
pnpm install
```

### Deployment Steps

1. **Build and Deploy**:
   ```bash
   pnpm build
   # Zephyr will prompt you to log in on first build
   # Zephyr will create an environment automatically
   # Zephyr will deploy and provide the final URL
   ```

### Live Deployment

The application is currently deployed and accessible at:
- **Production URL**: [https://t-web-latest-luiz-gustavo-zephyr-virtual-resume-zephy-b6726f-ze.zephyrcloud.app/](https://t-web-latest-luiz-gustavo-zephyr-virtual-resume-zephy-b6726f-ze.zephyrcloud.app/)

### Important Notes

- **First Build**: The first time you build with Zephyr, it will prompt you to log in via the Zephyr website
- **Authentication**: Make sure you're logged into Zephyr Cloud (check with browser extension)
- **Zephyr Configuration**: The Zephyr plugin is configured in `rsbuild.config.ts`

For more details, see the [Zephyr Cloud Rsbuild documentation](https://docs.zephyr-cloud.io/integrations/react-rsbuild).

## Project Configuration

### Zephyr Plugin Configuration

The Zephyr plugin is configured in `rsbuild.config.ts`:

```typescript
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { withZephyr } from 'zephyr-rsbuild-plugin';

export default defineConfig({
  plugins: [
    pluginReact(),
    withZephyr(),
  ],
});
```

### Notes

- The application runs on port 3000 in development
- All components are local - no remote dependencies needed
- Zephyr handles deployment and provides the production URL automatically
