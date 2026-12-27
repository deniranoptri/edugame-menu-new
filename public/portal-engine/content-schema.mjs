export default {
  "schemaVersion": "2.0.0",
  "required": [
    "id",
    "categoryId",
    "contentType",
    "slug",
    "locales",
    "publication"
  ],
  "publicationStates": [
    "draft",
    "in_review",
    "approved",
    "published",
    "archived",
    "withdrawn",
    "legacy_observed"
  ],
  "fields": {
    "id": "string",
    "categoryId": "string",
    "contentType": "string",
    "slug": "string",
    "locales": "object",
    "academic": "object",
    "pedagogy": "object",
    "creator": "object",
    "destination": "object",
    "assets": "object",
    "publication": "object",
    "seo": "object",
    "capabilities": "object",
    "evidence": "object",
    "provenance": "object",
    "legacyRoutes": "array",
    "extensions": "object"
  }
};