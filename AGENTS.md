# Finansİz — Development Notes

## Architecture

- UI and route components live in `src/routes` and `src/components`.
- Shared finance rules live in `src/lib/finance.ts`.
- Read queries are centralized in `src/lib/queries.ts`.
- AI business workflows are server functions in `src/lib/ai.functions.ts`.
- The OpenAI provider adapter is server-only in `src/lib/ai.server.ts`.
- Supabase is currently the authentication and PostgreSQL data provider.

## Security

- Never expose `OPENAI_API_KEY` or other secrets through `VITE_*` variables.
- Do not commit `.env` files.
- Keep AI provider calls inside server-only modules.
- All finance data access must remain scoped to the authenticated user by Supabase RLS.
- Do not use the Supabase service-role key in browser code.

## Behavior invariants

- Do not change income/expense categories or budget thresholds without an explicit request.
- Keep monthly aggregation semantics consistent with the SQL functions.
- Keep the automatic previous-month report behavior on the Reports page.
- Add tests for changes to shared finance calculations.
