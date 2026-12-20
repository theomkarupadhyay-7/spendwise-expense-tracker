# SpendWise — Personal Finance & Expense Tracker

SpendWise is a responsive personal finance dashboard built with React and Vite. It brings everyday expense logging, balance tracking, spending insights, and investment discovery into one interface.

**Live demo:** [spendwise-expense-tracker-rouge.vercel.app](https://spendwise-expense-tracker-rouge.vercel.app/)  
**Repository:** [theomkarupadhyay-7/spendwise-expense-tracker](https://github.com/theomkarupadhyay-7/spendwise-expense-tracker)

---

## Overview

SpendWise is designed to make day-to-day money management easier through a clean dashboard and focused financial views. The application includes a public landing page, an expense dashboard, authentication screens, and dedicated sections for expenses, analytics, investments, profile, and settings.

## Features

### Dashboard
- View total balance, spending, and transaction-count summary cards.
- Add funds or set the current balance with a balance preview.
- Add expenses with an amount, description, category, date, and payment method.
- Review recent transactions and search them by description or category.
- View a monthly spending trend.
- Clear dashboard sample data or reset locally stored expense data.

### Expense management
- Review transactions grouped into the current and previous month.
- See monthly spending totals and transaction counts.
- Explore category-wise spending summaries.
- Record expenses under Food & Dining, Transportation, Housing & Utilities, Entertainment, Shopping, and Other.
- Choose Credit Card, Cash, Bank Transfer, or UPI as the payment method.

### Analytics
- Visualize spending by category with a dynamic donut chart.
- Review monthly spending trends.
- Charts use entered expense data where available; some historical/sample chart values are illustrative.

### Investments
- Explore the investment information and company links presented in the Investments section.
- View the available investment options and follow external links for further information.

### Account and preferences
- Supabase authentication flows for registration, login, sign-out, password reset, and password recovery.
- Profile view for signed-in and guest users.
- Light and dark themes.
- Currency selection in settings (INR, USD, and EUR).
- Responsive sidebar navigation for smaller screens.

### Landing page
- Animated headline text and floating visual elements.
- Entry points to the dashboard and project repository.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build tool & dev server | Vite 8 |
| Language | JavaScript (ES modules) |
| Routing | React Router 7 |
| Styling | Vanilla CSS |
| Authentication | Supabase Auth |
| Backend client | Supabase JavaScript client |
| Animation | Motion |
| Code quality | ESLint |
| Deployment | Vercel |

The interface uses the Inter and Syne typefaces, along with Material Symbols icons.

## Getting Started

### Prerequisites
- Node.js (a current LTS release is recommended)
- npm
- A Supabase project if you want to enable authentication

### 1. Clone the repository

```bash
git clone https://github.com/theomkarupadhyay-7/spendwise-expense-tracker.git
cd spendwise-expense-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

You can use `.env.example` as the template. These values are required for Supabase authentication. Without them, the dashboard can still be explored, but the authentication features remain unavailable.

> Never commit your real credentials. Keep `.env.local` out of version control and only use the public/anon key intended for client-side use with appropriate Supabase security policies.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually [http://localhost:5173](http://localhost:5173)).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Public landing page |
| `/home` | Main SpendWise dashboard |
| `/auth` | Login and registration |
| `/auth?mode=login` | Login |
| `/auth?mode=register` | Create an account |
| `/auth?mode=forgot` | Request a password reset |
| `/auth?mode=recovery` | Set a new password |
| `/text-rotate` | Text animation test page |

Dashboard sections (Dashboard, Expenses, Investments, Analytics, Profile, and Settings) are navigated within the `/home` application.

## Project Structure

```text
spendwise-expense-tracker/
├── public/                 # Public static assets
├── src/
│   ├── assets/             # Landing page and application imagery
│   ├── components/         # Dashboard, forms, charts, and UI components
│   │   └── ui/             # Reusable animated UI components
│   ├── data/               # Sample and chart data
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Supabase client configuration
│   ├── pages/              # Landing and authentication pages
│   ├── App.jsx             # Dashboard shell and application state
│   ├── App.css             # Dashboard styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Application entry point and routes
├── .env.example            # Environment variable template
├── DESIGN.md               # UI design system and specifications
├── index.html
├── package.json
└── vite.config.js
```

## Data & Authentication Notes

- Expense entries, balance, theme, and selected dashboard state are currently stored in the browser using `localStorage`.
- Supabase is currently wired for authentication and session handling.
- The current implementation does not sync expense and balance records to a Supabase database. Browser-local data should not be assumed to follow an account across devices.
- The dashboard includes sample/illustrative data for some widgets and historical chart values.
- The Premium dialog is a feature preview; its payment gateway is not yet implemented.
- Investment information links to external destinations; the app does not execute trades or provide brokerage services.

## Design

The project includes a dedicated [DESIGN.md](./DESIGN.md) document covering the visual direction, color tokens, typography, spacing, component patterns, and responsive layout.

## Deployment

The production app is deployed on Vercel:

[https://spendwise-expense-tracker-rouge.vercel.app/](https://spendwise-expense-tracker-rouge.vercel.app/)

To deploy your own instance, import this repository into Vercel, configure the two Supabase environment variables in the project settings, and deploy using the standard Vite build command:

```bash
npm run build
```

## Current Status

SpendWise is an actively evolving project. The core dashboard, expense-entry flow, local data handling, analytics views, investment discovery UI, responsive navigation, and Supabase authentication screens are present. Some data experiences are still local or illustrative, and planned capabilities such as cloud-synced financial records and premium payments are not implemented yet.

## Contributing

This is a personal learning and development project. Suggestions, bug reports, and improvements are welcome through GitHub Issues.

---

**Built with React, Vite, and a focus on making personal finance easier to understand.**
