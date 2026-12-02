# Finansİz

Kişisel gelir-gider takibi, bütçe yönetimi ve yapay zekâ destekli finansal analiz uygulaması.

## Teknoloji

- React + TypeScript + TanStack Start
- TanStack Router ve TanStack Query
- Supabase Auth + PostgreSQL (mevcut veri katmanı)
- OpenAI Responses API (yalnızca sunucu tarafında)
- Tailwind CSS

## Gereksinimler

- Node.js 20 veya üzeri
- Bun (projede `bun.lock` kullanılıyor) veya npm
- Supabase projesi
- AI analizleri için OpenAI API anahtarı

## Yerel geliştirme

```bash
cp .env.example .env
bun install
bun run dev
```

Windows PowerShell'de `.env.example` dosyasını `.env` olarak kopyalayabilirsiniz:

```powershell
Copy-Item .env.example .env
```

`.env` içindeki Supabase URL ve publishable key değerlerini kendi Supabase projenizden alın. AI özellikleri için `OPENAI_API_KEY` değerini sunucu ortamına ekleyin.

## Mimari sınırı

Lovable'a ait AI Gateway, OAuth sarmalayıcısı, preview auth köprüsü ve Vite yapılandırma paketi kaldırıldı. Uygulama artık standart Vite + TanStack Start + Nitro Node.js çıktısı üretir.

Veritabanı ve kullanıcı kimlik doğrulaması bu aşamada Supabase üzerinde bırakıldı. Böylece mevcut kullanıcılar, tablolar, RLS politikaları ve SQL raporlama fonksiyonları korunur; Supabase'i tamamen kaldırmak ayrı bir veritabanı ve kimlik doğrulama migrasyonu gerektirir.

## AI entegrasyonu

AI çağrıları `src/lib/ai.server.ts` içindeki sunucu tarafı adaptöründen OpenAI Responses API'ye gönderilir. API anahtarı istemci koduna aktarılmaz. Model `OPENAI_MODEL` ile değiştirilebilir; varsayılan model `gpt-6.2-astra` değeridir.

İsteklerde `store: false` kullanılır. Hata kodları kullanıcıya uygun mesajlara dönüştürülür; sağlayıcı hata ayrıntıları ve request ID yalnızca sunucu loglarına yazılır.

## Veritabanı ve kimlik doğrulama

Bu sürümde Supabase veritabanı ve kimlik doğrulama sağlayıcısı korunmuştur. Mevcut `transactions`, `budgets` ve `monthly_reports` tabloları ile `monthly_summary` ve `category_breakdown` SQL fonksiyonları uygulamanın mevcut veri sözleşmesidir. Canlıya almadan önce bu migration'ların hedef Supabase projesinde uygulanmış olduğundan emin olun.

Google ile giriş için Supabase Dashboard > Authentication > Providers bölümünde Google sağlayıcısını yapılandırın. Site URL ve redirect URL değerlerini canlı alan adınıza göre ayarlayın.

## Canlıya alma kontrol listesi

1. Hosting ortamına Supabase değişkenlerini ekleyin.
2. `OPENAI_API_KEY` ve isteğe bağlı `OPENAI_MODEL` değerlerini yalnızca sunucu ortamına ekleyin.
3. `.env` dosyasını Git'e göndermeyin.
4. Supabase Authentication URL yapılandırmasına canlı domain ve `/auth` dönüş adresini ekleyin.
5. Supabase migration'larını hedef veritabanında çalıştırın.
6. `bun run test`, `bun run lint` ve `bun run build` komutlarını çalıştırın.
7. Canlı ortamda kayıt, giriş, Google OAuth, işlem ekleme/silme, bütçe ve AI raporlarını test edin.

## Render üzerinde canlıya alma

Projede `render.yaml` ve Node.js 22 yapılandırması bulunur. GitHub deposunu Render'a bağlayıp Blueprint üzerinden servisi oluşturabilirsiniz. Render, `npm install && npm run build` komutlarıyla derler ve `npm run start` ile `.output/server/index.mjs` dosyasını çalıştırır.

Render ortam değişkenlerine `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` ve `OPENAI_API_KEY` değerlerini girin. `OPENAI_API_KEY` değerini hiçbir zaman `VITE_` önekiyle tanımlamayın. Google OAuth için Supabase Dashboard'daki Site URL ve Redirect URLs alanlarına canlı domaininizi ekleyin.

## Komutlar

```bash
bun run dev
bun run test
bun run lint
bun run build
bun run preview
```
