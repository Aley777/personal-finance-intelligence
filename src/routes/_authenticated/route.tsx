import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, ArrowLeftRight, PiggyBank, FileText, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  component: AppLayout,
});

const nav = [
  { to: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { to: "/transactions", label: "İşlemler", icon: ArrowLeftRight },
  { to: "/budgets", label: "Bütçe & Limitler", icon: PiggyBank },
  { to: "/reports", label: "AI & Raporlar", icon: FileText },
] as const;

function AppLayout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }
  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[240px_1fr]">
      <aside className="flex flex-col bg-sidebar p-4 text-sidebar-foreground md:min-h-screen">
        <Link to="/" className="mb-6 px-2 font-display text-xl font-bold">Finans<span className="text-sidebar-primary">İz</span></Link>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-sidebar-accent" activeProps={{ className: "bg-sidebar-accent text-sidebar-primary font-medium" }}>
              <n.icon className="h-4 w-4" />{n.label}
            </Link>
          ))}
        </nav>
        <Button variant="ghost" onClick={signOut} className="mt-4 justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground md:mt-auto">
          <LogOut className="h-4 w-4" />Çıkış yap
        </Button>
      </aside>
      <main className="min-w-0 p-4 md:p-8"><Outlet /></main>
    </div>
  );
}
