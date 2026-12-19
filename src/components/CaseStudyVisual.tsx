import type { CaseStudy } from "../content/caseStudies";
import { PipelineSplitGraphic } from "./PipelineSplitGraphic";
import { QuerySanitizationVisual } from "./QuerySanitizationVisual";
import { TickFanOutGraphic } from "./TickFanOutGraphic";

export function CaseStudyVisual({
  study,
  queryIdPrefix = "query",
}: {
  study: CaseStudy;
  queryIdPrefix?: string;
}) {
  if (study.visual === "fanout") return <TickFanOutGraphic />;
  if (study.visual === "pipeline") return <PipelineSplitGraphic />;
  return <QuerySanitizationVisual id={`${queryIdPrefix}-${study.id}`} />;
}
