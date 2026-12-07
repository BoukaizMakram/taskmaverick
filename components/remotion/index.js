'use client';
// The Remotion compositions of the boards that have a cut (lib/remotion/cuts.mjs): board -> component. The Player gives it the layout of the variation that plays (`layout`, an input prop); Increased
// Efficiency's layout 'storyboard' is a cut of its own (the look `remotion-storyboard`: the cut redone from the board All storyboards, components/remotion/EfficiencyRedo.jsx), and so is
// 'straight' (the look `remotion-straight`, Variation 7: that film with the user's comments of 2026-11-11 in it; the same component, which gives the plan its layout).
import EfficiencyCut from './EfficiencyCut';
import EfficiencyRedo from './EfficiencyRedo';
import QualityCut from './QualityCut';
import OversightCut from './OversightCut';
import AuditingCut from './AuditingCut';
import PlanningCut from './PlanningCut';
import MaintenanceCut from './MaintenanceCut';
import ExpirationsCut from './ExpirationsCut';
import SupportCut from './SupportCut';
import InventoryCut from './InventoryCut';
import ExceptionsCut from './ExceptionsCut';
import ReportingCut from './ReportingCut';
import CoachingCut from './CoachingCut';
import ReactiveCut from './ReactiveCut';
import TestingCut from './TestingCut';
import MonitoringCut from './MonitoringCut';
import CertificationCut from './CertificationCut';
import LearningCut from './LearningCut';
import BroadcastCut from './BroadcastCut';
import TrainingDataCut from './TrainingDataCut';
import RiskCut from './RiskCut';
import BreaksCut from './BreaksCut';
import PredictionCut from './PredictionCut';
import StandardizingCut from './StandardizingCut';
import FranchisingCut from './FranchisingCut';
import ConsultingCut from './ConsultingCut';
import AdaptationCut from './AdaptationCut';
import IntroCut from './IntroCut';
import MicroTrainingCut from './MicroTrainingCut';
import CertTrackingCut from './CertTrackingCut';
import WorkflowCut from './WorkflowCut';
import AuditingWebCut from './AuditingWebCut';
import RiskWebCut from './RiskWebCut';
import BreakWebCut from './BreakWebCut';
import MonitoringWebCut from './MonitoringWebCut';
import KnowledgeWebCut from './KnowledgeWebCut';

function IncreasedEfficiency(props) {
  return props.layout === 'storyboard' || props.layout === 'straight' || props.layout === 'flow' || props.layout === 'soft' || props.layout === 'narrator' || props.layout === 'story' ? <EfficiencyRedo {...props}/> : <EfficiencyCut {...props}/>;
}

export const CUT_COMPONENTS = {'increased-efficiency-v3': IncreasedEfficiency, 'improved-quality-v2': QualityCut, 'live-oversight-v2': OversightCut, 'dynamic-auditing-v2': AuditingCut, 'precision-planning-v2': PlanningCut, 'requesting-maintenance-v2': MaintenanceCut,
  'tracking-expirations-v2': ExpirationsCut, 'requesting-support-v2': SupportCut, 'replenishing-inventory-v2': InventoryCut, 'exception-management-v2': ExceptionsCut, 'reporting-ai-v2': ReportingCut,
  'automated-coaching-v2': CoachingCut, 'reactive-training-v2': ReactiveCut, 'dynamic-testing-v2': TestingCut, 'live-monitoring-v2': MonitoringCut, 'automated-certification-v2': CertificationCut,
  'learning-efficiency-v2': LearningCut, 'mass-broadcasting-v2': BroadcastCut, 'training-data-ai-v2': TrainingDataCut,
  // (the Risk and Knowledge films: the user, 2026-11-24: "now do risk and knowledge and do their mobile version")
  'risk-liability-v2': RiskCut, 'meal-rest-breaks-v2': BreaksCut, 'prediction-ai-v2': PredictionCut,
  'standardizing-enterprise-v2': StandardizingCut, 'powering-franchising-v2': FranchisingCut, 'innovating-consulting-v2': ConsultingCut, 'content-adaptation-v2': AdaptationCut,
  'taskmaverick-intro': IntroCut,
  'website-micro-training': MicroTrainingCut, 'website-certification': CertTrackingCut, 'website-workflow': WorkflowCut, 'website-auditing': AuditingWebCut, 'website-risk': RiskWebCut, 'website-break': BreakWebCut, 'website-monitoring': MonitoringWebCut, 'website-knowledge': KnowledgeWebCut}; // (the website's new videos, the page Website videos: Micro-Training, 2026-11-25) // (the introduction to Taskmaverick, the landing page's first video: 2026-11-23; lib/remotion/cuts.mjs `INTRO_BOARD`) // (the rest of Training, 2026-11-23) // (the Training films, 2026-11-17) // (the section films of 2026-11-16: Requesting Support to Reporting & AI) // (Live Oversight's: the user, 2026-11-11; Dynamic Auditing's and Precision Planning's: 2026-11-12)
