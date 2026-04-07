# React SPA Prototyping Template

A fast, minimal React SPA template for prototyping with Vite, TypeScript, Chakra UI, TanStack Router, TanStack Form, Redux Toolkit, Vitest, and Biome.

---

## Stack

* React 19
* Vite
* TypeScript
* Chakra UI
* TanStack Router (+ Devtools)
* TanStack Form
* Redux Toolkit + React Redux
* Vitest + Testing Library
* Biome (formatter + linter)

---

## Purpose

A practical starting point for building single-page React applications quickly.

This template favors:

* fast local development
* minimal configuration
* typed routing
* simple state management
* accessible UI components
* consistent formatting and linting


---

## Features

* ⚡ Vite-based development
* 🧠 TypeScript out of the box
* 🎨 Chakra UI for components
* 🧭 TanStack Router (file-based with generated route tree)
* 📝 TanStack Form for typed form handling
* 🗂 Redux Toolkit for app state
* 🧪 Vitest + Testing Library setup
* 🧹 Biome for linting and formatting

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-project-name>
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start development

```bash
pnpm dev
```

---

## Scripts

```bash
pnpm dev
```

Start the development server.

```bash
pnpm build
```

Type-check and build the app for production.

```bash
pnpm typecheck
```

Run TypeScript checks without emitting files.

```bash
pnpm lint
```

Run Biome checks.

```bash
pnpm lint:fix
```

Run Biome and apply fixes.

```bash
pnpm test
```

Run tests in watch mode.

```bash
pnpm test:run
```

Run tests once.

```bash
pnpm test:ui
```

Open Vitest UI.

```bash
pnpm preview
```

Preview the production build.

---

## Testing Notes

* Uses Vitest with `jsdom` (pinned to 26.x for stability)
* Testing Library for component tests
* Global matchers via `@testing-library/jest-dom`
* Setup file: `src/test/setup.ts`

Example:

```tsx
render(<Component />)
expect(screen.getByText("text")).toBeInTheDocument()
```

