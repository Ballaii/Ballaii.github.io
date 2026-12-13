import { useEffect, useMemo, useRef, useState } from "react";
import {
  antiCheatResearch,
  countdown,
  divineHarvest,
  divineHarvestLegacy,
  pageMeta,
  pages,
  projectPageIds,
  projects,
  routeIds,
  skillGroups,
  storeItems,
  timeline,
} from "./data.js";
import { assetProducts } from "./storeData.js";
import { fetchCommerceState, recordStoreEvent } from "./commerceApi.js";
import { formatCurrency, formatPromotionEnd, getProductLabels, getProductPricing, mergeCommerceState } from "./storeUtils.js";

const publicOrigin = "https://ballai.dev";
const commerceApiOrigin = "https://api.ballai.dev";

function assetPath(path) {
  return path?.startsWith("assets/") ? `/${path}` : path;
}

function pathForPage(pageId) {
  if (pageId === "home") return "/";
  if (projectPageIds.includes(pageId)) return `/projects/${pageId}`;
  return `/${pageId}`;
}

function pageIdForPath(pathname) {
  const path = decodeURIComponent(pathname.replace(/\/+$/, "") || "/");
  if (path === "/") return "home";
  if (path.startsWith("/projects/")) {
    const projectId = path.slice("/projects/".length);
    if (projectPageIds.includes(projectId)) return projectId;
  }
  if (path === "/store") return "store";
  if (path.startsWith("/store/")) return `store/${path.slice("/store/".length)}`;
  const pageId = path.slice(1);
  return routeIds.includes(pageId) ? pageId : "home";
}

function legacyHashPageId() {
  const hash = window.location.hash.slice(1);
  return routeIds.includes(hash) || hash.startsWith("store/") ? hash : null;
}

function currentPageId() {
  return legacyHashPageId() ?? pageIdForPath(window.location.pathname);
}

function useHashPage() {
  const [page, setPage] = useState(currentPageId);

  useEffect(() => {
    const legacyPage = legacyHashPageId();
    if (legacyPage) {
      window.history.replaceState(null, "", pathForPage(legacyPage));
      setPage(legacyPage);
    }
    const handleNavigation = () => setPage(pageIdForPath(window.location.pathname));
    window.addEventListener("popstate", handleNavigation);
    window.addEventListener("hashchange", handleNavigation);
    return () => {
      window.removeEventListener("popstate", handleNavigation);
      window.removeEventListener("hashchange", handleNavigation);
    };
  }, []);

  return page;
}

function goTo(pageId) {
  window.history.pushState(null, "", pathForPage(pageId));
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "instant" });
}

function InternalLink({ pageId, children, onClick, ...props }) {
  return (
    <a
      {...props}
      href={pathForPage(pageId)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        goTo(pageId);
      }}
    >
      {children}
    </a>
  );
}

function useCommerceCatalog() {
  const [remoteProducts, setRemoteProducts] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchCommerceState(controller.signal)
      .then((products) => setRemoteProducts(Object.fromEntries(products.map((product) => [product.id, { ...product, mediaBaseUrl: commerceApiOrigin }]))))
      .catch((error) => {
        if (import.meta.env.DEV && error.name !== "AbortError") {
          console.info("Using static commerce fallback:", error.message);
        }
      });
    return () => controller.abort();
  }, []);

  return useMemo(() => {
    const staticById = Object.fromEntries(assetProducts.map((product) => [product.id, product]));
    const dynamicProducts = remoteProducts ? Object.values(remoteProducts).filter((product) => !staticById[product.id]).map((product) => ({ ...mergeCommerceState({ id: product.id, slug: product.slug, imageAlt: product.title, gallery: [], platforms: {}, labels: [], features: [], technicalInfo: [], detailSections: [] }, product), pageId: `store/${product.slug}` })) : [];
    const mergedAssets = assetProducts.map((product) => mergeCommerceState(product, remoteProducts?.[product.id]));
    const games = storeItems.filter((item) => item.category === "games");
    const visibleGames = games;
    const publicAssets = mergedAssets
      .filter((product) => product.visibility !== "hidden")
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    return { assetProducts: [...mergedAssets, ...dynamicProducts], storeItems: [...visibleGames, ...publicAssets, ...dynamicProducts] };
  }, [remoteProducts]);
}

function setMeta(name, content) {
  const selector = `meta[name="${name}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}

function setPropertyMeta(property, content) {
  const selector = `meta[property="${property}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("property", property);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}

function usePageSeo(pageId, products) {
  useEffect(() => {
    const product = products.find((item) => item.pageId === pageId);
    const meta = pageMeta[pageId] ?? (product ? {
      title: product.seoTitle ?? `${product.title} | Ballai`,
      description: product.description,
      image: `${publicOrigin}/${product.image}`,
    } : pageMeta.home);
    const pageUrl = `${publicOrigin}${pathForPage(pageId)}`;
    const socialImage = meta.image ?? `${publicOrigin}/assets/project-divine-harvest.webp`;
    document.title = meta.title;
    setMeta("description", meta.description);
    setMeta("twitter:title", meta.title);
    setMeta("twitter:description", meta.description);
    setMeta("twitter:image", socialImage);
    setPropertyMeta("og:title", meta.title);
    setPropertyMeta("og:description", meta.description);
    setPropertyMeta("og:url", pageUrl);
    setPropertyMeta("og:image", socialImage);
    document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", pageUrl);
  }, [pageId, products]);
}

function Header({ activePage }) {
  const activeTab = projectPageIds.includes(activePage) ? "projects" : activePage.startsWith("store/") ? "store" : activePage;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <InternalLink className="brand" pageId="home" aria-label="Go to homepage">
          <span>Ballai Fokt Jeno</span>
          <small>ballai.dev</small>
        </InternalLink>
        <nav className="tabs" aria-label="Portfolio sections">
          {pages.map((page) => (
            <InternalLink
              className={`tab ${activeTab === page.id ? "active" : ""}`}
              key={page.id}
              pageId={page.id}
            >
              {page.label}
            </InternalLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Home() {
  return (
    <main>
      <section className="hero-page">
        <div className="hero-copy">
          <p className="hero-role">ballai.dev</p>
          <h1>I build games and useful software.</h1>
          <p className="lead">
            Gameplay systems, tools, simulations, and practical apps with a focus on clear execution.
          </p>
        </div>
      </section>

      <section className="content-band experience-band">
        <div className="section-heading">
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.title}>
              <div>
                <p className="item-date">{item.date}</p>
                <h3>{item.title}</h3>
                <p className="muted">{item.place}</p>
              </div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProductLabels({ product }) {
  const labels = getProductLabels(product);
  if (labels.length === 0) {
    return null;
  }

  return (
    <div className="product-labels" aria-label="Product labels">
      {labels.map((label) => (
        <span key={label}>{label}</span>
      ))}
    </div>
  );
}

function ProductPrice({ product, compact = false }) {
  const pricing = getProductPricing(product);
  const saleEnd = pricing.promotionActive ? formatPromotionEnd(product.promotion.endsAt) : null;

  return (
    <div className={`product-price ${compact ? "compact" : ""}`}>
      {pricing.promotionActive ? <span className="discount-badge">{pricing.discountPercent}% OFF</span> : null}
      <div className="price-line">
        {pricing.promotionActive ? <s>{formatCurrency(pricing.basePrice, product.currency)}</s> : null}
        <strong>
          {formatCurrency(pricing.currentPrice, product.currency)}
          {product.priceSuffix ? <small> {product.priceSuffix}</small> : null}
        </strong>
      </div>
      {saleEnd ? <small className="sale-end">Sale ends {saleEnd}</small> : null}
    </div>
  );
}

function Store({ items }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const searchableText = [item.title, item.kind, item.description ?? item.text, ...item.tags].join(" ").toLowerCase();
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
  const storeSections = [
    ["Games", filteredItems.filter((item) => item.category === "games")],
    ["Assets", filteredItems.filter((item) => item.category === "assets")],
  ].filter(([, items]) => items.length > 0);

  useEffect(() => {
    recordStoreEvent({ eventType: "store_view" });
  }, []);

  useEffect(() => {
    if (!normalizedQuery) return undefined;
    const timeout = window.setTimeout(() => recordStoreEvent({ eventType: "search" }), 500);
    return () => window.clearTimeout(timeout);
  }, [normalizedQuery]);

  return (
    <main>
      <section className="content-band store-page">
        <div className="section-heading wide">
          <h1>Store</h1>
          <p className="lead">Games, Unity tools, and pixel-art assets built from real production work.</p>
        </div>
        <div className="store-controls">
          <label>
            <span>Search</span>
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search store"
              type="search"
              value={query}
            />
          </label>
          <label>
            <span>Filter</span>
            <select onChange={(event) => { setCategory(event.target.value); recordStoreEvent({ eventType: "store_filter", category: event.target.value }); }} value={category}>
              <option value="all">All items</option>
              <option value="games">Games</option>
              <option value="assets">Assets</option>
            </select>
          </label>
        </div>
        {storeSections.map(([title, items]) => (
          <section className="store-section" key={title}>
            <h2>{title}</h2>
            <div className="store-grid">
              {items.map((item) => (
                <article className={`store-card ${item.category} ${item.kind === "Unity Asset" ? "unity-asset" : ""}`} key={item.title}>
                  <InternalLink className="store-art" pageId={item.pageId} aria-label={`Open ${item.title}`}>
                    <img src={assetPath(item.image)} alt={item.imageAlt} loading="lazy" />
                  </InternalLink>
                  <div className="store-copy">
                    <div>
                      <p className="project-type">{item.kind}</p>
                      {item.basePrice !== undefined ? <ProductLabels product={item} /> : null}
                      <h3>
                        <InternalLink className="store-title-link" pageId={item.pageId}>{item.title}</InternalLink>
                      </h3>
                      <p>{item.description ?? item.text}</p>
                    </div>
                    <div className="tag-list">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="store-footer">
                      {item.basePrice !== undefined ? (
                        <ProductPrice compact product={item} />
                      ) : (
                        <span className="price-line"><strong>{item.price}</strong></span>
                      )}
                      <InternalLink className="primary-action" pageId={item.pageId}>
                        {item.category === "assets" ? "View product" : "Open game page"}
                      </InternalLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        {storeSections.length === 0 ? <p className="empty-store">No products match that search.</p> : null}
      </section>
    </main>
  );
}

function AssetMediaGallery({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const heroMedia = product.gallery.find((item) => item.src === product.heroImage) ?? {
    src: product.heroImage,
    alt: product.imageAlt,
  };
  const media = [
    { type: "image", label: "Overview", ...heroMedia },
    ...(product.youtubeVideoId
      ? [{
          type: "video",
          label: "Demo",
          videoId: product.youtubeVideoId,
          thumbnail: `https://img.youtube.com/vi/${product.youtubeVideoId}/hqdefault.jpg`,
        }]
      : []),
    ...product.gallery
      .filter((item) => item.src !== product.heroImage)
      .map((item, index) => ({ type: "image", label: `Image ${index + 1}`, ...item })),
  ];
  const selectedMedia = media[selectedIndex] ?? media[0];

  useEffect(() => {
    setSelectedIndex(0);
  }, [product.id]);

  return (
    <div className="asset-media-gallery" aria-label={`${product.title} product media`}>
      <div className={`asset-media-stage ${product.slug === "scythe-ui" ? "pixel-media" : ""}`}>
        {selectedMedia.type === "video" ? (
          <VideoFrame title={`${product.title} product demonstration`} videoId={selectedMedia.videoId} />
        ) : (
          <img src={assetPath(selectedMedia.src)} alt={selectedMedia.alt} loading={selectedIndex === 0 ? "eager" : "lazy"} />
        )}
      </div>
      {media.length > 1 ? (
        <div className="asset-media-thumbnails" aria-label="Product media selection">
          {media.map((item, index) => (
            <button
              aria-label={`Show ${item.label}`}
              aria-pressed={selectedIndex === index}
              className={selectedIndex === index ? "active" : ""}
              key={`${item.type}-${item.src ?? item.videoId}`}
              onClick={() => setSelectedIndex(index)}
              type="button"
            >
              <img src={assetPath(item.type === "video" ? item.thumbnail : item.src)} alt="" loading="lazy" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

const purchaseChannelContent = {
  direct: {
    label: "Buy Direct",
    comingSoon: "Direct purchase",
  },
  itch: {
    label: "Buy on itch.io",
    comingSoon: "itch.io",
  },
  unity: {
    label: "Unity Asset Store",
    comingSoon: "Unity Asset Store",
  },
};

function PurchaseChannels({ product }) {
  return (
    <div className="purchase-channels">
      {Object.entries(product.platforms).map(([platformId, platform]) => {
        const content = purchaseChannelContent[platformId];
        if (!content) {
          return null;
        }

        if (platform.status === "available" && platform.url) {
          return (
            <a
              className="purchase-channel available"
              href={platform.url}
              key={platformId}
              onClick={() => recordStoreEvent({ eventType: "marketplace_click", productId: product.id, platform: platformId })}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>{content.label}</span>
              <small>Available now</small>
            </a>
          );
        }

        const statusLabel = platform.status === "pending-review"
          ? "Pending review"
          : platform.status === "unavailable"
            ? "Unavailable"
            : "Coming soon";
        return (
          <button className="purchase-channel" disabled key={platformId} type="button">
            <span>{content.comingSoon}</span>
            <small>{statusLabel}</small>
          </button>
        );
      })}
    </div>
  );
}

function ProductPage({ product }) {
  useEffect(() => {
    if (product.visibility !== "hidden") {
      recordStoreEvent({ eventType: "product_view", productId: product.id });
    }
  }, [product.id, product.visibility]);

  if (product.visibility === "hidden") {
    return (
      <main>
        <section className="content-band unavailable-product">
          <h1>Product unavailable</h1>
          <p>This product is not currently listed in the Ballai Store.</p>
          <InternalLink className="secondary-action" pageId="store">Back to Store</InternalLink>
        </section>
      </main>
    );
  }

  return (
    <main>
      <article className="asset-product-page">
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <InternalLink pageId="store">Store</InternalLink>
          <span aria-hidden="true">/</span>
          <span>{product.title}</span>
        </nav>

        <section className="asset-product-hero">
          <div className="asset-product-media">
            <AssetMediaGallery product={product} />
          </div>

          <aside className="asset-product-summary">
            <img className="asset-product-logo" src={assetPath(product.image)} alt={product.imageAlt} />
            <div>
              <h1>{product.title}</h1>
              <p className="asset-product-kind">{product.kind}</p>
            </div>
            <ProductLabels product={product} />
            <p className="asset-product-description">{product.description}</p>
            <ProductPrice product={product} />
            <div className="tag-list">
              {product.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="purchase-heading">
              <h2>Purchase options</h2>
              <p>Availability is shown per marketplace.</p>
            </div>
            <PurchaseChannels product={product} />
          </aside>
        </section>

        <div className="asset-product-content">
          <section className="asset-copy-section">
            <h2>About This Asset</h2>
            <p>{product.longDescription}</p>
          </section>

          <section className="asset-copy-section">
            <h2>Features</h2>
            <ul className="asset-feature-list">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          {product.detailSections?.map((section) => (
            <section className="asset-copy-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}

          <section className="asset-copy-section technical-package">
            <h2>Technical and Package Information</h2>
            <dl>
              {product.technicalInfo.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <InternalLink className="secondary-action back-to-store" pageId="store">Back to Store</InternalLink>
        </div>
      </article>
    </main>
  );
}

function Projects() {
  return (
    <main>
      <section className="content-band">
        <div className="section-heading wide">
          <h1>Projects</h1>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.accent} ${project.featured ? "featured" : ""}`} key={project.id}>
              <div className={`project-graphic${project.upcoming || project.badge ? " project-graphic-upcoming" : ""}`}>
                {project.badge && project.image ? (
                  <div className="upcoming-project-art upcoming-project-art--image">
                    <img src={assetPath(project.image)} alt={project.imageAlt} loading="lazy" />
                    <span className="upcoming-project-status">{project.badge}</span>
                  </div>
                ) : project.image ? (
                  <img
                    src={assetPath(project.image)}
                    alt={project.imageAlt}
                    loading={project.featured ? "eager" : "lazy"}
                    fetchPriority={project.featured ? "high" : undefined}
                  />
                ) : (
                  <div className="upcoming-project-art" role="img" aria-label={`${project.name} – upcoming game`}>
                    <span className="upcoming-project-mark">{project.graphicTitle}</span>
                    <span className="upcoming-project-subtitle">{project.graphicSubtitle}</span>
                    <span className="upcoming-project-status">COMING SOON</span>
                  </div>
                )}
              </div>
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h2>{project.name}</h2>
                <p>{project.summary}</p>
                {projectPageIds.includes(project.id) && (
                  <InternalLink className="inline-link" pageId={project.id}>
                    {project.id === "ai-anticheat" ? "Research page" : "Game page"}
                  </InternalLink>
                )}
                {project.href && (
                  <a className="inline-link" href={project.href} rel="noopener" target="_blank">
                    {project.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function AntiCheatPage() {
  const research = antiCheatResearch;

  return (
    <main className="research-page">
      <article>
        <header className="research-hero">
          <div className="research-banner">
            <img src={assetPath(research.banner)} alt={research.bannerAlt} fetchPriority="high" />
          </div>
          <div className="research-hero-copy">
            <p className="project-type">Ongoing independent research</p>
            <h1>{research.title}</h1>
            <p className="research-positioning">Behavior-first analysis. Human review always.</p>
            <p className="lead">{research.lead}</p>
          </div>
        </header>

        <section className="research-principle" aria-labelledby="research-principle-title">
          <h2 id="research-principle-title">The operating principle</h2>
          <p>{research.principle}</p>
        </section>

        <section className="research-section" aria-labelledby="research-workflow-title">
          <div className="research-heading">
            <h2 id="research-workflow-title">From demo to review</h2>
            <p>The workflow keeps raw observations, learned scores, and human interpretation separate.</p>
          </div>
          <ol className="research-pipeline">
            {research.workflow.map((stage) => (
              <li key={stage.title}>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="research-section" aria-labelledby="research-results-title">
          <div className="research-heading">
            <h2 id="research-results-title">What the current experiments show</h2>
            <p>Measured results are useful as research-ranking evidence, not as proof of cheating.</p>
          </div>
          <dl className="research-metrics">
            {research.metrics.map(([value, label]) => (
              <div key={label}>
                <dd>{value}</dd>
                <dt>{label}</dt>
              </div>
            ))}
          </dl>
          <div className="research-figures">
            <figure>
              <img
                src="/assets/ai-anticheat-m5-pr-curves.webp"
                alt="Precision recall curves comparing the TCN512 and GRU512 M5 temporal models across ten folds"
                loading="lazy"
              />
              <figcaption>Ten-fold M5 precision-recall audit. TCN512 leads the current temporal comparison.</figcaption>
            </figure>
            <figure>
              <img
                src="/assets/ai-anticheat-controlled-timeline.webp"
                alt="Controlled Dust2 session timeline showing shots, damage, kills, and the instrumented multi-assistance interval"
                loading="lazy"
              />
              <figcaption>Identifier-free controlled-session timeline used to align instrumentation with demo events.</figcaption>
            </figure>
          </div>
          <div className="research-findings">
            {research.findings.map((finding) => (
              <p key={finding}>{finding}</p>
            ))}
          </div>
        </section>

        <section className="research-boundary" aria-labelledby="research-boundary-title">
          <div>
            <h2 id="research-boundary-title">What the results do not prove</h2>
            <p>These limits are part of the research result, not footnotes to it.</p>
          </div>
          <ul>
            {research.limitations.map((limitation) => (
              <li key={limitation}>{limitation}</li>
            ))}
          </ul>
        </section>

        <section className="research-next" aria-labelledby="research-next-title">
          <h2 id="research-next-title">Next validation gate</h2>
          <ul>
            {research.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <InternalLink className="secondary-action" pageId="projects">Back to projects</InternalLink>
        </section>
      </article>
    </main>
  );
}

function VideoFrame({ title, videoId, autoplay = false }) {
  return (
    <div className="video-frame">
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        src={`https://www.youtube.com/embed/${videoId}${autoplay ? "?autoplay=1" : ""}`}
        title={title}
      />
    </div>
  );
}

function MediaCarousel({ game }) {
  const railRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [playTrailer, setPlayTrailer] = useState(false);
  const slides = [
    {
      label: "Trailer",
      src: game.trailerPoster ?? game.logo,
    },
    ...game.screenshots.map((shot, index) => ({
      label: `Screenshot ${index + 1}`,
      src: shot.src,
    })),
  ];

  const moveToSlide = (index) => {
    const rail = railRef.current;
    const slide = rail.children[index];
    rail.scrollTo({ left: slide.offsetLeft - rail.firstElementChild.offsetLeft });
  };

  const trackSlide = (event) => {
    const rail = event.currentTarget;
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    const index = Math.round(rail.scrollLeft / step);
    setActiveSlide(index);
    if (index !== 0) setPlayTrailer(false);
  };

  return (
    <div className="media-carousel" aria-label={`${game.title} media carousel`}>
      <div className="media-rail" ref={railRef} onScroll={trackSlide}>
        <figure className="media-slide media-video">
          {game.trailerPoster && !playTrailer ? (
            <button type="button" className="trailer-preview" onClick={() => setPlayTrailer(true)} aria-label={`Play ${game.title} trailer`}>
              <img src={assetPath(game.trailerPoster)} alt="" fetchPriority="high" />
              <span aria-hidden="true">&#9654; Play trailer</span>
            </button>
          ) : (
            <VideoFrame title={`${game.title} trailer`} videoId={game.trailer} autoplay={playTrailer} />
          )}
        </figure>
        {game.screenshots.map((shot) => (
          <figure className="media-slide" key={shot.src}>
            <img src={assetPath(shot.src)} alt={shot.alt} loading="lazy" />
          </figure>
        ))}
      </div>
      <div className="media-dots" aria-label="Media shortcuts">
        {slides.map((slide, index) => (
          <button key={slide.label} onClick={() => moveToSlide(index)} type="button" aria-label={`Show ${slide.label}`} aria-pressed={activeSlide === index}>
            <img src={assetPath(slide.src)} alt="" loading="lazy" />
            {index === 0 && <span>Trailer</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function GamePage({ game }) {
  return (
    <main>
      <section className={`game-detail ${game.theme}`}>
        <section className="game-detail-hero">
          <div className="game-detail-media">
            <MediaCarousel game={game} />
            <section className="hero-about">
              <h2>About This Game</h2>
              <p>{game.about}</p>
              {game.originalGame && (
                <InternalLink className="inline-source" pageId={game.originalGame}>Explore the original Divine Harvest</InternalLink>
              )}
            </section>
            <section className="hero-features">
              <h2>{game.featuresTitle ?? "Game Features"}</h2>
              <ul className="feature-list">
                {game.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="game-detail-summary">
            <div className="game-logo-panel">
              <img src={assetPath(game.logo)} alt={game.logoAlt} />
            </div>
            {game.kicker && <p className="game-kicker">{game.kicker}</p>}
            <h1>{game.title}</h1>
            <p>{game.lead}</p>
            <p className="game-short">{game.shortDescription}</p>
            <div className="game-meta">
              {game.meta.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className="tag-list">
              {game.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a className="primary-action summary-action" href={game.actionUrl} rel="noopener" target="_blank">
              {game.actionLabel}
            </a>
          </aside>
        </section>

        <section className="play-strip">
          <div>
            <h2>{game.playTitle}</h2>
            <p>{game.playDescription}</p>
          </div>
          <div className="play-actions">
            <span>{game.actionMeta}</span>
            <a className="primary-action" href={game.actionUrl} rel="noopener" target="_blank">
              {game.actionLabel}
            </a>
          </div>
        </section>

        <section className="detail-grid">
          <div className="detail-main">
            <details className="tech-details">
              <summary>Technical details</summary>
              <div className="tech-details-body">
                <p>{game.technicalIntro}</p>
                {game.devlog && (
                  <a className="inline-source" href={game.devlog} rel="noopener" target="_blank">Read the development log</a>
                )}
                <div className="feature-grid systems-grid">
                  {game.systems.map((system) => (
                    <article className="tech-note" key={system.title}>
                      <h2>{system.title}</h2>
                      <p>{system.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </details>
          </div>

          {game.sideFeatures && (
            <aside className="detail-side">
              <section className="side-panel">
                <h2>Features</h2>
                <ul className="side-list">
                  {game.sideFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
              {game.praise && <PraisePanel game={game} />}
              {game.requirements && <RequirementsPanel game={game} />}
            </aside>
          )}
        </section>
      </section>
    </main>
  );
}

function RequirementsPanel({ game }) {
  return (
    <section className="side-panel">
      <h2>System Requirements</h2>
      <div className="requirement-list">
        {game.requirements.map((requirement) => (
          <p key={requirement}>{requirement}</p>
        ))}
      </div>
    </section>
  );
}

function PraisePanel({ game }) {
  return (
    <section className="side-panel">
      <h2>Early Comments</h2>
      <div className="quote-grid compact-quotes">
        {game.praise.map((item) => (
          <article className="quote-card" key={`${item.author}-${item.text}`}>
            <p>"{item.text}"</p>
            <span>{item.author}</span>
          </article>
        ))}
      </div>
      <a className="inline-source" href={game.sourceUrl} rel="noopener" target="_blank">
        View GMTK submission
      </a>
    </section>
  );
}

function About() {
  return (
    <main>
      <section className="content-band about-page">
        <div className="about-intro">
          <div>
            <h1>About me</h1>
            <p className="about-lead">
              I am a game developer and software engineer who enjoys turning systems into things people can play, use, and understand.
            </p>
            <p>
              My work spans released Unity games, reusable game-development tools, frontend and mobile applications, graphics programming, automation, and applied AI security. I care about the details behind the experience: architecture, feedback, performance, and a clear path from idea to working release.
            </p>
          </div>
          <dl className="about-index">
            <div><dt>Primary focus</dt><dd>Game development</dd></div>
            <div><dt>Main engine</dt><dd>Unity and C#</dd></div>
            <div><dt>Also building</dt><dd>Tools, web, mobile, and AI systems</dd></div>
          </dl>
        </div>

        <section className="about-capabilities" aria-labelledby="capabilities-title">
          <h2 id="capabilities-title">What I work with</h2>
          <div className="capability-list">
          {skillGroups.map((group) => (
            <div className="capability-row" key={group.name}>
              <h2>{group.name}</h2>
              <ul className="chip-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </section>

        <section className="certifications" aria-labelledby="certifications-title">
          <div className="certification-heading">
            <h2 id="certifications-title">Certifications</h2>
            <p>Verified coursework that supports the frontend side of my game, tool, and product work.</p>
          </div>
          <article className="certification-entry">
            <a href="https://www.freecodecamp.org/certification/ballai/front-end-development-libraries-v9" rel="noopener" target="_blank">
              <img
                alt="freeCodeCamp Front-End Development Libraries Developer Certification awarded to Ballai on August 27, 2026"
                src="/assets/certificate-freecodecamp-frontend.webp"
              />
            </a>
            <div className="certification-copy">
              <h3>Front-End Development Libraries</h3>
              <p>freeCodeCamp Developer Certification</p>
              <dl>
                <div><dt>Awarded</dt><dd>August 27, 2026</dd></div>
                <div><dt>Coursework</dt><dd>Approximately 300 hours</dd></div>
              </dl>
              <a className="secondary-action" href="https://www.freecodecamp.org/certification/ballai/front-end-development-libraries-v9" rel="noopener" target="_blank">
                Verify certification
              </a>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}

function Contact() {
  return (
    <main>
      <section className="contact-page">
        <div>
          <h1>Let us build something useful.</h1>
        </div>
        <div className="contact-panel">
          <a href="mailto:ballaifoktjeno@gmail.com">ballaifoktjeno@gmail.com</a>
          <a href="https://www.linkedin.com/in/jen%C5%91-ballai-fokt-203928316/" rel="noopener" target="_blank">
            LinkedIn
          </a>
          <a href="https://github.com/Ballaii" rel="noopener" target="_blank">
            GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <strong>ballai.dev</strong>
          <p>Games, tools, and useful software by Ballai Fokt Jeno.</p>
        </div>
        <nav className="footer-links" aria-label="Footer links">
          <InternalLink aria-label="Store" pageId="store" title="Store">
            <img alt="" src="/assets/icon-store.svg" />
          </InternalLink>
          <InternalLink aria-label="Projects" pageId="projects" title="Projects">
            <img alt="" src="/assets/icon-projects.png" />
          </InternalLink>
          <a aria-label="itch.io" href="https://ballaii.itch.io" rel="noopener" target="_blank" title="itch.io">
            <img alt="" src="/assets/icon-itch.svg" />
          </a>
          <a aria-label="GitHub" href="https://github.com/Ballaii" rel="noopener" target="_blank" title="GitHub">
            <img alt="" src="/assets/icon-github.svg" />
          </a>
          <a aria-label="Email" href="mailto:ballaifoktjeno@gmail.com" title="Email">
            <img alt="" src="/assets/icon-mail.svg" />
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  const activePage = useHashPage();
  const commerceCatalog = useCommerceCatalog();
  usePageSeo(activePage, commerceCatalog.assetProducts);
  const pageMap = useMemo(
    () => {
      const productPages = Object.fromEntries(
        commerceCatalog.assetProducts.map((product) => [product.pageId, <ProductPage key={product.id} product={product} />]),
      );

      return {
        home: <Home />,
        projects: <Projects />,
        store: <Store items={commerceCatalog.storeItems} />,
        "divine-harvest": <GamePage key={divineHarvest.id} game={divineHarvest} />,
        "divine-harvest-legacy": <GamePage key={divineHarvestLegacy.id} game={divineHarvestLegacy} />,
        countdown: <GamePage key={countdown.id} game={countdown} />,
        "ai-anticheat": <AntiCheatPage />,
        about: <About />,
        skills: <About />,
        contact: <Contact />,
        ...productPages,
      };
    },
    [commerceCatalog],
  );

  return (
    <div className="site-shell">
      <Header activePage={activePage} />
      {pageMap[activePage]}
      <Footer />
    </div>
  );
}
