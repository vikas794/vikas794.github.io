import type { IconName } from "./types";

export interface ShippedItem {
  title: string;
  description: string;
  icon: IconName;
}

export const alsoShipped: ShippedItem[] = [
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
    title: "GPS geofencing",
    description: "Location-based attendance with boundary checks.",
    icon: "mapPin",
  },
  {
    title: "iText7 to S3 invoicing",
    description: "Templated PDF payouts with GST stored on AWS S3.",
    icon: "itext",
  },
  {
    title: "Java Time migration",
    description: "30+ modules migrated to LocalDate / LocalDateTime with standardized IST handling.",
    icon: "java",
  },
];
