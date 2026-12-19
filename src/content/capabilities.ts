import type { IconName } from "./types";

export interface Capability {
  id: string;
  title: string;
  icon: IconName;
  description: string;
}

export const capabilities: Capability[] = [
  {
    id: "live-data-sharing",
    title: "Live data sharing",
    icon: "radio",
    description:
      "Single live market socket read once; ticks stored in an in-memory ConcurrentHashMap and pushed over WebSockets.",
  },
  {
    id: "ask-your-data",
    title: "Ask-your-data AI assistant",
    icon: "bot",
    description:
      "Spring AI with a local Ollama model; nightly hash-checked PDF indexing; Text-to-SQL guarded by a SELECT-only allow-list validator with repair loop; replies streamed over SSE.",
  },
  {
    id: "field-encryption",
    title: "Field encryption",
    icon: "lock",
    description:
      "AES-256-GCM via JPA converters with versioned v1: ciphertext for key rotation; fail-fast startup key validation.",
  },
  {
    id: "role-based-access",
    title: "Role-based access",
    icon: "shield",
    description:
      "@PreAuthorize with SpEL on service methods across modules regardless of frontend visibility.",
  },
  {
    id: "rate-limiting",
    title: "Rate limiting",
    icon: "query",
    description:
      "Custom @ApiRateLimit annotation enforced via interceptor (60 req / 60s on master APIs; returns HTTP 429 beyond limit).",
  },
  {
    id: "location-check-in",
    title: "Location check-in",
    icon: "mapPin",
    description:
      "Geofenced, timestamped attendance with SMS alerts routed through an async outbox with retry so slow gateways never delay check-ins.",
  },
  {
    id: "custom-fields",
    title: "Custom fields",
    icon: "sliders",
    description:
      "Metadata-driven fields requiring no per-request schema changes; primary keys migrated to UUIDs.",
  },
  {
    id: "reports-migrations",
    title: "Reports & migrations",
    icon: "fileSpreadsheet",
    description:
      "Flyway migrations across dev, staging, and production; streaming Excel/CSV exports that avoid holding full files in memory.",
  },
];
