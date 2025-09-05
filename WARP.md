# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Nuxt.js 4 application configured as a minimal starter project. The project uses Bun as the package manager and includes several Nuxt modules for enhanced functionality.

## Essential Development Commands

### Package Management
```bash
# Install dependencies (project uses Bun)
bun install
```

### Development Server
```bash
# Start development server (http://localhost:3000)
bun run dev
```

### Build and Production
```bash
# Build for production
bun run build

# Preview production build locally
bun run preview

# Generate static site (if needed)
bun run generate
```

### Code Quality
```bash
# Run ESLint (using @nuxt/eslint module)
npx eslint .

# Auto-fix ESLint issues
npx eslint . --fix
```

## Project Architecture

### Core Structure
- **`app/app.vue`**: Root application component with minimal setup using NuxtWelcome
- **`nuxt.config.ts`**: Main configuration file defining modules and settings
- **`public/`**: Static assets (favicon, robots.txt)

### Nuxt Modules Configuration
The project includes these key modules:
- **`@nuxt/content`**: Content management and markdown processing
- **`@nuxt/eslint`**: ESLint integration for code quality
- **`@nuxt/fonts`**: Font optimization and management
- **`@nuxt/icon`**: Icon system integration

### Development Patterns
- Uses Nuxt 4 with Vue 3.5+ and modern TypeScript setup
- ESLint configuration extends from `.nuxt/eslint.config.mjs`
- TypeScript configuration uses project references for optimal performance
- Compatibility date set to 2025-07-15 for stable feature set

### Key Files to Understand
- **`nuxt.config.ts`**: Central configuration - modify here to add modules, plugins, or build settings
- **`app/app.vue`**: Entry point for customizing the root application layout
- **`package.json`**: Dependencies and scripts - currently minimal but may expand
- **`tsconfig.json`**: TypeScript project references setup for Nuxt's internal structure

## MCP Servers

When working with this project, make use of available MCP (Model Context Protocol) servers for enhanced development experience:

### Recommended MCP Servers
- **Nuxt MCP Server**: Use if available for Nuxt-specific context and assistance
- **TypeScript MCP Server**: Use if available for TypeScript language support and IntelliSense

### Documentation
- **Always reference the latest official Nuxt v4 documentation**: https://nuxt.com/docs
- Nuxt 4 introduces breaking changes from v3, so ensure you're using v4-specific examples and patterns
- Check the migration guide when upgrading or referencing older examples

## Development Notes

- This appears to be a fresh Nuxt project with minimal customization
- No custom pages, components, or layouts are currently defined
- The project structure suggests it's ready for expansion into a full application
- Bun is the preferred package manager based on the lock file presence
- When adding new features, follow Nuxt 4 conventions and patterns from the official documentation
