# Overview

This is a full-stack school management application built with React, Express, and PostgreSQL. The application allows users to view existing schools and add new schools with image uploads. It features a modern UI built with shadcn/ui components and Tailwind CSS, with a clean separation between frontend and backend concerns.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built as a single-page application using React with TypeScript. Key architectural decisions include:

- **Component Library**: Uses shadcn/ui components for consistent, accessible UI elements
- **Styling**: Tailwind CSS with CSS custom properties for theming support
- **State Management**: React Query (@tanstack/react-query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **File Structure**: Clean separation with components in `/components`, pages in `/pages`, and utilities in `/lib`

## Backend Architecture

The backend is a REST API built with Express.js and TypeScript:

- **API Design**: RESTful endpoints for school operations (GET /api/schools, POST /api/schools, etc.)
- **File Uploads**: Multer middleware for handling image uploads with validation
- **Data Layer**: Storage abstraction with in-memory implementation for development
- **Error Handling**: Centralized error handling middleware
- **Request Logging**: Custom middleware for API request logging

## Database Schema

The application uses Drizzle ORM with PostgreSQL for data persistence:

- **Schools Table**: Stores school information including name, address, contact details, and image URLs
- **Users Table**: Basic user structure (prepared for future authentication)
- **Schema Validation**: Drizzle-Zod integration for runtime type safety

## Development Setup

- **Build System**: Vite for fast development and optimized production builds
- **Hot Reloading**: Development server with HMR support
- **TypeScript**: Full TypeScript support across frontend and backend
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, etc.)

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL database driver optimized for serverless environments
- **@radix-ui/***: Headless UI primitives for accessible components
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Database migration and schema management tools
- **multer**: File upload handling middleware
- **react-hook-form**: Form state management and validation
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library
- **tailwindcss**: Utility-first CSS framework
- **zod**: Runtime type validation and schema definition
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Icon library for React components