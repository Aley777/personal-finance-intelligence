CREATE TABLE public.transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  type text NOT NULL CHECK (type IN ('income','expense')),
  amount numeric(14,2) NOT NULL CHECK (amount > 0),
  category text NOT NULL,
  occurred_on date NOT NULL DEFAULT current_date,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX transactions_user_date_idx ON public.transactions(user_id, occurred_on DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.transactions TO authenticated;
GRANT ALL ON public.transactions TO service_role;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own tx select" ON public.transactions FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "own tx insert" ON public.transactions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "own tx update" ON public.transactions FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "own tx delete" ON public.transactions FOR DELETE TO authenticated USING (user_id = auth.uid());

CREATE TABLE public.budgets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  month date NOT NULL,
  category text NOT NULL,
  limit_amount numeric(14,2) NOT NULL CHECK (limit_amount > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, month, category)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.budgets TO authenticated;
GRANT ALL ON public.budgets TO service_role;
ALTER TABLE public.budgets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own b select" ON public.budgets FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "own b insert" ON public.budgets FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "own b update" ON public.budgets FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "own b delete" ON public.budgets FOR DELETE TO authenticated USING (user_id = auth.uid());

CREATE TABLE public.monthly_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  month date NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, month)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.monthly_reports TO authenticated;
GRANT ALL ON public.monthly_reports TO service_role;
ALTER TABLE public.monthly_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own r select" ON public.monthly_reports FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "own r insert" ON public.monthly_reports FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "own r update" ON public.monthly_reports FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "own r delete" ON public.monthly_reports FOR DELETE TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.monthly_summary(p_months int DEFAULT 12)
RETURNS TABLE(month date, income numeric, expense numeric)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  SELECT date_trunc('month', occurred_on)::date AS month,
    COALESCE(SUM(amount) FILTER (WHERE type='income'),0) AS income,
    COALESCE(SUM(amount) FILTER (WHERE type='expense'),0) AS expense
  FROM public.transactions
  WHERE user_id = auth.uid()
    AND occurred_on >= (date_trunc('month', current_date) - make_interval(months => p_months - 1))::date
  GROUP BY 1 ORDER BY 1;
$$;

CREATE OR REPLACE FUNCTION public.category_breakdown(p_month date)
RETURNS TABLE(category text, total numeric, tx_count bigint, budget numeric)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  WITH spent AS (
    SELECT t.category, SUM(t.amount) total, COUNT(*) tx_count
    FROM public.transactions t
    WHERE t.user_id = auth.uid() AND t.type='expense'
      AND date_trunc('month', t.occurred_on) = date_trunc('month', p_month)
    GROUP BY t.category
  ), b AS (
    SELECT category, limit_amount FROM public.budgets
    WHERE user_id = auth.uid() AND month = date_trunc('month', p_month)::date
  )
  SELECT COALESCE(s.category, b.category), COALESCE(s.total,0), COALESCE(s.tx_count,0), b.limit_amount
  FROM spent s FULL OUTER JOIN b ON b.category = s.category
  ORDER BY 2 DESC;
$$;
GRANT EXECUTE ON FUNCTION public.monthly_summary(int) TO authenticated;
GRANT EXECUTE ON FUNCTION public.category_breakdown(date) TO authenticated;