# Coding Test AI Frontend

A modern React application built with TypeScript, Vite, and TailwindCSS. This application provides interfaces for managing companies and waste data with AI-powered features.

## Features

- **Company Management**: Create, read, update, and delete company records
- **Waste Management**: Track and manage waste data
- **AI Integration**: AI-powered record generation
- **Data Visualization**: Charts and analytics for data insights
- **Type Safety**: Full TypeScript support
- **State Management**: React Query for server state management

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS 4.x
- **UI Components**: Radix UI, Lucide React, Shadcn UI
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router 7
- **Charts**: Chart.js with react-chartjs-2
- **Development**: ESLint, TypeScript

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher (comes with Node.js)

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd coding-test-ai-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

The project uses environment variables for configuration. You need to create a `.env` file in the root directory.

#### Copy the example environment file:

```bash
cp .env.example .env
```

#### Configure the environment variables in `.env`:

```bash
# Application Environment (development | production)
VITE_APP_APP_ENV=development

# Backend API URL
VITE_APP_API_URL=http://localhost:8080
```

#### Environment Variables Explanation:

- **VITE_APP_APP_ENV**: Sets the application environment mode
  - `development`: For local development with debugging features
  - `production`: For production builds with optimizations

- **VITE_APP_API_URL**: The base URL for your backend API
  - For local development: `http://localhost:8080`
  - For production: Replace with your actual API endpoint

> **Note**: All environment variables in Vite must be prefixed with `VITE_APP_` to be accessible in the frontend code.

## Running the Project

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check for code quality issues:

```bash
npm run lint
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint for code quality checks |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (buttons, inputs, etc.)
│   ├── data-table/     # Data table components
│   └── alert/          # Alert components
├── features/           # Feature-based modules
│   ├── ai/            # AI-related functionality
│   ├── company/       # Company management
│   └── waste/         # Waste management
├── hooks/             # Custom React hooks
├── layouts/           # Layout components
├── lib/               # Utility libraries and configurations
├── pages/             # Page components
├── types/             # TypeScript type definitions
└── config/            # Configuration files
```

## API Integration

The application expects a backend API running on the URL specified in `VITE_APP_API_URL`. Make sure your backend server is running and accessible before starting the frontend application.

## Development Guidelines

### Environment Variables

- All environment variables must be prefixed with `VITE_APP_`
- Required variables are validated at runtime using Zod schemas
- Never commit sensitive information in `.env` files

### Code Style

- TypeScript is enforced throughout the project
- ESLint configuration includes React-specific rules
- Use Prettier for consistent code formatting (recommended)

### State Management

- Use React Query for server state management
- Local component state for UI-specific state
- Form state managed by React Hook Form

## Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**
   - Ensure variables are prefixed with `VITE_APP_`
   - Restart the development server after changing `.env`

2. **API Connection Issues**
   - Verify the backend server is running
   - Check the `VITE_APP_API_URL` configuration
   - Ensure CORS is properly configured on the backend

3. **Build Failures**
   - Run `npm run lint` to check for TypeScript errors
   - Ensure all dependencies are installed: `npm install`

4. **Hot Module Replacement Issues**
   - Some export changes may require a full page refresh
   - Check the browser console for HMR-related messages
