"use strict";

import defaultCategories from "./categories.mjs";

import { validateContent, isPublic } from "./validator.mjs";

function normalize(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function createCatalog(
  registry,
  config = defaultCategories,
  options = {}
) {
  if (!Array.isArray(registry.records)) {
    throw new Error("INVALID_REGISTRY");
  }

  const mode = options.mode || "public";

  if (!["public", "development"].includes(mode)) {
    throw new Error("INVALID_CATALOG_MODE");
  }

  const categories = [...config.categories]
    .sort((a, b) => a.order - b.order);

  const categoryMap = new Map(
    categories.map(c => [c.id, c])
  );

  const records = [];
  const excluded = [];
  const ids = new Set();

  for (const item of registry.records) {
    if (ids.has(item.id)) {
      throw new Error("DUPLICATE_ID:" + item.id);
    }

    ids.add(item.id);

    if (!categoryMap.has(item.categoryId)) {
      excluded.push({
        id: item.id,
        reason: "UNKNOWN_CATEGORY"
      });
      continue;
    }

    const validation = validateContent(item, config);

    if (mode === "public" && !isPublic(item, config)) {
      excluded.push({
        id: item.id,
        reason: "PUBLICATION_GATE"
      });
      continue;
    }

    records.push({
      ...item,
      validation
    });
  }

  function localized(item, lang = "id") {
    const native = item.locales?.[lang];
    const fallback = item.locales?.id || {};

    return {
      ...(native || fallback),
      requestedLocale: lang,
      actualLocale: native ? lang : "id",
      isFallback: !native
    };
  }

  function query(filters = {}) {
    const lang = filters.lang || "id";
    const text = normalize(filters.text);

    const matches = records.filter(item => {
      if (
        filters.categoryId &&
        item.categoryId !== filters.categoryId
      ) return false;

      if (
        filters.stageId &&
        !item.academic?.stageIds?.includes(filters.stageId)
      ) return false;

      if (
        filters.gradeId &&
        !item.academic?.gradeIds?.includes(filters.gradeId)
      ) return false;

      if (
        filters.subjectId &&
        !item.academic?.subjectIds?.includes(filters.subjectId)
      ) return false;

      if (
        filters.mode &&
        !item.capabilities?.verifiedModes?.includes(filters.mode)
      ) return false;

      if (filters.validOnly && !item.validation.valid) {
        return false;
      }

      if (text) {
        const locale = localized(item, lang);

        const haystack = normalize([
          item.id,
          locale.title,
          locale.description,
          ...(Array.isArray(locale.keywords)
            ? locale.keywords : []),
          ...(Array.isArray(locale.alternateNames)
            ? locale.alternateNames : [])
        ].join(" "));

        if (!haystack.includes(text)) return false;
      }

      return true;
    });

    return matches
      .map(item => ({
        ...item,
        display: localized(item, lang)
      }))
      .sort((a, b) =>
        String(a.display.title || "").localeCompare(
          String(b.display.title || ""),
          lang === "en" ? "en" : "id"
        )
      );
  }

  function categoryCounts() {
    return categories.map(category => ({
      id: category.id,
      labels: category.labels,
      route: category.route,
      count: records.filter(
        item => item.categoryId === category.id
      ).length
    }));
  }

  function latest(limit = 10, lang = "id") {
    return records
      .filter(item => {
        const p = item.publication || {};

        const eligible =
          p.status === "published" ||
          (
            mode === "development" &&
            p.status === "legacy_observed"
          );

        const dated =
          typeof p.publishedAt === "string" &&
          Number.isFinite(Date.parse(p.publishedAt));

        return eligible && (
          dated || Number.isFinite(p.sequence)
        );
      })
      .sort((a, b) => {
        const ap = a.publication;
        const bp = b.publication;

        const at = Date.parse(ap.publishedAt);
        const bt = Date.parse(bp.publishedAt);

        const ad = Number.isFinite(at);
        const bd = Number.isFinite(bt);

        if (ad && bd && at !== bt) return bt - at;
        if (ad !== bd) return ad ? -1 : 1;

        return (
          (bp.sequence ?? -1) -
          (ap.sequence ?? -1)
        ) || a.id.localeCompare(b.id);
      })
      .slice(0, Math.max(0, limit))
      .map(item => ({
        ...item,
        display: localized(item, lang)
      }));
  }

  function getById(id, lang = "id") {
    const item = records.find(r => r.id === id);

    return item ? {
      ...item,
      display: localized(item, lang)
    } : null;
  }

  return {
    mode,
    total: records.length,
    excluded,
    categoryCounts,
    query,
    latest,
    getById
  };
}

export { createCatalog };