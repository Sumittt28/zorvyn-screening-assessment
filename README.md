# Finance Dashboard

A production-minded frontend assignment built with React, Vite, Tailwind CSS, Zustand, Recharts, and mock JSON data.

The dashboard focuses on frontend engineering quality rather than backend integration. It gives users a clear way to review financial totals, explore transactions, analyze spending patterns, switch roles, and persist changes locally in the browser.

## Features

- Dashboard overview with total balance, current-month income, and current-month expenses
- Time-based balance trend chart built with Recharts
- Category-based spending breakdown chart built with Recharts
- Transactions table with search, category/type filters, sorting, and empty states
- Advanced transaction filtering by month, category, and type
- CSV and JSON export actions for the currently visible transaction set
- Persisted light and dark theme toggle
- Role switcher with `Viewer` and `Admin` modes
- Admin-only add and edit transaction flows
- Derived insights for top spending category, month comparison, and cash flow
- LocalStorage persistence for role, theme, and transaction data
- Storage event syncing so browser updates can be reflected back into the UI
- Responsive layout with mobile-friendly transaction cards and a desktop dashboard shell

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Zustand
- Recharts
- LocalStorage
- ESLint

## Getting Started

### Prerequisites

- Node.js 22+
- npm 11+

### Install and Run

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Folder Structure

```text
src/
  components/
    charts/
    dashboard/
    shared/
    transactions/
  data/
  hooks/
  layouts/
  pages/
  store/
  utils/
```

Current implementation highlights:

- `src/layouts/AppShell.jsx`: main dashboard shell and sidebar
- `src/pages/DashboardPage.jsx`: page composition for overview, analytics, insights, and transactions
- `src/store/useFinanceStore.js`: centralized Zustand store for role, filters, and transactions
- `src/utils/finance.js`: formatting, filtering, chart shaping, and derived insight logic
- `src/utils/storage.js`: LocalStorage read/write helpers
- `src/components/transactions/`: transaction explorer, table, empty states, and admin form modal
- `src/components/charts/`: Recharts visualizations

## Key Decisions and Trade-offs

- No React Router was added because the assignment is a single dashboard experience. Keeping it single-page reduced routing overhead and kept the codebase easier to review.
- Zustand state is kept intentionally small and direct. The store handles shared data and mutations, while derived view logic stays in hooks and utility functions.
- LocalStorage persistence is implemented explicitly instead of hiding it behind additional abstraction. That keeps the persistence path easy to trace during review.
- Charts are lazy-loaded to avoid shipping the full analytics bundle on the initial dashboard shell render.
- Mock data lives in the repo so the project stays fully frontend-only and easy to run without backend dependencies.

## Role Behavior

- `Viewer`: read-only access across the dashboard
- `Admin`: can add new transactions and edit existing ones

Role changes, theme preference, and transaction edits persist locally.

## Notes

- Transaction data starts from mock JSON and is then persisted in LocalStorage.
- If LocalStorage is cleared, the app falls back to the bundled mock dataset.
- Search matches transaction title, category, type, amount text, and formatted date.
- Export actions use the current transaction view, so active search, filters, and sorting shape the downloaded file.

## Verification

The project was validated with:

```bash
npm run lint
npm run build
```
