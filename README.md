# SpendWise — Personal Finance & Expense Tracker

SpendWise is a responsive personal finance dashboard built with React and Vite. It brings everyday expense tracking, balance management, financial analytics, and investment discovery into one interface.

**Live Demo:** [spendwise-expense-tracker-rouge.vercel.app](https://spendwise-expense-tracker-rouge.vercel.app/)  
**Repository:** [GitHub](https://github.com/theomkarupadhyay-7/spendwise-expense-tracker)

---

## Overview

SpendWise is designed to simplify everyday money management through a clean dashboard and dedicated financial tools. It includes expense tracking, analytics, credit and lent management, authentication, investments, and customizable preferences.

## Features

### Dashboard
- View total balance, spending, and transaction summaries.
- Add funds and manage current balance.
- Record expenses with amount, category, date, description, and payment method.
- Search and review recent transactions.
- Monitor monthly spending trends.

### Analytics
- Visualize spending patterns through interactive charts.
- View category-wise expense distribution.
- Analyze monthly spending trends using Chart.js.

### Credit & Lent Management
- Keep debit and credit card records organized in one place.
- Manage credit and lent-related financial records.
- Keep track of relevant balances and outstanding amounts.

### Investments
- Explore investment information and available options.
- Access external company and investment resources.

### Account & Preferences
- Supabase authentication for registration, login, and password recovery.
- Profile management for signed-in and guest users.
- Light and dark themes.
- Currency selection (INR, USD, and EUR).
- Responsive navigation for different screen sizes.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build Tool | Vite 8 |
| Language | JavaScript (ES Modules) |
| Routing | React Router 7 |
| Styling | Vanilla CSS |
| Authentication | Supabase Auth |
| Backend Client | Supabase JavaScript Client |
| Data Visualization | Chart.js |
| Animation | Motion |
| Code Quality | ESLint |
| Deployment | Vercel |

### UI & Design Resources
- [21st.dev](https://21st.dev/) – UI components and design inspiration.
- Inter and Syne typefaces.
- Material Symbols icons.

---

## Getting Started

### Prerequisites
- Node.js (current LTS recommended)
- npm
- A Supabase project for authentication features.

### 1. Clone the Repository

```bash
git clone https://github.com/theomkarupadhyay-7/spendwise-expense-tracker.git
cd spendwise-expense-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

You can use `.env.example` as a template. These variables are required for Supabase authentication.

Never commit your actual credentials to version control.

### 4. Run the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Public landing page |
| `/home` | Main SpendWise dashboard |
| `/auth` | Login and registration |
| `/auth?mode=login` | Login |
| `/auth?mode=register` | Create an account |
| `/auth?mode=forgot` | Request password reset |
| `/auth?mode=recovery` | Set a new password |
| `/text-rotate` | Text animation test page |

Dashboard sections are accessed within the `/home` application.

---

## Project Structure

```text
spendwise-expense-tracker/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── DESIGN.md
├── index.html
├── package.json
└── vite.config.js
```

---

## Deployment

SpendWise is deployed on Vercel:

[Live Application](https://spendwise-expense-tracker-rouge.vercel.app/)

To deploy your own instance, import the repository into Vercel, configure the required Supabase environment variables, and use the standard Vite build command:

```bash
npm run build
```

---

## Current Status

SpendWise is an actively evolving project. It includes expense management, financial analytics, credit and lent tracking, investment discovery, responsive navigation, and Supabase authentication. Some financial data is currently stored locally in the browser, while certain dashboard visualizations use illustrative data. Cloud-synced financial records and premium payments are not currently implemented.

---

**Built as a personal development project.**
