# HealthConnect Project Setup Guide

## Overview
This project contains both a web application (React + Vite) and a mobile application (React Native + Expo) in a monorepo structure.

## Project Structure
```
HealthApp/
├── client/           # Web application (React + Vite)
├── mobile/           # Mobile application (React Native + Expo)
├── server/           # Backend server
├── shared/           # Shared code between projects
└── netlify/          # Serverless functions
```

## Fixed Issues

### 1. Path Mapping Conflicts
- **Issue**: Mobile app used `@/*` pointing to `./src/*` while web app used `@/*` pointing to `./client/*`
- **Fix**: Updated TypeScript configurations to use distinct path mappings:
  - Web: `@/*` → `./client/*`
  - Mobile: `@/*` → `./src/*`, `@mobile/*` → `./src/*`
  - Shared: `@shared/*` → `./shared/*`

### 2. TypeScript Configuration
- **Issue**: Different TypeScript configurations between projects
- **Fix**: 
  - Enabled strict mode in main project
  - Added mobile project to main TypeScript include paths
  - Updated path mappings for consistency

### 3. Build Configuration
- **Issue**: Vite configurations didn't include mobile project paths
- **Fix**: Updated both `vite.config.ts` and `vite.config.server.ts` to include mobile paths

### 4. Shared Configuration
- **Issue**: No centralized configuration between projects
- **Fix**: Created `shared/config.ts` with:
  - App configuration
  - API endpoints
  - Error messages
  - Feature flags

## Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI (for mobile development)

### Setup Commands
```bash
# Install all dependencies for both projects
npm run install:all

# Or install individually:
npm install
cd mobile && npm install
```

## Development

### Running Both Projects
```bash
# Run both web and mobile development servers
npm run dev:all

# Run individually:
npm run dev          # Web app
npm run dev:mobile   # Mobile app
```

### Type Checking
```bash
# Check types for both projects
npm run typecheck:all

# Check individually:
npm run typecheck        # Web app
npm run typecheck:mobile # Mobile app
```

### Building
```bash
# Build both projects
npm run build:all

# Build individually:
npm run build        # Web app
npm run build:mobile # Mobile app
```

### Testing
```bash
# Test both projects
npm run test:all

# Test individually:
npm run test         # Web app
npm run test:mobile  # Mobile app
```

### Code Formatting
```bash
# Format both projects
npm run format.fix:all

# Format individually:
npm run format.fix        # Web app
npm run format.fix:mobile # Mobile app
```

## Configuration Files

### TypeScript Configurations
- `tsconfig.json` - Main project (includes mobile paths)
- `mobile/tsconfig.json` - Mobile project (includes shared paths)

### Vite Configurations
- `vite.config.ts` - Web app development
- `vite.config.server.ts` - Server build

### Shared Configuration
- `shared/config.ts` - Centralized configuration
- `shared/api.ts` - Shared API types

## Path Mappings

### Web Application
```typescript
import { Component } from "@/components/Component";     // ./client/components/Component
import { api } from "@shared/api";                     // ./shared/api
import { mobileUtils } from "@mobile/utils";           // ./mobile/src/utils
```

### Mobile Application
```typescript
import { Component } from "@/components/Component";     // ./src/components/Component
import { api } from "@shared/api";                     // ../shared/api
import { webUtils } from "@web/utils";                 // ../client/utils
```

## Common Issues and Solutions

### 1. Import Path Errors
**Issue**: TypeScript can't resolve imports between projects
**Solution**: Use the correct path mappings:
- Web → Mobile: `@mobile/*`
- Mobile → Web: `@web/*`
- Both → Shared: `@shared/*`

### 2. Build Failures
**Issue**: Build process fails due to missing dependencies
**Solution**: Run `npm run install:all` to ensure all dependencies are installed

### 3. Type Errors
**Issue**: TypeScript errors due to strict mode
**Solution**: 
- Use proper type annotations
- Import shared types from `@shared/*`
- Run `npm run typecheck:all` to identify issues

### 4. Development Server Issues
**Issue**: Port conflicts or server not starting
**Solution**:
- Web app runs on port 8080
- Mobile app uses Expo dev server
- Use `npm run dev:all` to run both simultaneously

## Best Practices

### 1. Shared Code
- Put common utilities in `shared/` directory
- Use shared configuration from `shared/config.ts`
- Import shared types from `shared/api.ts`

### 2. Development Workflow
- Use `npm run dev:all` for development
- Use `npm run typecheck:all` before commits
- Use `npm run format.fix:all` for consistent formatting

### 3. Testing
- Test both projects before deployment
- Use `npm run test:all` for comprehensive testing
- Ensure mobile app works on both iOS and Android

### 4. Deployment
- Build both projects: `npm run build:all`
- Deploy web app to hosting platform
- Deploy mobile app to app stores

## Troubleshooting

### Clean Installation
If you encounter dependency issues:
```bash
npm run clean:install
```

### Reset Mobile Project
If mobile app has issues:
```bash
cd mobile
npm run reset-project
```

### Check for Errors
```bash
# Check for TypeScript errors
npm run typecheck:all

# Check for linting errors
npm run lint:all

# Check for build errors
npm run build:all
```

## Environment Variables

### Web Application
Create `.env` file in root:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_GOOGLE_MAPS_API_KEY=your_api_key
```

### Mobile Application
Create `.env` file in mobile directory:
```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:8080
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key
```

## Contributing

1. Make changes in the appropriate project directory
2. Test both projects: `npm run test:all`
3. Check types: `npm run typecheck:all`
4. Format code: `npm run format.fix:all`
5. Commit changes with descriptive messages

## Support

For issues specific to:
- Web app: Check `client/` directory and web-specific documentation
- Mobile app: Check `mobile/` directory and Expo documentation
- Shared code: Check `shared/` directory
- Build/deployment: Check this guide and package.json scripts 