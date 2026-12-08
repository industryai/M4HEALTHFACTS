import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { articles } from "@/content/articles";
import { categories } from "@/content/categories";
import { lexicon } from "@/content/lexicon";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("matches the homepage", () => {
    const matches = router.matchRoutes("/");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    "/ernaehrung",
    "/bewegung-fitness",
    "/vitamine-naehrstoffe",
    "/gesundheitswissen",
    "/ratgeber",
    "/gesundheitslexikon",
    "/ratgeber/vitamin-d-grundlagen",
    "/ratgeber/magnesium-im-alltag",
    "/ratgeber/besser-schlafen-schlafhygiene",
    "/ratgeber/bewegung-im-alltag",
    "/ratgeber/abwehrkraefte-staerken",
    "/ratgeber/nahrungsergaenzungsmittel-sinnvoll",
    "/ratgeber/freie-zucker-ernaehrung",
    "/ratgeber/hausmittel-erkaeltung-was-hilft",
    "/ratgeber/gesundheitsvorsorge-check-up",
    "/ratgeber/schwarzkuemmeloel",
    "/ratgeber/astaxanthin",
    "/ratgeber/kurkuma-curcumin",
    "/ratgeber/msm",
    "/ratgeber/cholin",
    "/ratgeber/vitamin-k2",
    "/ratgeber/ashwagandha",
    "/ueber-uns",
    "/kontakt",
    "/impressum",
    "/datenschutz",
    "/medizinischer-hinweis",
    "/themen/",
    "/gesundheitswissen/",
    "/gesundheitslexikon/",
    "/ueber-uns/",
    "/kontakt/",
    "/impressum/",
    "/datenschutz/",
  ])("matches the content route %s", (path) => {
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(categories.map((category) => `/${category.slug}`))("matches category route %s", (path) => {
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(categories.map((category) => `/${category.slug}/`))("matches category routes with GitHub Pages trailing slashes %s", (path) => {
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("has at least one article in every category", () => {
    for (const category of categories) {
      expect(articles.some((article) => article.category === category.slug), category.name).toBe(true);
    }
  });

  it("does not contain duplicate article slugs or visible titles", () => {
    const normalize = (value: string) => value.toLocaleLowerCase("de").normalize("NFC").replace(/[^\\p{L}\\p{N}]+/gu, " ").trim();
    const slugs = articles.map((article) => article.slug);
    const titles = articles.map((article) => normalize(article.title));
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("does not link lexicon entries to missing articles", () => {
    const articleSlugs = new Set(articles.map((article) => article.slug));
    for (const entry of lexicon) {
      if (entry.relatedArticle) {
        expect(articleSlugs.has(entry.relatedArticle), entry.term).toBe(true);
      }
    }
  });
});
