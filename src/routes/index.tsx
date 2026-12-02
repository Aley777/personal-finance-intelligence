import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, Brain, PiggyBank, Target, FileText, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Finansİz — Kişisel Finans Zekâsı" },
      { name: "description", content: "Gelir-gider takibi, bütçe limitleri, grafikli raporlar ve AI destekli harcama analizi." },
      { property: "og:title", content: "Finansİz — Kişisel Finans Zekâsı" },
      { property: "og:description", content: "Gelir-gider takibi, bütçe limitleri, grafikli raporlar ve AI destekli harcama analizi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Wallet, title: "Gelir & gider", text: "Her işlemi saniyeler içinde kategoriyle kaydet." },
  { icon: BarChart3, title: "Kategori analizi", text: "Paranın nereye gittiğini grafiklerle gör." },
  { icon: PiggyBank, title: "Aylık bütçe", text: "Her kategori için aylık bütçe oluştur." },
  { icon: Target, title: "Harcama limitleri", text: "Limite yaklaşınca ve aşınca anında uyarı al." },
  { icon: Brain, title: "AI alışkanlık analizi", text: "Harcama alışkanlıklarını yapay zekâ yorumlasın." },
  { icon: FileText, title: "Otomatik aylık rapor", text: "Her ay biten dönemin raporu kendiliğinden hazırlanır." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl font-bold text-foreground">Finans<span className="text-primary">İz</span></span>
        <Button asChild variant="outline"><Link to="/auth">Giriş yap</Link></Button>
      </header>
      <main className="mx-auto max-w-6xl px-6 pb-24">
        <section className="py-16 md:py-24">
          <p className="mb-4 inline-block rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">Kişisel Finans Zekâsı</p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-foreground md:text-6xl">
            Paranı takip et, alışkanlıklarını <span className="text-primary">anla</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Gelir ve giderlerini kaydet, bütçe limitleri koy, grafiklerle raporla ve yapay zekâdan kişisel öneriler al.
          </p>
          <div className="mt-8 flex gap-3">
            <Button asChild size="lg"><Link to="/auth">Ücretsiz başla</Link></Button>
            <Button asChild size="lg" variant="ghost"><Link to="/dashboard">Panele git</Link></Button>
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border bg-card p-6">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold text-card-foreground">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
