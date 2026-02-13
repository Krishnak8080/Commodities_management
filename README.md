# CommodiTrack — Commodities Management System

A modern, full-featured **Commodities Management System** built as a personal portfolio project using Next.js 16, TypeScript, and Tailwind CSS v4. Features role-based access control, a Manager dashboard, product CRUD, and light/dark mode.

## 🚀 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js (App Router) | 16.1.6 | Framework with Turbopack |
| TypeScript | Latest | Type safety |
| Tailwind CSS | v4 | Styling with CSS custom properties |
| Apollo Client | Latest | GraphQL readiness |

## ✨ Features

- **Authentication** — Email/password login with validation & demo credentials
- **Manager Dashboard** — Stats, revenue charts, category breakdown, stock alerts (Manager-only)
- **Product Management** — Grid/list view, search, filters, pagination, add/edit forms
- **Light/Dark Mode** — Toggle with persistent preference via localStorage
- **Role-Based Access** — Route guards, sidebar restrictions, dynamic UI per role

## 🔐 Demo Credentials

| Role | Email | Password |
|---|---|---|
| **Manager** | `manager@commoditrack.app` | `password123` |
| **Store Keeper** | `storekeeper@commoditrack.app` | `password123` |

> **Manager** → Full access (Dashboard, Products, Add/Edit)
> **Store Keeper** → Products and Add/Edit only (Dashboard blocked)

## 📂 Project Structure

```
src/
├── app/
│   ├── (authenticated)/
│   │   ├── dashboard/page.tsx       # Manager-only dashboard
│   │   ├── products/
│   │   │   ├── page.tsx             # Product listing (grid/list)
│   │   │   ├── add/page.tsx         # Add product form
│   │   │   └── edit/[id]/page.tsx   # Edit product form
│   │   └── layout.tsx               # Sidebar + route guard wrapper
│   ├── login/page.tsx               # Login page
│   ├── globals.css                  # Design system
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Auto-redirect handler
│   └── providers.tsx                # Context providers
├── components/
│   ├── header.tsx                   # Page header
│   ├── route-guard.tsx              # Role-based route protection
│   └── sidebar.tsx                  # Collapsible sidebar
├── context/
│   ├── auth-context.tsx             # Auth state management
│   └── theme-context.tsx            # Theme toggle
└── lib/
    ├── apollo-provider.tsx          # Apollo Client wrapper
    ├── mock-data.ts                 # Sample data
    └── types.ts                     # TypeScript interfaces
```

## 🛠️ Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 🔗 Backend Integration

When connecting to a real NestJS/GraphQL backend:
1. Update `src/lib/apollo-provider.tsx` with Apollo Client config
2. Replace mock data with GraphQL queries/mutations
3. Set `NEXT_PUBLIC_GRAPHQL_URL` environment variable
