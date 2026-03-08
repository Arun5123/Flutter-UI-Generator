# Web App (React Router v7)

This is the web application built with React Router v7, part of the Flutter UI Generator monorepo.

        npm install
        npm run dev
## 🌐 Overview

A modern web application built with React Router v7, featuring server-side rendering (SSR), authentication, and a comprehensive UI component library.

## 🔧 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v20 or higher recommended)
- **npm** or **yarn** package manager

## 📦 Installation

1. Navigate to the web app directory:
   ```bash
   cd apps/web
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

## 🚀 Running the App

### Development Mode

Start the development server with hot module reloading:

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Type Checking

Generate types and check for TypeScript errors:

```bash
npm run typecheck
# or
yarn typecheck
```

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run typecheck` - Generate route types and run TypeScript type checking

## 🛠️ Tech Stack

### Core Framework
- **React** 18.2
- **React Router** v7 (with SSR support)
- **React Router Hono Server** - Server runtime

### UI & Styling
- **Tailwind CSS** 4.x - Utility-first CSS framework
- **Chakra UI** - Component library
- **Emotion** - CSS-in-JS
- **Lucide React** - Icon library
- **Motion** (Framer Motion) - Animation library
- **Vaul** - Drawer component

### State Management & Data Fetching
- **Zustand** - State management
- **TanStack React Query** - Server state management
- **React Hook Form** - Form handling

### Authentication & Security
- **Auth.js (NextAuth)** - Authentication
- **Argon2** - Password hashing

### Database
- **Neon Database** (Serverless Postgres)

### Utilities
- **date-fns** - Date manipulation
- **Lodash ES** - Utility functions
- **Yup** - Schema validation
- **Papa Parse** - CSV parsing
- **html-to-image** - HTML to image conversion

### Maps & Visualization
- **Google Maps** (React)
- **Recharts** - Charts and data visualization
- **Three.js** - 3D graphics

### Build Tools
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
apps/web/
├── src/                      # Source code
│   ├── app/                 # Route components
│   ├── client-integrations/ # Client-side integrations
│   ├── utils/               # Utility functions
│   ├── __create/            # Internal build utilities
│   ├── auth.js              # Authentication configuration
│   └── index.css            # Global styles
├── __create/                # Build-time utilities
│   ├── adapter.ts          # Server adapter
│   ├── route-builder.ts    # Route builder
│   └── ...
├── plugins/                 # Vite plugins
│   ├── addRenderIds.ts
│   ├── aliases.ts
│   ├── layouts.ts
│   └── ...
├── test/                    # Test configuration
├── vite.config.ts          # Vite configuration
├── vitest.config.ts        # Vitest test configuration
├── react-router.config.ts  # React Router configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Dependencies and scripts
```

## 🔐 Environment Variables

Create a `.env` file in the web directory with the following variables:

```env
# Database
DATABASE_URL=your_neon_database_url

# Authentication
AUTH_SECRET=your_auth_secret

# API Keys (if needed)
GOOGLE_MAPS_API_KEY=your_google_maps_key

# Other configuration...
```

## 🏗️ Building for Production

```bash
npm run build
# or
yarn build
```

This will create an optimized production build.

## 🧪 Testing

```bash
npm run test
# or
yarn test
```

Run tests with Vitest.

## 🔄 Development Workflow

1. **Start development server**: `npm run dev`
2. **Make changes**: Edit files in `src/`
3. **Type check**: `npm run typecheck`
4. **Test**: `npm run test` (if configured)
5. **Build**: `npm run build`

## 🌟 Features

- **Server-Side Rendering (SSR)** - Fast initial page loads and SEO optimization
- **File-based Routing** - Automatic route generation from file structure
- **Type-safe Routes** - TypeScript types generated for routes
- **Authentication** - Built-in auth with Auth.js
- **Responsive Design** - Mobile-first responsive UI
- **Dark Mode Support** - Theme switching capability
- **Real-time Updates** - WebSocket support
- **PDF Viewing** - PDF.js integration
- **Data Tables** - TanStack Table integration
- **Forms** - React Hook Form with validation

## 🐛 Troubleshooting

### Clear Cache and Restart

```bash
rm -rf node_modules/.vite
npm run dev
```

### Type Generation Issues

```bash
npm run typecheck
```

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port, or you can specify a custom port:

```bash
npm run dev -- --port 3000
```

## 📄 License

Private project

## 🔗 Related Documentation

- [React Router v7 Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Documentation](https://react.dev/)
