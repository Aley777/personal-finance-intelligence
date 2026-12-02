import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { nextMonthStart } from "./finance";

export const summaryQuery = (months = 6) =>
  queryOptions({
    queryKey: ["summary", months],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("monthly_summary", { p_months: months });
      if (error) throw error;
      return (data ?? []).map((r) => ({ month: r.month, income: Number(r.income), expense: Number(r.expense) }));
    },
  });

export const breakdownQuery = (month: string) =>
  queryOptions({
    queryKey: ["breakdown", month],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("category_breakdown", { p_month: month });
      if (error) throw error;
      return (data ?? []).map((r) => ({
        category: r.category,
        total: Number(r.total),
        count: Number(r.tx_count),
        budget: r.budget == null ? null : Number(r.budget),
      }));
    },
  });

export const transactionsQuery = (month: string) =>
  queryOptions({
    queryKey: ["transactions", month],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .gte("occurred_on", month)
        .lt("occurred_on", nextMonthStart(month))
        .order("occurred_on", { ascending: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

export const budgetsQuery = (month: string) =>
  queryOptions({
    queryKey: ["budgets", month],
    queryFn: async () => {
      const { data, error } = await supabase.from("budgets").select("*").eq("month", month).order("category");
      if (error) throw error;
      return data ?? [];
    },
  });

export const reportsQuery = () =>
  queryOptions({
    queryKey: ["reports"],
    queryFn: async () => {
      const { data, error } = await supabase.from("monthly_reports").select("*").order("month", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

/** Keys to refresh after any change to transactions or budgets. */
export const FINANCE_KEYS = [["summary"], ["breakdown"], ["transactions"], ["budgets"]] as const;
