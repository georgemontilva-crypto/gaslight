import { PageHeader, PublicLayout } from "@/components/PublicLayout";
import { ProductCard } from "@/components/ProductCard";
import { FrostEdge, Snow, WinterBadge } from "@/components/Snow";
import { strainLabel, useTitle } from "@/lib/catalog";
import { trpc } from "@/lib/trpc";
import { STRAINS, type Strain } from "@shared/const";
import { cn } from "@/lib/utils";
import { groupByLine, isWinterLine, lineSlug } from "@shared/lines";
import { useLocation, useSearch } from "wouter";

/**
 * Both filters live in the URL, not in state: a filtered view can be linked
 * from the home page ("?line=gusherz"), shared, and survives Back.
 */
export default function Products() {
  useTitle("Products");
  const [, navigate] = useLocation();
  const params = new URLSearchParams(useSearch());
  const line = params.get("line") ?? "";
  const strain = (STRAINS as readonly string[]).includes(params.get("strain") ?? "")
    ? (params.get("strain") as Strain)
    : "";

  const products = trpc.catalog.publicProducts.useQuery();
  const all = products.data ?? [];
  const allGroups = groupByLine(all);

  // The Winter Edition is the news, so on this page it comes first.
  const ordered = [
    ...allGroups.filter(g => isWinterLine(g.name)),
    ...allGroups.filter(g => !isWinterLine(g.name)),
  ];
  const groups = ordered
    .filter(g => !line || lineSlug(g.name) === line)
    .map(g => ({
      ...g,
      items: g.items.filter(p => !strain || p.strain === strain),
    }))
    .filter(g => g.items.length > 0);

  const setFilter = (key: "line" | "strain", value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    navigate(qs ? `/products?${qs}` : "/products", { replace: true });
  };

  return (
    <PublicLayout>
      <PageHeader title="Products">
        Three lines, six strains in each, and the Winter Edition on top. Pick
        one to see what's in it and find its lab report.
      </PageHeader>

      <div className="container py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterRow
            label="Line"
            value={line}
            onChange={v => setFilter("line", v)}
            options={[
              { value: "", label: "All lines" },
              ...allGroups.map(g => ({ value: lineSlug(g.name), label: g.name })),
            ]}
          />
          <FilterRow
            label="Type"
            value={strain}
            onChange={v => setFilter("strain", v)}
            options={[
              { value: "", label: "All types" },
              ...STRAINS.map(s => ({ value: s, label: strainLabel(s) })),
            ]}
          />
        </div>

        {products.isLoading ? (
          <p className="mt-12 text-ash">Loading products…</p>
        ) : products.isError ? (
          <p className="mt-12 text-ash">
            The products couldn't be loaded. Reload the page to try again.
          </p>
        ) : groups.length === 0 ? (
          <div className="mt-12 max-w-xl">
            <p className="text-lg text-bone">Nothing matches those two filters.</p>
            <button
              type="button"
              onClick={() => navigate("/products", { replace: true })}
              className="btn btn-line mt-5"
            >
              Show all products
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-16">
            {groups.map(group => {
              const winter = isWinterLine(group.name);
              return (
              <section key={group.name} aria-labelledby={`line-${lineSlug(group.name)}`}>
                {/* A winter line opens on a strip of snowfall instead of a
                    plain rule. */}
                <div
                  className={cn(
                    "relative isolate overflow-hidden border-b border-rule pb-5",
                    winter && "frost panel panel-frost !border px-5 pt-12 md:px-7 md:pb-7 md:pt-14"
                  )}
                >
                  {winter && (
                    <>
                      <Snow density={0.6} className="-z-10" />
                      <FrostEdge />
                    </>
                  )}
                  {winter && <WinterBadge className="relative mb-4" />}
                  <div className="relative flex flex-wrap items-center gap-x-5 gap-y-3">
                    <h2
                      id={`line-${lineSlug(group.name)}`}
                      className={cn("line-name md:!text-[1.5rem]", winter && "is-winter")}
                    >
                      <span>{group.name}</span>
                    </h2>
                    {group.info && (
                      <p className={cn("label", winter ? "text-ice" : "text-gold")}>
                        {group.info.format}
                      </p>
                    )}
                  </div>
                  {group.info && (
                    <p className={cn("relative mt-3 max-w-2xl", winter ? "text-bone/80" : "text-ash")}>
                      {group.info.blurb}
                    </p>
                  )}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
                  {group.items.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </section>
              );
            })}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}

function FilterRow({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(o => (
        <button
          key={o.value || "all"}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className="tag tag-quiet !py-[0.7em]"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
