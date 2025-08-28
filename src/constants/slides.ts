import { TeamIntroSlide } from "../components/slides/TeamIntroSlide";
import { TitleSlide } from "../components/slides/TitleSlide";
import { PlanningImperativeSlide } from "../components/slides/PlanningImperativeSlide";
import { TraditionalPlanningSlide } from "../components/slides/TraditionalPlanningSlide";
import { CaseStudyIntroSlide } from "../components/slides/CaseStudyIntroSlide";
import { AISolutionSlide } from "../components/slides/AISolutionSlide";
import { FourPillarsSlide } from "../components/slides/FourPillarsSlide";
import { TransformationPhase1Slide } from "../components/slides/TransformationPhase1Slide";
import { TransformationPhase2Slide } from "../components/slides/TransformationPhase2Slide";
import { CompetitiveAdvantageSlide } from "../components/slides/CompetitiveAdvantageSlide";
import { RecommendationsSlide } from "../components/slides/RecommendationsSlide";

export const slides = [
  { id: "team-intro", component: TeamIntroSlide, title: "Team Introduction" },
  { id: "title", component: TitleSlide, title: "Title" },
  { id: "imperative", component: PlanningImperativeSlide, title: "Planning Imperative" },
  { id: "traditional", component: TraditionalPlanningSlide, title: "Traditional Planning" },
  { id: "case-intro", component: CaseStudyIntroSlide, title: "Case Study Intro" },
  { id: "ai-solution", component: AISolutionSlide, title: "AI Solution" },
  { id: "four-pillars", component: FourPillarsSlide, title: "Four Pillars" },
  { id: "phase1", component: TransformationPhase1Slide, title: "Phase 1" },
  { id: "phase2", component: TransformationPhase2Slide, title: "Phase 2" },
  { id: "advantage", component: CompetitiveAdvantageSlide, title: "Competitive Advantage" },
  { id: "recommendations", component: RecommendationsSlide, title: "Recommendations" },
];