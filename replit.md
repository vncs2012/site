# Overview

This is a full-stack web application built with React/TypeScript frontend and Express.js backend. The project appears to be a cyberpunk-themed personal portfolio website showcasing a developer's work and skills. It features a modern tech stack with React for the frontend, Express for the backend API, and PostgreSQL with Drizzle ORM for data persistence. The application includes a complete UI component library built with Radix UI and styled with Tailwind CSS in a futuristic cyberpunk aesthetic.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/build tooling
- **Styling**: Tailwind CSS with custom cyberpunk theme variables and shadcn/ui component library
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in custom styled components
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Custom cyberpunk theme with neon colors, custom fonts (Orbitron, Rajdhani), and futuristic styling

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage Layer**: Abstracted storage interface with both in-memory and database implementations
- **Development**: Hot module replacement and middleware for development experience
- **API Structure**: RESTful API with /api prefix for all backend routes

## Build System
- **Frontend Build**: Vite with React plugin for fast development and optimized production builds
- **Backend Build**: esbuild for server-side bundling with ES modules
- **Development**: Concurrent development with Vite dev server and tsx for backend hot reloading
- **Database Migrations**: Drizzle Kit for schema management and migrations

## Authentication & User Management
- **User Schema**: Basic user model with username/password fields and UUID primary keys
- **Storage Interface**: Extensible CRUD operations for user management
- **Session Management**: Express session handling with PostgreSQL session store (connect-pg-simple)

# External Dependencies

## Core Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod validation
- **UI Library**: Comprehensive Radix UI component collection for accessibility
- **Styling**: Tailwind CSS with PostCSS for processing
- **State Management**: TanStack React Query for efficient server state
- **Date Handling**: date-fns for date manipulation and formatting

## Backend Dependencies
- **Database**: Neon serverless PostgreSQL with Drizzle ORM
- **Server**: Express.js with TypeScript support
- **Session Storage**: connect-pg-simple for PostgreSQL session management
- **Development Tools**: tsx for TypeScript execution, Vite for frontend tooling

## Development & Build Tools
- **TypeScript**: Full TypeScript support across frontend and backend
- **Build Tools**: Vite for frontend, esbuild for backend bundling
- **Database Tools**: Drizzle Kit for migrations and schema management
- **Replit Integration**: Custom Replit plugins for development environment

## UI Component Dependencies
- **Component Primitives**: Full suite of Radix UI components for complex interactions
- **Styling Utilities**: class-variance-authority for component variants, clsx for conditional classes
- **Special Components**: cmdk for command palette, embla-carousel for carousels
- **Icons**: Lucide React for consistent iconography