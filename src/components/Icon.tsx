import type { ComponentType, CSSProperties } from "react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Boxes,
  Calendar,
  CalendarClock,
  CandlestickChart,
  Check,
  ChevronDown,
  Cloud,
  Copy,
  Cpu,
  Database,
  DatabaseZap,
  Download,
  ExternalLink,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Gauge,
  GitBranch,
  Globe,
  Info,
  KeyRound,
  LayoutTemplate,
  ListTree,
  Lock,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Printer,
  Radio,
  RadioTower,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Users,
  Video,
  Waves,
  Webhook,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import type { BrandIconName, GlyphIconName, IconName } from "../content/types";
import { BRAND_MARKS } from "./iconPaths";

const BRAND_ALIASES: Record<Exclude<BrandIconName, "sqlserver" | "microsoft" | "credly">, string> = {
  java: "openjdk",
  spring: "spring",
  springboot: "springboot",
  springsecurity: "springsecurity",
  hibernate: "hibernate",
  mysql: "mysql",
  amazons3: "amazons3",
  aws: "amazons3",
  azure: "azure",
  python: "python",
  maven: "apachemaven",
  git: "git",
  github: "github",
  linux: "linux",
  postman: "postman",
  openapi: "openapiinitiative",
  swagger: "swagger",
  angular: "angular",
  typescript: "typescript",
  html5: "html5",
  sass: "sass",
  primeng: "primeng",
  thymeleaf: "thymeleaf",
  flyway: "flyway",
  firebase: "firebase",
  whatsapp: "whatsapp",
  youtube: "youtube",
  razorpay: "razorpay",
  jwt: "jsonwebtokens",
  oauth: "auth0",
  bash: "gnubash",
  googlecloud: "googlecloud",
  telegram: "telegram",
  x: "x",
  linkedin: "linkedin",
  react: "react",
  vite: "vite",
  tailwindcss: "tailwindcss",
  fastapi: "fastapi",
  pydantic: "pydantic",
  zerodha: "zerodha",
  jira: "jira",
};

const REST_GLYPH = ({ size = 18, className, style }: GlyphProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
    <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  </svg>
);

interface GlyphProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
}

const LUCIDE_GLYPHS: Record<GlyphIconName, ComponentType<GlyphProps>> = {
  rest: REST_GLYPH,
  websocket: ({ size = 18, className, style }) => <RadioTower size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  webhook: ({ size = 18, className, style }) => <Webhook size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  parameterized: ({ size = 18, className, style }) => <DatabaseZap size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  encryption: ({ size = 18, className, style }) => <LockKeyhole size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  query: ({ size = 18, className, style }) => <Gauge size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  index: ({ size = 18, className, style }) => <ListTree size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  ddd: ({ size = 18, className, style }) => <Boxes size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  procedure: ({ size = 18, className, style }) => <FileCode2 size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  threads: ({ size = 18, className, style }) => <Cpu size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  async: ({ size = 18, className, style }) => <Workflow size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  streams: ({ size = 18, className, style }) => <Waves size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  scheduler: ({ size = 18, className, style }) => <CalendarClock size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  kite: ({ size = 18, className, style }) => <CandlestickChart size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  video: ({ size = 18, className, style }) => <Video size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  itext: ({ size = 18, className, style }) => <FileText size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  fileText: ({ size = 18, className, style }) => <FileText size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  cicd: ({ size = 18, className, style }) => <GitBranch size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  server: ({ size = 18, className, style }) => <Server size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  shield: ({ size = 18, className, style }) => <ShieldCheck size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  database: ({ size = 18, className, style }) => <Database size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  zap: ({ size = 18, className, style }) => <Zap size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  layout: ({ size = 18, className, style }) => <LayoutTemplate size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  lock: ({ size = 18, className, style }) => <Lock size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  key: ({ size = 18, className, style }) => <KeyRound size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  mail: ({ size = 18, className, style }) => <Mail size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  phone: ({ size = 18, className, style }) => <Phone size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  copy: ({ size = 18, className, style }) => <Copy size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  check: ({ size = 18, className, style }) => <Check size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  download: ({ size = 18, className, style }) => <Download size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  printer: ({ size = 18, className, style }) => <Printer size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  arrowLeft: ({ size = 18, className, style }) => <ArrowLeft size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  arrowUpRight: ({ size = 18, className, style }) => <ArrowUpRight size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  arrowDown: ({ size = 18, className, style }) => <ArrowDown size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  external: ({ size = 18, className, style }) => <ExternalLink size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  menu: ({ size = 18, className, style }) => <Menu size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  close: ({ size = 18, className, style }) => <X size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  chevronDown: ({ size = 18, className, style }) => <ChevronDown size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  spark: ({ size = 18, className, style }) => <Sparkles size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  bot: ({ size = 18, className, style }) => <Bot size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  activity: ({ size = 18, className, style }) => <Activity size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  mapPin: ({ size = 18, className, style }) => <MapPin size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  sliders: ({ size = 18, className, style }) => <SlidersHorizontal size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  fileSpreadsheet: ({ size = 18, className, style }) => <FileSpreadsheet size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  cloud: ({ size = 18, className, style }) => <Cloud size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  radio: ({ size = 18, className, style }) => <Radio size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  globe: ({ size = 18, className, style }) => <Globe size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  terminal: ({ size = 18, className, style }) => <Terminal size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  badgeCheck: ({ size = 18, className, style }) => <BadgeCheck size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  message: ({ size = 18, className, style }) => <MessageCircle size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  users: ({ size = 18, className, style }) => <Users size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  calendar: ({ size = 18, className, style }) => <Calendar size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
  info: ({ size = 18, className, style }) => <Info size={size} strokeWidth={1.8} className={className} style={style} aria-hidden="true" />,
};

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

// A single inline SVG icon component. Brand marks render monochrome with
// currentColor; generic concept glyphs use Lucide paths. Every icon occupies
// an 18x18 (or requested) box so text baselines stay aligned.
export function Icon({ name, size = 18, className, style, title }: IconProps) {
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className: ["icon", className].filter(Boolean).join(" "),
    style,
    focusable: "false" as const,
    ...a11y,
  };

  if (name === "sqlserver") {
    return (
      <svg {...common} aria-hidden={a11y["aria-hidden"]} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="7.5" ry="3" />
        <path d="M4.5 5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5" />
        <path d="M4.5 11v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      </svg>
    );
  }
  if (name === "microsoft") {
    return (
      <svg {...common} aria-hidden={a11y["aria-hidden"]} fill="currentColor">
        <rect x="3" y="3" width="8" height="8" />
        <rect x="13" y="3" width="8" height="8" />
        <rect x="3" y="13" width="8" height="8" />
        <rect x="13" y="13" width="8" height="8" />
      </svg>
    );
  }
  if (name === "credly") {
    return (
      <svg {...common} aria-hidden={a11y["aria-hidden"]} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="6" />
        <path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" />
        <path d="m9.5 9 1.8 1.8L14.8 7" />
      </svg>
    );
  }

  if (name in BRAND_ALIASES) {
    const mark = BRAND_MARKS[BRAND_ALIASES[name as keyof typeof BRAND_ALIASES]];
    if (mark) {
      return (
        <svg {...common} aria-hidden={a11y["aria-hidden"]} viewBox={mark.viewBox ?? "0 0 24 24"} fill="currentColor">
          <path d={mark.d} />
        </svg>
      );
    }
  }

  const Glyph = LUCIDE_GLYPHS[name as GlyphIconName];
  if (Glyph) {
    return (
      <Glyph
        size={size}
        className={["icon", className].filter(Boolean).join(" ")}
        style={style}
      />
    );
  }
  return null;
}
