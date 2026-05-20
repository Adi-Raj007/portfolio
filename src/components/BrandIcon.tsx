import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Braces,
  ChartColumnBig,
  CloudCog,
  Database,
  DatabaseZap,
  FileBadge2,
  FileSearch,
  Files,
  Gauge,
  ImageIcon,
  LayoutDashboard,
  MessagesSquare,
  Orbit,
  Radar,
  Rocket,
  Route,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Waypoints,
  Workflow,
  Wrench,
} from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siFastapi,
  siGit,
  siLangchain,
  siLanggraph,
  siMongodb,
  siMysql,
  siNumpy,
  siPandas,
  siPostman,
  siPython,
  siVscodium,
} from "simple-icons";
import type { LogoId } from "../content/portfolio";

type BrandIconProps = {
  icon: LogoId;
  className?: string;
  title?: string;
};

const simpleIconMap: Partial<Record<LogoId, SimpleIcon>> = {
  fastapi: siFastapi,
  git: siGit,
  langchain: siLangchain,
  langgraph: siLanggraph,
  mongodb: siMongodb,
  mysql: siMysql,
  numpy: siNumpy,
  pandas: siPandas,
  postman: siPostman,
  python: siPython,
  vscode: siVscodium,
};

const genericIconMap: Partial<Record<LogoId, LucideIcon>> = {
  api: Waypoints,
  certificate: FileBadge2,
  chunk: Files,
  collect: Database,
  communication: MessagesSquare,
  dashboard: LayoutDashboard,
  deployment: Rocket,
  eda: ChartColumnBig,
  embeddings: Orbit,
  excel: FileBadge2,
  etl: Workflow,
  explain: MessagesSquare,
  file: FileBadge2,
  image: ImageIcon,
  ingest: DatabaseZap,
  kpi: Gauge,
  llm: Bot,
  memory: BrainCircuit,
  "model-kpi": Gauge,
  ownership: ShieldCheck,
  "problem-solving": BrainCircuit,
  profile: FileSearch,
  prompt: Braces,
  rag: ScanSearch,
  report: FileBadge2,
  respond: Sparkles,
  retrieve: Radar,
  route: Route,
  schedule: AppWindow,
  serve: CloudCog,
  sql: Database,
  "structured-output": Braces,
  "tool-call": Wrench,
  transform: Workflow,
  validate: BadgeCheck,
  "vector-search": Radar,
  visualize: LayoutDashboard,
  workflow: Workflow,
};

export function BrandIcon({ icon, className, title }: BrandIconProps) {
  const simpleIcon = simpleIconMap[icon];

  if (simpleIcon) {
    return (
      <svg
        aria-hidden={title ? undefined : "true"}
        className={className}
        role="img"
        viewBox="0 0 24 24"
        style={{ color: `#${simpleIcon.hex}` }}
      >
        {title ? <title>{title}</title> : null}
        <path d={simpleIcon.path} fill="currentColor" />
      </svg>
    );
  }

  const Glyph = genericIconMap[icon];

  if (!Glyph) {
    return null;
  }

  return <Glyph aria-hidden={title ? undefined : "true"} className={className} />;
}
