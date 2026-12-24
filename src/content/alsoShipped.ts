import { capabilities } from "./capabilities";
import type { IconName } from "./types";

export interface ShippedItem {
  title: string;
  description: string;
  icon: IconName;
}

// The other capabilities already have a case study of their own.
const WITHOUT_CASE_STUDY = ["field-encryption", "rate-limiting", "location-check-in", "custom-fields", "reports-migrations"];

export const alsoShipped: ShippedItem[] = [
  ...capabilities.filter((capability) => WITHOUT_CASE_STUDY.includes(capability.id)),
  {
    title: "Multi-channel notifications",
    description: "FCM V1, WhatsApp Business (Aisensy), and SMTP behind an @Async hub.",
    icon: "message",
  },
  {
    title: "Live video (100MS)",
    description: "Per-room JWT issuance with EdTech progress tracking.",
    icon: "video",
  },
  {
    title: "YouTube Data API",
    description: "Auto-fetches lecture metadata for course modules.",
    icon: "youtube",
  },
  {
    title: "iText7 to S3 invoicing",
    description: "Templated PDF payouts with GST stored on AWS S3.",
    icon: "itext",
  },
];
