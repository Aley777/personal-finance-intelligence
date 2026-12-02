# Finansİz — Personal Finance Intelligence

**Track your money. Understand your habits. Make smarter financial decisions.**

Finansİz is an AI-powered personal finance management application designed to help users take control of their financial lives. It provides tools for tracking income and expenses, managing monthly budgets, analyzing spending patterns, and generating personalized financial insights with artificial intelligence.

🌐 **Live Demo:** https://finansiz.onrender.com/

## ✨ Features

### Income & Expense Tracking
- Record and manage income and expenses.
- Organize transactions by category.
- Monitor financial activity in one place.

### Budget Management
- Create monthly budgets for individual spending categories.
- Set spending limits and monitor budget utilization.
- Receive alerts when approaching or exceeding budget limits.

### Financial Analytics
- Visualize spending patterns through interactive charts.
- Analyze expenses by category.
- Understand where your money goes and identify spending trends.

### AI-Powered Financial Insights
- Analyze personal spending habits using AI.
- Generate personalized financial recommendations.
- Identify potential areas for improving financial habits.

### Automated Monthly Reports
- Automatically generate monthly financial reports.
- Review monthly summaries and category-based spending breakdowns.
- Gain a clearer understanding of financial progress over time.

### Authentication
- User authentication powered by Supabase.
- Google OAuth integration.
- Protected application features and user-specific financial data.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| TanStack Start | Full-stack application framework |
| TanStack Router | File-based routing |
| TanStack Query | Server-state management |
| Tailwind CSS | Styling |
| Supabase Auth | Authentication |
| PostgreSQL | Relational database |
| OpenAI Responses API | AI-powered financial analysis |
| Vite | Build tooling |
| Nitro | Server runtime and deployment |
| Vitest | Testing |
| Render | Deployment and hosting |

## 🏗️ Architecture

Finansİz uses a full-stack architecture built around TanStack Start, with server-side functionality powered by Nitro.

The application separates client-side interactions from sensitive server-side operations.

**Frontend**
- React and TypeScript
- TanStack Router for navigation
- TanStack Query for asynchronous data management
- Tailwind CSS for responsive styling

**Backend**
- TanStack Start server functions
- Nitro server runtime
- Server-side AI integration
- Secure handling of environment variables and external API requests

**Database & Authentication**
- Supabase Authentication
- PostgreSQL database
- Row Level Security (RLS)
- SQL functions for financial reporting

**AI Integration**
- OpenAI Responses API
- Server-side API communication
- Configurable AI model
- Privacy-conscious requests using `store: false`

## 🤖 AI Integration

AI-powered financial analysis is implemented through a server-side adapter in `src/lib/ai.server.ts`.

The integration uses the OpenAI Responses API to generate insights based on financial data.

Key implementation considerations:

- API requests are handled on the server.
- The OpenAI API key is never exposed to client-side code.
- The model can be configured through the `OPENAI_MODEL` environment variable.
- Requests use `store: false`.
- Provider-specific error details are kept in server logs rather than exposed to users.

## 🗄️ Database & Authentication

Supabase is used for authentication and persistent data storage.

The application currently relies on the following database structures:

- `transactions`
- `budgets`
- `monthly_reports`

Financial reporting is supported by SQL functions:

- `monthly_summary`
- `category_breakdown`

Row Level Security policies help protect user-specific financial records.

Google authentication is configured through Supabase Authentication Providers.

## 🚀 Getting Started

### Prerequisites

- Node.js 22
- npm
- A Supabase project
- An OpenAI API key for AI-powered features

### Installation

Clone the repository:

```bash
git clone https://github.com/Aley777/personal-finance-intelligence.git
```

Navigate to the project directory:

```bash
cd personal-finance-intelligence
```

Install dependencies:

```bash
npm ci
```

Create your environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `.env`.

### Environment Variables

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `VITE_SUPABASE_URL` | Supabase URL for client-side initialization |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key for client-side initialization |
| `OPENAI_API_KEY` | OpenAI API key (server-side only) |
| `OPENAI_MODEL` | Optional AI model configuration |

**Important:** Never expose `OPENAI_API_KEY` through a `VITE_` prefixed environment variable or commit your `.env` file to version control.

### Run Locally

Start the development server:

```bash
npm run dev
```

## 📦 Available Scripts

```bash
npm run dev       # Start development server
npm run test      # Run tests
npm run lint      # Run linting
npm run build     # Build for production
npm run preview   # Preview production build
```

## ☁️ Deployment

The application is deployed on [Render](https://render.com/).

**Production configuration:**

| Setting | Value |
|---|---|
| Runtime | Node.js 22 |
| Package Manager | npm |
| Build Command | `npm ci --include=dev && npm run build` |
| Start Command | `npm run start` |
| Output | `.output/server/index.mjs` |

Required environment variables must be configured in the Render dashboard.

For Google OAuth, configure the production domain and authentication redirect URLs in the Supabase dashboard.

## 🔒 Security Considerations

- Sensitive API keys are stored in server-side environment variables.
- AI requests are processed through server-side functions.
- Supabase Row Level Security protects user-specific records.
- Environment files are excluded from version control.
- AI provider errors are handled without exposing sensitive implementation details to users.

## 🎯 Project Goals

Finansİz was developed to explore and demonstrate practical full-stack engineering concepts, including:

- Building a full-stack application with React and TypeScript.
- Designing server-side functionality with TanStack Start.
- Integrating PostgreSQL through Supabase.
- Implementing authentication and access control.
- Working with external AI APIs securely.
- Building data-driven financial dashboards.
- Deploying a production build to a cloud hosting platform.

## 🔗 Links

- **Live Application:** https://finansiz.onrender.com/
- **GitHub Repository:** https://github.com/Aley777/personal-finance-intelligence

---

**Finansİz — Your finances, understood better.**