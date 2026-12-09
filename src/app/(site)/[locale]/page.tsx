import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Beef, ChevronDown, MapPin, Scale, Store, Truck } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { listCategories, listProducts } from "@/server/catalog";
import { BUNDLE_CATEGORY } from "@/domain/bundles";
import { BundleCard } from "@/components/bundle-card";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { PostcodePanel } from "@/components/delivery-ui";
import { Container, buttonClasses } from "@/components/ui";

export const dynamic = "force-dynamic";

const COPY = {
  de: {
    title: ["Frisches Halal-Fleisch zum Ladenpreis.", "Kostenlos nach Hause."],
    heroLabel: "Von der Kevser Fleischerei in Berlin",
    imageDisclaimer: "Symbolbild – das Fleisch wird von Kevser Fleischerei vorbereitet.",
    categoriesSub: "Wählen Sie aus, was heute auf den Tisch kommt.",
    featured: "Fleisch für Ihren Einkauf",
    featuredSub: "Klare Kilopreise. Direkt in den Warenkorb.",
    allProducts: "Alle Produkte",
    deliveryTitle: "Liefern wir zu Ihnen?",
    cta: "Fleisch entdecken",
    how: "So funktioniert’s",
    trust: [
      [Store, "Von Kevser Fleischerei", "Zubereitet und geliefert vom Metzger in Berlin."],
      [Truck, "Lieferung nach PLZ", "Termin und Konditionen direkt prüfen."],
      [Scale, "Bezahlt wird nur das echte Gewicht", "Höchstens der angezeigte Maximalbetrag."],
    ],
    bundles: "Pakete",
    categories: "Kategorien",
    stepsTitle: "So funktioniert’s",
    steps: [
      [MapPin, "PLZ prüfen", "Prüfen Sie, ob wir zu Ihnen liefern."],
      [Beef, "Fleisch auswählen", "Wählen Sie Ihr gewünschtes Halal-Fleisch."],
      [Truck, "Lieferung erhalten", "Unser Metzgereipartner bereitet Ihre Bestellung vor und liefert sie zu Ihnen."],
    ],
    aboutTitle: "Über Kevser",
    about: "Kevser Fleischerei bereitet Ihre Bestellung als lokaler Metzger in Berlin vor: Fleisch wird zugeschnitten, gewogen und zur Lieferung bereitgestellt.",
    faqTitle: "Häufige Fragen",
    faq: [
      ["Mindestbestellwert", "Der Mindestbestellwert wird am voraussichtlichen Betrag gemessen. Er steht im Warenkorb."],
      ["Gewicht & Preis", "Sie bestellen ein ungefähres Gewicht. Nach dem Wiegen zahlen Sie das tatsächliche Gewicht, höchstens den Maximalbetrag (±10 %)."],
      ["Liefergebiet", "Geben Sie oben Ihre Postleitzahl ein, dann sehen Sie sofort, ob und wann wir liefern."],
      ["Bezahlung", "PayPal nach dem Wiegen. Barzahlung bei Lieferung ist ab der zweiten Bestellung möglich."],
      ["Halal", "Angaben zu Halal-Nachweisen zeigen wir erst, wenn sie geprüft sind."],
    ],
  },
  tr: {
    title: ["Taze helal et, mağaza fiyatına.", "Kapınıza ücretsiz."],
    heroLabel: "Berlin'deki Kevser Fleischerei'den",
    imageDisclaimer: "Temsili görsel – etler Kevser Fleischerei tarafından hazırlanır.",
    categoriesSub: "Sofranız için ihtiyacınız olanı seçin.",
    featured: "Alışverişiniz için etler",
    featuredSub: "Net kilogram fiyatları. Kolayca sepete ekleyin.",
    allProducts: "Tüm ürünler",
    deliveryTitle: "Adresinize teslimat var mı?",
    cta: "Etleri keşfet",
    how: "Nasıl çalışır",
    trust: [
      [Store, "Kevser Fleischerei’dan", "Berlin’deki kasap tarafından hazırlanır ve teslim edilir."],
      [Truck, "Bölgeye göre teslimat", "Günü ve koşulları posta kodunuzla öğrenin."],
      [Scale, "Yalnızca gerçek ağırlık ödenir", "En fazla gösterilen azami tutar."],
    ],
    bundles: "Paketler",
    categories: "Kategoriler",
    stepsTitle: "Nasıl çalışır",
    steps: [
      [MapPin, "Posta kodunu kontrol edin", "Size teslimat yapıp yapmadığımızı kontrol edin."],
      [Beef, "Et seçin", "İstediğiniz helal eti seçin."],
      [Truck, "Teslimatı alın", "Kasap ortağımız siparişinizi hazırlar ve size teslim eder."],
    ],
    aboutTitle: "Kevser hakkında",
    about: "Kevser Fleischerei, Berlin’deki yerel kasap iş ortağımızdır. Etler siparişinize göre hazırlanır, tartılır ve teslimata hazırlanır.",
    faqTitle: "Sık sorulan sorular",
    faq: [
      ["Minimum sipariş tutarı", "Minimum tutar tahmini tutar üzerinden ölçülür. Sepette görürsünüz."],
      ["Ağırlık ve fiyat", "Yaklaşık ağırlık sipariş edersiniz. Tartımdan sonra gerçek ağırlığı, en fazla azami tutarı (±%10) ödersiniz."],
      ["Teslimat bölgesi", "Yukarıya posta kodunuzu girin; teslim edip etmediğimizi ve ne zaman edeceğimizi hemen görürsünüz."],
      ["Ödeme", "Tartımdan sonra PayPal. Teslimatta nakit ödeme ikinci siparişten itibaren mümkündür."],
      ["Helal", "Helal belgelerine ilişkin bilgileri yalnızca doğrulandıktan sonra gösteririz."],
    ],
  },
} as const;

/** Seasonal promo band. Plain month ranges; nothing time-limited or price-related is claimed. */
const SEASONS = [
  {
    months: [11, 0, 1],
    category: "dana",
    image: "/images/products/dana/dana-incik.webp",
    de: { eyebrow: "Winterzeit", title: "Schmorzeit: Rind und Lamm für Eintopf und Ofen", text: "Gulasch, Schulter und Beinscheibe, beim Metzger frisch zugeschnitten.", cta: "Zum Schmorfleisch" },
    tr: { eyebrow: "Kış sofrası", title: "Güveç ve fırın için dana ve kuzu", text: "Kuşbaşı, kol ve incik, kasabımızda taze kesilir.", cta: "Etleri gör" },
  },
  {
    months: [3, 4, 5, 6, 7, 8],
    category: "mangal",
    image: "/images/products/mangal/tavuk-sis.webp",
    de: { eyebrow: "Grillsaison", title: "Alles für den Grill: Spieße, Köfte und Marinaden", text: "Vom Metzger vorbereitet, Sie müssen nur noch grillen.", cta: "Zum Grillfleisch" },
    tr: { eyebrow: "Mangal sezonu", title: "Mangal için her şey: şiş, köfte ve marineler", text: "Kasabımız hazırlar, size sadece pişirmek kalır.", cta: "Mangallıkları gör" },
  },
] as const;

function SeasonBand({ locale }: { locale: "de" | "tr" }) {
  const season = SEASONS.find((x) => (x.months as readonly number[]).includes(new Date().getMonth()));
  if (!season) return null;
  const t = season[locale];
  return (
    <Container className="pb-2">
      <Link
        href={"/" + locale + "/shop?category=" + season.category}
        className="card-lift group relative grid overflow-hidden rounded-[var(--radius-lg)] bg-primary text-text-inverse sm:grid-cols-[1fr_minmax(0,40%)]"
      >
        <div aria-hidden className="pointer-events-none absolute -left-16 -top-24 size-64 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative p-6 sm:p-8 lg:p-10">
          <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">{t.eyebrow}</span>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight !text-white sm:text-3xl">{t.title}</h2>
          <p className="mt-2 max-w-md text-white/80">{t.text}</p>
          <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] bg-white px-5 font-semibold text-primary transition-colors group-hover:bg-accent-soft">
            {t.cta}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
        <div className="relative hidden min-h-56 sm:block">
          <Image src={season.image} alt="" fill sizes="(min-width:1024px) 480px, 40vw" className="object-cover scale-[1.12] transition-transform duration-500 ease-out group-hover:scale-[1.18]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-primary via-primary/20 to-transparent" />
        </div>
      </Link>
    </Container>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  const c = COPY[locale];
  const [bundles, cats, catalog] = await Promise.all([
    listProducts(locale, { category: BUNDLE_CATEGORY, availableOnly: true }).then((items) =>
      items.filter((p) => p.bundle && p.purchasable && p.priceConfirmed).slice(0, 3),
    ),
    listCategories(locale),
    listProducts(locale, { availableOnly: true, limit: 36 }),
  ]);
  // Never advertise an unconfirmed price or unavailable product.
  const featured = catalog.filter((p) => !p.bundle && p.purchasable && p.priceConfirmed).slice(0, 8);
  const preferredCategories = ["dana", "kuzu", "tavuk", "mangal", "sarkuteri", "sakatat"];
  const categories = cats
    .filter((cat) => !["ekipman", "icecek"].includes(cat.slug))
    .sort((a, b) => {
      const ai = preferredCategories.indexOf(a.slug);
      const bi = preferredCategories.indexOf(b.slug);
      return (ai < 0 ? 100 : ai) - (bi < 0 ? 100 : bi);
    })
    .slice(0, 6);

  return (
    <>
      {/* Local-butcher trust, a clear price promise and a working delivery postcode check. */}
      <section className="relative isolate overflow-hidden bg-[#F6EFE3]">
        {/* Phones: the photo sits in the top band and fades into cream under the copy. Desktop: full-bleed with a veil on the text side. */}
        <div className="absolute inset-x-0 top-0 -z-20 h-72 sm:h-80 lg:inset-y-0 lg:h-auto">
          <Image src="/hero-spread.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
        </div>
        <div aria-hidden className="hero-veil-mobile absolute inset-0 -z-10 lg:hidden" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden lg:block lg:bg-gradient-to-r lg:from-[#F6EFE3] lg:via-[#F6EFE3]/90 lg:via-45% lg:to-[#F6EFE3]/0 lg:[mask-image:linear-gradient(to_right,black_40%,transparent_72%)]"
        />
        <Container className="relative pb-7 pt-40 sm:pb-10 sm:pt-48 lg:py-14">
          <div className="min-w-0 lg:max-w-[40rem]">
            <div className="mb-5 inline-flex max-w-full items-center gap-3 rounded-[var(--radius-lg)] border border-border bg-white/85 px-3 py-2">
              <Image src="/kevser-logo.png" alt="" width={400} height={289} className="h-10 w-auto shrink-0 object-contain" />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-primary">{c.heroLabel}</p>
              </div>
              <span className="h-8 w-px shrink-0 bg-border" aria-hidden />
              <Image src="/halal-logo.svg" alt="Halal" width={200} height={200} className="size-10 shrink-0" />
            </div>
            <h1 className="font-display text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.02em] text-text sm:text-5xl lg:text-[3.5rem]">
              <span className="block">{c.title[0]}</span>
              <span className="block text-primary">{c.title[1]}</span>
            </h1>
            <Link href={"/" + locale + "/shop"} className={buttonClasses({ size: "lg" }) + " mt-5"}>
              {c.cta}<ArrowRight className="size-5" aria-hidden />
            </Link>
            <div id="delivery-check" className="mt-5 max-w-lg scroll-mt-24">
              <h2 className="text-base font-semibold text-text">{c.deliveryTitle}</h2>
              <div className="mt-2 rounded-[var(--radius-lg)] border border-border bg-surface p-3 shadow-sm" data-testid="hero-postcode">
                <PostcodePanel hideLabel />
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-text-muted lg:absolute lg:bottom-3 lg:right-4 lg:mt-0 lg:rounded-full lg:bg-black/45 lg:px-3 lg:py-1 lg:text-white">{c.imageDisclaimer}</p>
        </Container>
      </section>

      {/* Compact process strip; details live on the how-it-works page (linked here and in the footer). */}
      <section aria-labelledby="steps-title" className="border-y border-border bg-surface-alt">
        <Container className="py-6 sm:py-7">
          <h2 id="steps-title" className="sr-only">{c.stepsTitle}</h2>
          <ol className="grid gap-4 sm:grid-cols-3 sm:gap-6">
            {c.steps.map(([Icon, heading, description], i) => (
              <li key={heading} className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft"><Icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden /></span>
                <div>
                  <p className="font-semibold"><span className="text-primary">{i + 1}.</span> {heading}</p>
                  <p className="mt-0.5 text-sm text-text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href={"/" + locale + "/how-it-works"} className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline">{c.how}<ArrowRight className="size-4" aria-hidden /></Link>
        </Container>
      </section>

      {categories.length > 0 && (
        <Container className="py-9 sm:py-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div><h2 className="t-h2">{c.categories}</h2><p className="mt-1 text-sm text-text-muted">{c.categoriesSub}</p></div>
            <Link href={"/" + locale + "/shop"} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">{c.allProducts}<ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={"/" + locale + "/shop?category=" + encodeURIComponent(cat.slug)}
                  className="card-lift group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-surface-alt ring-1 ring-border lg:aspect-[4/5]"
                >
                  {cat.imageUrl ? (
                    <ProductImage src={cat.imageUrl} alt="" sizes="(min-width:1024px) 200px, (min-width:640px) 32vw, 50vw" className="object-cover scale-[1.12] transition-transform duration-500 ease-out group-hover:scale-[1.18]" />
                  ) : (
                    <div className="grid h-full place-items-center text-primary/60"><Store className="size-9" aria-hidden /></div>
                  )}
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 p-3 text-base font-semibold text-white drop-shadow-sm sm:text-lg">
                    {cat.name}
                    <ArrowRight className="size-4 shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}

      <SeasonBand locale={locale} />

      {/* Only show products that the customer can actually buy at a confirmed price. */}
      {featured.length > 0 && (
        <section className="bg-surface py-9 sm:py-12">
          <Container>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div><h2 className="t-h2">{c.featured}</h2><p className="mt-1 text-sm text-text-muted">{c.featuredSub}</p></div>
              <Link href={"/" + locale + "/shop"} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">{c.allProducts}<ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            {/* Horizontal rail: dense like a marketplace shelf, swipeable on phones. */}
            <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 pt-1 sm:mx-0 sm:gap-4 sm:px-0">
              {featured.map((p, i) => (
                <li key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23.5%]">
                  <ProductCard p={p} locale={locale} d={d} priority={i < 4} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {bundles.length > 0 && (
        <Container className="py-9 sm:py-12">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="t-h2">{c.bundles}</h2>
            <Link href={"/" + locale + "/shop?category=" + encodeURIComponent(BUNDLE_CATEGORY)} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">{c.allProducts}<ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{bundles.map((p) => <BundleCard key={p.id} p={p} locale={locale} d={d} />)}</div>
        </Container>
      )}

      <Container className="py-9 sm:py-12">
        <ul className="grid gap-5 sm:grid-cols-3">
          {c.trust.map(([Icon, heading, description]) => (
            <li key={heading} className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft"><Icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden /></span>
              <div><p className="font-semibold">{heading}</p><p className="mt-1 text-sm text-text-muted">{description}</p></div>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="grid items-center gap-5 py-10 sm:grid-cols-[180px_1fr] sm:gap-10 sm:py-12">
        <div className="flex items-center justify-center rounded-[var(--radius-lg)] border border-border bg-surface p-5">
          <Image src="/kevser-logo.png" alt="Kevser Fleischerei" width={400} height={289} className="h-24 w-auto object-contain" />
        </div>
        <div><h2 className="t-h2">{c.aboutTitle}</h2><p className="mt-2 leading-relaxed text-text-muted">{c.about}</p></div>
      </Container>

      <Container className="max-w-3xl pb-12 lg:pb-20">
        <h2 className="t-h2 mb-4">{c.faqTitle}</h2>
        <div className="divide-y divide-border rounded-[var(--radius-lg)] border border-border bg-surface">
          {c.faq.map(([q, a]) => (
            <details key={q} className="group px-4">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-4 text-text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}
