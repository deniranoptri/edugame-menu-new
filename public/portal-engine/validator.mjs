"use strict";

import registry from "./categories.mjs";
import schema from "./content-schema.mjs";

const nonEmpty = v =>
  typeof v === "string" && v.trim().length > 0;

const isObject = v =>
  v !== null && typeof v === "object" && !Array.isArray(v);

function safeHttps(value) {
  try {
    if (!nonEmpty(value)) return false;
    const u = new URL(value);
    return u.protocol === "https:" &&
      !!u.hostname &&
      !u.username &&
      !u.password;
  } catch {
    return false;
  }
}

function safeRoute(value) {
  if (!nonEmpty(value)) return false;
  try {
    const decoded = decodeURIComponent(value);
    return decoded.startsWith("/") &&
      !decoded.startsWith("//") &&
      !decoded.includes("\\") &&
      !decoded.includes("..") &&
      !/[<>"'?#\x00-\x1f]/.test(decoded);
  } catch {
    return false;
  }
}

function validateContent(item, config = registry) {
  const errors = [];

  if (!isObject(item)) {
    return { valid: false, errors: ["INVALID_RECORD"] };
  }

  for (const key of schema.required) {
    if (item[key] === undefined || item[key] === null) {
      errors.push("MISSING_" + key);
    }
  }

  if (!nonEmpty(item.id)) errors.push("INVALID_ID");

  const category = config.categories.find(
    c => c.id === item.categoryId
  );

  if (!category) {
    errors.push("UNKNOWN_CATEGORY");
  } else if (!category.contentTypes.includes(item.contentType)) {
    errors.push("INVALID_CONTENT_TYPE");
  }

  if (!nonEmpty(item.slug) ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) {
    errors.push("INVALID_SLUG");
  }

  if (!isObject(item.locales) ||
      !nonEmpty(item.locales.id?.title)) {
    errors.push("MISSING_ID_TITLE");
  }

  if (item.locales?.en &&
      !nonEmpty(item.locales.en.title)) {
    errors.push("INVALID_EN_TITLE");
  }

  if (!schema.publicationStates.includes(
    item.publication?.status
  )) {
    errors.push("INVALID_PUBLICATION_STATE");
  }

  if (item.contentType === "link" &&
      !safeHttps(item.destination?.url)) {
    errors.push("INVALID_DESTINATION");
  }

  if (item.destination?.url !== undefined &&
      !safeHttps(item.destination.url)) {
    errors.push("UNSAFE_DESTINATION");
  }

  if (item.legacyRoutes !== undefined &&
      (!Array.isArray(item.legacyRoutes) ||
       !item.legacyRoutes.every(safeRoute))) {
    errors.push("INVALID_LEGACY_ROUTE");
  }

  if (item.publication?.status === "published") {
    if (item.publication.approved !== true) {
      errors.push("PUBLICATION_NOT_APPROVED");
    }
    if (item.publication.releaseCleared !== true) {
      errors.push("RELEASE_NOT_CLEARED");
    }
  }

  return { valid: errors.length === 0, errors };
}

function isPublic(item, config = registry) {
  return validateContent(item, config).valid &&
    item.publication.status === "published" &&
    item.publication.approved === true &&
    item.publication.releaseCleared === true &&
    item.provenance?.synthetic !== true;
}

export {
  validateContent,
  isPublic,
  safeHttps,
  safeRoute
};