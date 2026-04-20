# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the öko clothing brand website with a full backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, Tailwind CSS, Framer Motion, TanStack Query

## Artifacts

- **öko brand website** (`artifacts/oko-brand`) — React + Vite frontend at `/`
- **API server** (`artifacts/api-server`) — Express 5 backend at `/api`

## Features

- Product listing and filtering (by category)
- Cart (persisted in localStorage via CartContext)
- Checkout page with full name, phone, address form
- Admin panel at `/admin` — add, edit, delete products
- Real API-backed products and orders stored in PostgreSQL

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## API Routes

- `GET/POST /api/products` — list / create products
- `GET/PATCH/DELETE /api/products/:id` — get / update / delete product
- `GET/POST /api/orders` — list / create orders
- `GET /api/orders/:id` — get order

## Pages

- `/` — Homepage with hero + featured products
- `/shop` — All products with category filter
- `/checkout` — Cart summary + order form
- `/admin` — Inventory management panel

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
