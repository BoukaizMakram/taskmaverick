// The films of the landing page, LOADED ON DEMAND (components/LandingFilm.jsx: when Play is pressed). Each film is a Remotion composition with the product's UI and its
// stylesheets, far too heavy for a marketing page's first load, so nothing here is imported until it is asked for: one chunk a film (its component, and the plan it is made
// from), and Remotion's Player in a chunk of its own.
// A loader gives {Film, make}: the composition (its props: {words, layout, hide}) and the plan's maker (`make(words, {layout})` -> its length in frames, its fps).
// The key is the film's id in lib/chapters.js (a storyboard board: lib/remotion/cuts.mjs). The All videos page has its own registry, with every film at once
// (components/remotion/index.js): a film added here must be there too.
// EVERY FILM WE HAVE HAS ITS LOADER HERE since 2026-11-27, so a section of the landing page can be given any of them (lib/chapters.js: eight sections, ONE film each; the page
// loads only the eight it names).
const film = (component, plan, maker) => () => Promise.all([component(), plan()]).then(([c, p]) => ({Film: c.default, make: p[maker]}));

export const FILM_LOADERS = {
  // (the introduction: on no page since 2026-11-27, the home page is the industries; kept)
  'taskmaverick-intro': film(() => import('./remotion/IntroCut'), () => import('@/lib/remotion/introCut.mjs'), 'makeIntroCut'),
  // the website's own videos (the page Website videos of the storyboard)
  'website-micro-training': film(() => import('./remotion/MicroTrainingCut'), () => import('@/lib/remotion/microTrainingCut.mjs'), 'makeMicroTrainingCut'),
  'website-certification': film(() => import('./remotion/CertTrackingCut'), () => import('@/lib/remotion/certTrackingCut.mjs'), 'makeCertTrackingCut'),
  'website-workflow': film(() => import('./remotion/WorkflowCut'), () => import('@/lib/remotion/workflowCut.mjs'), 'makeWorkflowCut'),
  'website-auditing': film(() => import('./remotion/AuditingWebCut'), () => import('@/lib/remotion/auditingWebCut.mjs'), 'makeAuditingWebCut'),
  'website-risk': film(() => import('./remotion/RiskWebCut'), () => import('@/lib/remotion/riskWebCut.mjs'), 'makeRiskWebCut'),
  'website-break': film(() => import('./remotion/BreakWebCut'), () => import('@/lib/remotion/breakWebCut.mjs'), 'makeBreakWebCut'),
  'website-monitoring': film(() => import('./remotion/MonitoringWebCut'), () => import('@/lib/remotion/monitoringWebCut.mjs'), 'makeMonitoringWebCut'),
  'website-knowledge': film(() => import('./remotion/KnowledgeWebCut'), () => import('@/lib/remotion/knowledgeWebCut.mjs'), 'makeKnowledgeWebCut'),
  // Training
  'automated-coaching-v2': film(() => import('./remotion/CoachingCut'), () => import('@/lib/remotion/coachingCut.mjs'), 'makeCoachingCut'),
  'reactive-training-v2': film(() => import('./remotion/ReactiveCut'), () => import('@/lib/remotion/reactiveCut.mjs'), 'makeReactiveCut'),
  'dynamic-testing-v2': film(() => import('./remotion/TestingCut'), () => import('@/lib/remotion/testingCut.mjs'), 'makeTestingCut'),
  'live-monitoring-v2': film(() => import('./remotion/MonitoringCut'), () => import('@/lib/remotion/monitoringCut.mjs'), 'makeMonitoringCut'),
  'automated-certification-v2': film(() => import('./remotion/CertificationCut'), () => import('@/lib/remotion/certificationCut.mjs'), 'makeCertificationCut'),
  'learning-efficiency-v2': film(() => import('./remotion/LearningCut'), () => import('@/lib/remotion/learningCut.mjs'), 'makeLearningCut'),
  'mass-broadcasting-v2': film(() => import('./remotion/BroadcastCut'), () => import('@/lib/remotion/broadcastCut.mjs'), 'makeBroadcastCut'),
  'training-data-ai-v2': film(() => import('./remotion/TrainingDataCut'), () => import('@/lib/remotion/trainingDataCut.mjs'), 'makeTrainingDataCut'),
  // Operations (Increased Efficiency's narrator film is the cut redone from the storyboard: EfficiencyRedo, as components/remotion/index.js picks it)
  'increased-efficiency-v3': film(() => import('./remotion/EfficiencyRedo'), () => import('@/lib/remotion/efficiencyRedo.mjs'), 'makeRedoCut'),
  'improved-quality-v2': film(() => import('./remotion/QualityCut'), () => import('@/lib/remotion/qualityCut.mjs'), 'makeQualityCut'),
  'live-oversight-v2': film(() => import('./remotion/OversightCut'), () => import('@/lib/remotion/oversightCut.mjs'), 'makeOversightCut'),
  'precision-planning-v2': film(() => import('./remotion/PlanningCut'), () => import('@/lib/remotion/planningCut.mjs'), 'makePlanningCut'),
  'dynamic-auditing-v2': film(() => import('./remotion/AuditingCut'), () => import('@/lib/remotion/auditingCut.mjs'), 'makeAuditingCut'),
  'requesting-maintenance-v2': film(() => import('./remotion/MaintenanceCut'), () => import('@/lib/remotion/maintenanceCut.mjs'), 'makeMaintenanceCut'),
  'requesting-support-v2': film(() => import('./remotion/SupportCut'), () => import('@/lib/remotion/supportCut.mjs'), 'makeSupportCut'),
  'tracking-expirations-v2': film(() => import('./remotion/ExpirationsCut'), () => import('@/lib/remotion/expirationsCut.mjs'), 'makeExpirationsCut'),
  'replenishing-inventory-v2': film(() => import('./remotion/InventoryCut'), () => import('@/lib/remotion/inventoryCut.mjs'), 'makeInventoryCut'),
  'exception-management-v2': film(() => import('./remotion/ExceptionsCut'), () => import('@/lib/remotion/exceptionsCut.mjs'), 'makeExceptionsCut'),
  'reporting-ai-v2': film(() => import('./remotion/ReportingCut'), () => import('@/lib/remotion/reportingCut.mjs'), 'makeReportingCut'),
  // Risk
  'risk-liability-v2': film(() => import('./remotion/RiskCut'), () => import('@/lib/remotion/riskCut.mjs'), 'makeRiskCut'),
  'meal-rest-breaks-v2': film(() => import('./remotion/BreaksCut'), () => import('@/lib/remotion/breaksCut.mjs'), 'makeBreaksCut'),
  'prediction-ai-v2': film(() => import('./remotion/PredictionCut'), () => import('@/lib/remotion/predictionCut.mjs'), 'makePredictionCut'),
  // Knowledge
  'standardizing-enterprise-v2': film(() => import('./remotion/StandardizingCut'), () => import('@/lib/remotion/standardizingCut.mjs'), 'makeStandardizingCut'),
  'powering-franchising-v2': film(() => import('./remotion/FranchisingCut'), () => import('@/lib/remotion/franchisingCut.mjs'), 'makeFranchisingCut'),
  'innovating-consulting-v2': film(() => import('./remotion/ConsultingCut'), () => import('@/lib/remotion/consultingCut.mjs'), 'makeConsultingCut'),
  'content-adaptation-v2': film(() => import('./remotion/AdaptationCut'), () => import('@/lib/remotion/adaptationCut.mjs'), 'makeAdaptationCut'),
};

export const loadPlayer = () => import('@remotion/player').then((m) => m.Player);
