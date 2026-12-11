import { Embers, FlameFloor, FlameSides } from "@/components/Fire";
import { BrandSection, FaqSection, PackMarks } from "@/components/HomeSections";
import { Lockup } from "@/components/Logo";
import { Pack } from "@/components/Pack";
import { PublicLayout } from "@/components/PublicLayout";
import { ReelVideo } from "@/components/ReelVideo";
import { Flake, FrostEdge, Snow, WinterBadge } from "@/components/Snow";
import {
  accentStyle,
  strainLabel,
  useTitle,
  type CatalogProduct,
  type PublicVideo,
} from "@/lib/catalog";
import { trpc } from "@/lib/trpc";
import { cn } from "@/lib/utils";
import { STRAINS } from "@shared/const";
import { groupByLine, isWinterLine, lineSlug, WINTER_SEASON } from "@shared/lines";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

export default function Home() {
  useTitle("");
  const products = trpc.catalog.publicProducts.useQuery();
  const videos = trpc.videos.publicList.useQuery();

  const all = products.data ?? [];
  const groups = groupByLine(all);
  const featured = videos.data?.find(v => v.featured) ?? null;
  const reels = (videos.data ?? []).filter(v => !v.featured);

  return (
    <PublicLayout>
      <Hero groups={groups.filter(g => !isWinterLine(g.name))} hasWinter={groups.some(g => isWinterLine(g.name))} />
      <WinterSection groups={groups.filter(g => isWinterLine(g.name))} />
      <BrandSection
        strainCount={all.length}
        lineCount={groups.length}
        video={featured}
      />
      <Lineup groups={groups} loading={products.isLoading} />
      {reels.length > 0 && <Reels videos={reels} />}
      <PackMarks />
      <ReportFinder />
      <FaqSection />
    </PublicLayout>
  );
}

type Group = ReturnType<typeof groupByLine<CatalogProduct>>[number];

/* ─── Hero ──────────────────────────────────────────────────────────────────
   The front of the box, at page size: charred wood, fire up both sides, the
   lockup in the middle. The three packs stand in the flames along the bottom,
   one from each line, and each is the way into its line. */

function Hero({ groups, hasWinter }: { groups: Group[]; hasWinter: boolean }) {
  /* One stand per line, showing its first strains' pouches. The singles are
     narrow, so that line fans out three of them where the others show one. */
  const face = (group: Group | undefined, height: string, count = 1) => {
    if (!group || group.items.length === 0) return null;
    const items = group.items.slice(0, count);
    return {
      line: group.name,
      slug: lineSlug(group.name),
      accent: items[0].accentColor,
      srcs: items.map(p => p.imageUrl).filter((s): s is string => Boolean(s)),
      height,
    };
  };
  type Face = NonNullable<ReturnType<typeof face>>;
  const present = (f: Face | null): f is Face => f !== null;

  // Two pouches stand to the left of the lockup, the fan of singles to the
  // right. On a phone the same three line up in one row under it.
  const left = [
    face(groups[1], "clamp(128px, 19.4vw, 300px)"),
    face(groups[0], "clamp(146px, 22vw, 340px)"),
  ].filter(present);
  const right = [face(groups[2], "clamp(124px, 20vw, 300px)", 3)].filter(present);

  return (
    <section className="char relative isolate overflow-hidden border-b border-rule">
      <FlameSides />
      <FlameFloor />
      <Embers />
      {/* Fire and ice: while the Winter Edition is the news, it snows on
          the fire too. */}
      {WINTER_SEASON && hasWinter && <Snow density={0.45} />}
      {/* A dark pool behind the text so it never fights the wood grain. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(46%_56%_at_50%_40%,rgba(0,0,0,0.8),transparent_80%)]"
      />

      <div className="container relative grid !max-w-[1380px] grid-cols-[auto_auto] items-end justify-center gap-x-4 gap-y-10 pb-9 pt-9 sm:gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)_minmax(0,1fr)] lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,440px)_minmax(0,1fr)] xl:gap-x-8 lg:pb-12 lg:pt-14">
        <div className="col-span-2 text-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:pb-16">
          {hasWinter && (
            <a
              href="#winter"
              className="tag tag-winter mb-6 hover:!bg-ice hover:!text-black"
            >
              <Flake className="text-ice" />
              New: Winter Edition
            </a>
          )}
          <h1>
            <Lockup
              eager
              alt="Gas Light. Premium Gas Only."
              className="mx-auto h-auto w-[min(60vw,270px)] lg:w-[320px]"
            />
          </h1>
          <p className="mx-auto mt-6 max-w-[34rem] text-balance text-lg text-bone/90 md:text-xl">
            Indoor exotic, rolled three ways: hash holes, diamond-infused
            pre-rolls and straight flower. Every batch is lab tested.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="btn btn-fire w-full max-w-xs whitespace-nowrap sm:w-auto sm:!px-5"
            >
              See the lineup
            </Link>
            <Link
              href="/lab-reports"
              className="btn btn-line w-full max-w-xs whitespace-nowrap sm:w-auto sm:!px-5"
            >
              Find a lab report
            </Link>
          </div>
        </div>

        <HeroStand items={left} className="lg:col-start-1 lg:row-start-1 lg:justify-self-end" />
        <HeroStand items={right} className="lg:col-start-3 lg:row-start-1 lg:justify-self-start" />
      </div>
    </section>
  );
}

function HeroStand({
  items,
  className,
}: {
  items: { line: string; slug: string; accent: string | null; srcs: string[]; height: string }[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex items-end gap-4 sm:gap-10 lg:gap-7", className)}>
      {items.map(item => (
        <li key={item.slug} style={accentStyle(item.accent)}>
          {/* w-min: the pack sets the width, and the tag wraps to fit under it. */}
          <Link
            href={`/products?line=${item.slug}`}
            aria-label={item.line}
            className="group flex w-min flex-col items-center"
          >
            <span className="relative block">
              <span className="glow absolute -inset-x-[35%] -bottom-[8%] top-[45%]" aria-hidden />
              <span className="relative flex items-end transition-transform duration-300 ease-out group-hover:-translate-y-2">
                {item.srcs.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    style={{ height: item.height }}
                    // Overlapped like a hand of cards, the middle one in front.
                    className={cn(
                      "relative w-auto max-w-none drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)]",
                      i > 0 && "-ml-[14%]",
                      item.srcs.length === 3 && i === 1 && "z-10 -translate-y-[4%]"
                    )}
                  />
                ))}
              </span>
            </span>
            <span className="tag mt-4 justify-center !whitespace-normal !px-[0.7em] text-center !text-[0.56rem] !tracking-[0.1em] group-hover:bg-accent group-hover:text-black sm:!px-[0.9em] sm:!text-[0.68rem] sm:!tracking-[0.14em]">
              {item.line.replace(/^THC\s+/i, "")}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ─── Winter Edition ────────────────────────────────────────────────────────
   The seasonal drop, right under the hero: the fire gives way to ice. One
   card per winter line, led by its display box, with the six pouches under
   it as the way into each strain. */

function WinterSection({ groups }: { groups: Group[] }) {
  if (groups.length === 0) return null;
  const strainCount = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section
      id="winter"
      aria-labelledby="winter-title"
      className="frost relative isolate scroll-mt-20 overflow-hidden border-b border-rule"
    >
      <Snow />
      <FrostEdge />
      <div className="container relative py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <WinterBadge />
          <h2 id="winter-title" className="text-iced mt-6 text-balance text-6xl md:text-8xl">
            Winter Edition
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-bone/90 md:text-xl">
            {strainCount} new strains for the cold months, in packs gone to ice:
            frosted singles of straight indoor exotic, and diamond-infused
            pre-rolls in an iced-over jug.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {groups.map(group => {
            // The display box leads the card when the line has one.
            const lead = group.items.find(p => p.altImageUrl) ?? group.items[0];
            const leadSrc = lead.altImageUrl ?? lead.imageUrl;
            return (
              <article
                key={group.name}
                className="panel panel-frost flex flex-col overflow-hidden bg-black/55 backdrop-blur-[2px]"
              >
                <div className="grid flex-1 gap-6 p-6 sm:grid-cols-[minmax(0,200px)_1fr] md:p-8">
                  <Link
                    href={`/products/${lead.slug}`}
                    aria-label={`${lead.name}, ${group.name}`}
                    className="group relative mx-auto block w-[60%] max-w-[220px] sm:w-full"
                  >
                    <span className="glow-ice absolute -inset-x-[20%] -bottom-[6%] top-[25%]" aria-hidden />
                    {leadSrc && (
                      <img
                        src={leadSrc}
                        alt=""
                        loading="lazy"
                        className="relative h-auto w-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
                      />
                    )}
                  </Link>
                  <div className="flex flex-col justify-center">
                    <h3 className="line-name is-winter">
                      <Link href={`/products?line=${lineSlug(group.name)}`}>
                        {group.name.replace(/^Winter Edition\s+/i, "")}
                      </Link>
                    </h3>
                    {group.info && (
                      <>
                        <p className="label mt-4 text-ice">{group.info.format}</p>
                        <p className="mt-3 text-bone/80">{group.info.blurb}</p>
                      </>
                    )}
                    <Link
                      href={`/products?line=${lineSlug(group.name)}`}
                      className="btn btn-ice mt-6 self-start"
                    >
                      See the {group.items.length} strains
                    </Link>
                  </div>
                </div>

                <ul className="grid grid-cols-3 gap-x-2 gap-y-5 border-t border-rule bg-black/40 px-4 py-6 sm:grid-cols-6">
                  {group.items.map(p => (
                    <li key={p.id} style={accentStyle(p.accentColor)}>
                      <Link href={`/products/${p.slug}`} className="group block text-center">
                        <Pack
                          src={p.imageUrl}
                          alt={`${p.name} pack`}
                          className="mx-auto aspect-auto h-[110px] w-full transition-transform duration-300 ease-out group-hover:-translate-y-1"
                        />
                        <span className="strain mt-3 block text-[1.05rem] text-accent">
                          {p.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Lineup ────────────────────────────────────────────────────────────── */

function Lineup({ groups, loading }: { groups: Group[]; loading: boolean }) {
  return (
    <section className="container py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="text-5xl text-bone md:text-7xl">The lineup</h2>
        <nav aria-label="Browse by type" className="flex flex-wrap gap-2">
          {STRAINS.map(type => (
            <Link key={type} href={`/products?strain=${type}`} className="tag tag-quiet">
              {strainLabel(type)}
            </Link>
          ))}
          <Link href="/products" className="tag tag-quiet">
            All products
          </Link>
        </nav>
      </div>

      {loading ? (
        <p className="mt-10 text-ash">Loading the lineup…</p>
      ) : groups.length === 0 ? (
        <p className="mt-10 max-w-xl text-ash">
          The lineup is being loaded. Check back shortly.
        </p>
      ) : (
        <div className="mt-10 space-y-6 md:space-y-8">
          {groups.map(group => {
            const winter = isWinterLine(group.name);
            return (
            <div
              key={group.name}
              className={cn("panel relative isolate overflow-hidden", winter && "panel-frost")}
            >
              {winter && <Snow density={0.35} className="-z-10" />}
              <div className="grid lg:grid-cols-[290px_1fr]">
                <div
                  className={cn(
                    "relative flex flex-col justify-center overflow-hidden border-b border-rule p-6 md:p-8 lg:border-b-0 lg:border-r",
                    winter ? "frost" : "char"
                  )}
                >
                  {winter && <FrostEdge />}
                  {winter && <WinterBadge className="relative mb-4 self-start" />}
                  {lineSlug(group.name) === "gusherz" && (
                    <img
                      src="/brand/hash-hole.webp"
                      alt="Hash Hole"
                      width={1100}
                      height={778}
                      loading="lazy"
                      className="mb-5 h-auto w-40"
                    />
                  )}
                  {/* The line name the way the pack prints it: wide capitals
                      in an outlined box. */}
                  <h3 className={cn("line-name relative", winter && "is-winter")}>
                    <Link href={`/products?line=${lineSlug(group.name)}`}>{group.name}</Link>
                  </h3>
                  {group.info && (
                    <>
                      <p className={cn("label mt-4", winter ? "text-ice" : "text-gold")}>
                        {group.info.format}
                      </p>
                      <p className="mt-3 text-ash">{group.info.blurb}</p>
                    </>
                  )}
                </div>

                <ul className="no-scrollbar flex snap-x gap-1 self-center overflow-x-auto px-4 py-7 md:grid md:grid-cols-3 md:gap-x-2 md:gap-y-8 md:overflow-visible md:px-6 md:py-9 xl:grid-cols-6">
                  {group.items.map(p => (
                    <li
                      key={p.id}
                      className="w-[38vw] max-w-[170px] shrink-0 snap-start md:w-auto md:max-w-none"
                      style={accentStyle(p.accentColor)}
                    >
                      <Link href={`/products/${p.slug}`} className="group block text-center">
                        <Pack
                          src={p.imageUrl}
                          alt={`${p.name} pack`}
                          className="mx-auto aspect-auto h-[190px] w-full transition-transform duration-300 ease-out group-hover:-translate-y-1.5 md:h-[230px]"
                        />
                        <span className="strain mt-5 block text-[1.5rem] text-accent">
                          {p.name}
                        </span>
                        <span className="label mt-1.5 block !text-[0.62rem] text-ash">
                          {strainLabel(p.strain)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ─── Reels ─────────────────────────────────────────────────────────────── */

function Reels({ videos }: { videos: PublicVideo[] }) {
  return (
    <section className="char border-y border-rule py-16 md:py-20">
      <div className="container">
        <h2 className="text-5xl text-bone md:text-7xl">On camera</h2>
      </div>
      <ul className="no-scrollbar container mt-8 flex snap-x gap-4 overflow-x-auto pb-2">
        {videos.map(v => (
          <li key={v.id} className="w-[68vw] max-w-[300px] shrink-0 snap-start">
            <div className="panel overflow-hidden">
              <ReelVideo src={v.fileUrl} poster={v.posterUrl} title={v.title} />
            </div>
            <p className="label mt-3 text-bone">{v.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ─── Report finder ─────────────────────────────────────────────────────── */

function ReportFinder() {
  const [, navigate] = useLocation();
  const [query, setQuery] = useState("");

  return (
    <section className="container">
      <div className="panel panel-accent char relative isolate overflow-hidden">
        <FlameSides />
        <FlameFloor low />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,rgba(0,0,0,0.8),transparent_85%)]"
        />
        <div className="relative mx-auto max-w-2xl px-6 pb-20 pt-12 text-center md:pb-24 md:pt-16">
          <h2 className="text-balance text-5xl text-bone md:text-6xl">
            Got a pack in your hand?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-bone/85">
            Scan the QR code on the back, or type the strain or the batch
            number printed there, and read the certificate of analysis.
          </p>
          <form
            className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
            onSubmit={e => {
              e.preventDefault();
              const q = query.trim();
              navigate(q ? `/lab-reports?q=${encodeURIComponent(q)}` : "/lab-reports");
            }}
          >
            <label className="sr-only" htmlFor="home-report-search">
              Strain or batch number
            </label>
            <input
              id="home-report-search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Blue Dream, or GL090426GP"
              className="field flex-1"
            />
            <button type="submit" className="btn btn-fire">
              <Search className="h-4.5 w-4.5" />
              Find report
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
