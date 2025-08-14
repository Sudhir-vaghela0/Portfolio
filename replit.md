# Overview

This is a full-stack web application built with React and Express that serves as a developer portfolio website. The application showcases development skills and experience, particularly in SharePoint, full-stack development, and enterprise solutions. It features a modern responsive design built with React, TypeScript, and Tailwind CSS on the frontend, with an Express.js backend using PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript** and follows a component-based architecture:

- **UI Framework**: Uses shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation through @hookform/resolvers
- **Build System**: Vite with custom configuration for development and production builds

The application uses a modern folder structure with components organized in `/client/src/` with separate directories for UI components, pages, hooks, and utilities.

## Backend Architecture
The backend uses **Express.js** with **TypeScript** in a RESTful API pattern:

- **Runtime**: Node.js with ESM modules
- **Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **Database Layer**: Drizzle ORM with PostgreSQL, using Neon Database as the provider
- **Storage Pattern**: Abstracted storage interface with both memory-based and database implementations
- **Build Process**: esbuild for production bundling with external package handling

The server implements a clean separation between routes, storage logic, and database operations.

## Database Design
Uses **PostgreSQL** with **Drizzle ORM** for type-safe database operations:

- **Schema Definition**: Centralized in `/shared/schema.ts` using Drizzle's PostgreSQL schema builder
- **Migrations**: Managed through drizzle-kit with configuration in `drizzle.config.ts`
- **Type Safety**: Full TypeScript integration with inferred types from schema definitions
- **Validation**: Zod schemas generated from Drizzle schemas for runtime validation

Current schema includes a users table with UUID primary keys, unique username constraints, and password fields.

## Development Environment
The application is configured for development in Replit with:

- **Hot Module Replacement**: Vite dev server with React Fast Refresh
- **Development Tools**: Runtime error overlay and cartographer plugin for Replit integration
- **Type Checking**: Strict TypeScript configuration with path mapping for clean imports
- **Database**: Environment-based DATABASE_URL configuration for Neon PostgreSQL

## Design System
Implements a comprehensive design system using:

- **Component Library**: shadcn/ui with Radix UI primitives for 40+ reusable components
- **Typography**: Inter font family with multiple weights
- **Color System**: CSS custom properties with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Icons**: Lucide React icons with additional React Icons for technology logos

The design follows the "New York" style variant of shadcn/ui with rounded corners and modern aesthetics.

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL-compatible serverless database with connection pooling
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect support

## UI and Styling
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Feather-inspired icon library
- **React Icons**: Popular icon library including technology-specific icons

## Development Tools
- **Vite**: Fast build tool with React plugin and HMR
- **TypeScript**: Static type checking with strict configuration
- **esbuild**: Fast JavaScript bundler for production builds

## Frontend Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Performance-focused form library
- **Zod**: TypeScript-first schema validation
- **Wouter**: Lightweight routing library
- **date-fns**: Modern JavaScript date utility library

## Backend Libraries
- **Express.js**: Web application framework for Node.js
- **connect-pg-simple**: PostgreSQL session store for Express
- **nanoid**: URL-safe unique string ID generator

## Development Environment
- **Replit Integrations**: Custom Vite plugins for development experience
- **PostCSS**: CSS processing with Tailwind and Autoprefixer