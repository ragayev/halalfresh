import Link from "next/link";
import type { ProductView } from "@/server/catalog";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatMoney } from "@/domain/money";
import { formatWeight } from "@/domain/pricing";
import { ProductImage } from "./product-image";
import { AddToCart } from "./add-to-cart";
import { Badge } from "./ui";

/** Fleischpaket card: large image, name, total weight, price, short description, add-to-cart. Contents live on the detail page. */
export function BundleCard({ p, locale, d, priority }: { p: ProductView; locale: string; d: Dictionary; priority?: boolean }) {
  const href = `/${locale}/products/${p.slug}`;
  return (
    <article
      className="card-lift group flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-surface ring-1 ring-border"
      data-testid="bundle-card"
    >
      <Link href={href} className="block" aria-label={p.name}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF9F6]">
          {p.images[0] && (
            <ProductImage
              src={p.images[0].src}
              alt={p.images[0].alt}
              priority={priority}
              sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 92vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}
          <div className="absolute start-2 top-2 flex flex-wrap gap-1.5">
            {p.isFeatured && <Badge tone="accent" className="shadow-sm">{d.common.popular}</Badge>}
            {p.bundle && p.bundle.items.length > 1 && (
              <Badge tone="neutral" className="bg-white/95 shadow-sm">{d.common.bundleKinds.replace("{n}", String(p.bundle.items.length))}</Badge>
            )}
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={href} className="text-lg font-semibold leading-snug text-heading hover:underline">
              {p.name}
            </Link>
            {p.bundle && <p className="mt-0.5 text-sm text-muted">{formatWeight(p.bundle.totalGrams)}</p>}
          </div>
          <p className="shrink-0 text-xl font-bold leading-none text-primary">{formatMoney(p.pricePerKgCents, locale)}<span className="ml-1 text-xs font-medium text-text-muted">{d.common.perPackage}</span></p>
        </div>
        <p className="line-clamp-3 text-sm text-muted">{p.description}</p>
        <div className="mt-auto pt-3">
          {p.isAvailable ? (
            <AddToCart
              product={{ id: p.id, name: p.name, stepGrams: p.stepGrams, minGrams: p.minGrams, maxGrams: p.maxGrams, bundle: true, bundleSlug: p.slug }}
            />
          ) : (
            <p className="grid h-10 place-items-center rounded-[var(--radius-button)] bg-sage-soft text-sm font-medium text-muted">{d.common.unavailable}</p>
          )}
        </div>
      </div>
    </article>
  );
}
