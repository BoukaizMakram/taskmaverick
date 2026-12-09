// The boards that have a Remotion cut (a look with `cut` in lib/storyboardVariations.mjs: `remotion`, `remotion-under`, `remotion-like-ie`, `remotion-storyboard`, `remotion-straight`): on the All videos page such a board, when that variation
// plays, is played by Remotion's Player (components/StoryboardRemotionCut.jsx) instead of its slides; the composition itself is in components/remotion/ (components/remotion/index.js maps a board to
// it, with the variation's layout) and the Remotion project D:\Documents\Saas\videos renders it to an MP4 (`render`: run there; `renders[<layout>]` for a variation laid out another way). Its comments
// are kept as a part of their own, `title`, under the variation that plays (lib/storyboardComments.mjs).
// A layout can also be a cut of its own (`layouts[<layout>]`: its own `id` (where its retyped words are kept), `make`, `render`): Increased Efficiency's 'storyboard', the cut redone from the board
// All storyboards (the user, 2026-11-09; lib/remotion/efficiencyRedo.mjs). `cutFor(board, layout)` is the cut a board plays laid out that way.
// Its words can be retyped (a double-click on them, the user, 2026-11-05): they are the board's `edits.cuts[<id>]` (lib/remotion/cutWords.mjs), and `make(words, {layout})` is the cut made from them
// (its length, its sentences and their scenes, what follows the time), laid out as its variation says (`cutLayoutOf`).
import {CUT_FPS, CUT_H, CUT_ID, CUT_W, makeCut} from './efficiencyCut.mjs';
import {FLOW_CUT_ID, FLOW_LAYOUT, NARRATOR_CUT_ID, NARRATOR_LAYOUT, REDO_CUT_ID, SOFT_CUT_ID, SOFT_LAYOUT, STORY_CUT_ID, STORY_LAYOUT, STRAIGHT_CUT_ID, STRAIGHT_LAYOUT, makeRedoCut} from './efficiencyRedo.mjs';
import {IE_LAYOUT, QUALITY_CUT_ID, QUALITY_IE_CUT_ID, makeQualityCut} from './qualityCut.mjs';
import {OVERSIGHT_CUT_ID, makeOversightCut} from './oversightCut.mjs';
import {AUDITING_CUT_ID, makeAuditingCut} from './auditingCut.mjs';
import {PLANNING_CUT_ID, makePlanningCut} from './planningCut.mjs';
import {MAINTENANCE_CUT_ID, makeMaintenanceCut} from './maintenanceCut.mjs';
import {EXPIRATIONS_CUT_ID, makeExpirationsCut} from './expirationsCut.mjs';
import {SUPPORT_CUT_ID, makeSupportCut} from './supportCut.mjs';
import {INVENTORY_CUT_ID, makeInventoryCut} from './inventoryCut.mjs';
import {EXCEPTIONS_CUT_ID, makeExceptionsCut} from './exceptionsCut.mjs';
import {REPORTING_CUT_ID, makeReportingCut} from './reportingCut.mjs';
import {COACHING_CUT_ID, makeCoachingCut} from './coachingCut.mjs';
import {REACTIVE_CUT_ID, makeReactiveCut} from './reactiveCut.mjs';
import {TESTING_CUT_ID, makeTestingCut} from './testingCut.mjs';
import {MONITORING_CUT_ID, makeMonitoringCut} from './monitoringCut.mjs';
import {CERTIFICATION_CUT_ID, makeCertificationCut} from './certificationCut.mjs';
import {LEARNING_CUT_ID, makeLearningCut} from './learningCut.mjs';
import {BROADCAST_CUT_ID, makeBroadcastCut} from './broadcastCut.mjs';
import {TRAINING_DATA_CUT_ID, makeTrainingDataCut} from './trainingDataCut.mjs';
import {RISK_CUT_ID, makeRiskCut} from './riskCut.mjs';
import {BREAKS_CUT_ID, makeBreaksCut} from './breaksCut.mjs';
import {PREDICTION_CUT_ID, makePredictionCut} from './predictionCut.mjs';
import {STANDARDIZING_CUT_ID, makeStandardizingCut} from './standardizingCut.mjs';
import {FRANCHISING_CUT_ID, makeFranchisingCut} from './franchisingCut.mjs';
import {CONSULTING_CUT_ID, makeConsultingCut} from './consultingCut.mjs';
import {ADAPTATION_CUT_ID, makeAdaptationCut} from './adaptationCut.mjs';
import {INTRO_CUT_ID, makeIntroCut} from './introCut.mjs';
import {MICRO_TRAINING_BOARD, MICRO_TRAINING_CUT_ID, makeMicroTrainingCut} from './microTrainingCut.mjs';
import {CERT_TRACKING_BOARD, CERT_TRACKING_CUT_ID, makeCertTrackingCut} from './certTrackingCut.mjs';
import {WORKFLOW_BOARD, WORKFLOW_CUT_ID, makeWorkflowCut} from './workflowCut.mjs';
import {AUDITING_WEB_BOARD, AUDITING_WEB_CUT_ID, makeAuditingWebCut} from './auditingWebCut.mjs';
import {RISK_WEB_BOARD, RISK_WEB_CUT_ID, makeRiskWebCut} from './riskWebCut.mjs';
import {BREAK_WEB_BOARD, BREAK_WEB_CUT_ID, makeBreakWebCut} from './breakWebCut.mjs';
import {MONITORING_WEB_BOARD, MONITORING_WEB_CUT_ID, makeMonitoringWebCut} from './monitoringWebCut.mjs';
import {KNOWLEDGE_WEB_BOARD, KNOWLEDGE_WEB_CUT_ID, makeKnowledgeWebCut} from './knowledgeWebCut.mjs';
import {SFX_AUDIO_TAGS} from './sfx.mjs';
import {cutWordsOf} from './cutWords.mjs';
import {NARRATOR} from './cutCore.mjs';
import {MOBILE} from './mobileCore.mjs';
import {cutLookOf} from '../storyboardVariations.mjs';

// THE NARRATOR'S VARIATION (the user, 2026-11-16: "for all videos add a narrator style voice over variation ... the same video just with a narrator behind it"; the look `remotion-narrator`):
// every cut that plays has the layout `NARRATOR` too: the same film and the same words on the screen (the SAME `id`: its retyped words and added titles are the film's), the voice a narrator's
// (each plan's `NARRATION`; lib/remotion/cutCore.mjs `story`), its own render (<composition>-Narrator). Improved Quality's is its variation told as Increased Efficiency is ('ie') with the narrator.
export const INTRO_BOARD = 'taskmaverick-intro'; // the key the introduction film is registered under (it is not a storyboard board: see its entry in `CUTS`)
export const CUT_PART = 'remotion'; // the id of the one part a cut is, on the All videos page (its comments, the place a reload keeps)
export const CUTS = {
  'increased-efficiency-v3': {id: CUT_ID, title: 'Increased Efficiency · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Cut out/increased-efficiency-cut.mp4',
    // (the user, 2026-11-09: "redo the increased effeciency video based on .../storyboard?video=all-storyboards ... use remotion to redo the video": the look `remotion-storyboard`)
    layouts: {storyboard: {id: REDO_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Redo out/increased-efficiency-redo.mp4'},
      // (the user, 2026-11-11: "read comments in increased effeciency and fix it in a new variation": that film with the comments in it, the look `remotion-straight`; its own words)
      [STRAIGHT_LAYOUT]: {id: STRAIGHT_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Straight out/increased-efficiency-straight.mp4'},
      // (the user, 2026-11-13: "a variation of increased effeciency with less emphesis on the text and the text flow with the action with the voice on top": Variation 7's film, quiet words, an ElevenLabs voice-over, shorter; the look `remotion-flow`)
      [FLOW_LAYOUT]: {id: FLOW_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Flow out/increased-efficiency-flow.mp4'},
      // (the user, 2026-11-13: "keep the words same style just less pronounced in terms of timing": Variation 7's words with Variation 8's timing; the look `remotion-soft`)
      [SOFT_LAYOUT]: {id: SOFT_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Soft out/increased-efficiency-soft.mp4'},
      // (the user, 2026-11-13: "making it a narration video ... like a narator talking to the viewer": Variation 8's quiet words, a narrator's voice; the look `remotion-narrator`)
      [NARRATOR_LAYOUT]: {id: NARRATOR_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Narrator out/increased-efficiency-narrator.mp4'},
      // (the user, 2026-11-13: "in storyboard I added some slides to increased effeciency, make me a new variation with our good tilte UI, then add the voice to it based on the new slides we added"; the look `remotion-story`)
      [STORY_LAYOUT]: {id: STORY_CUT_ID, make: makeRedoCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IE-Story out/increased-efficiency-story.mp4'}}},
  // (the user, 2026-11-05: "now work on a new variation improved quality same way we have increased efficiency with remotion": lib/remotion/qualityCut.mjs)
  'improved-quality-v2': {id: QUALITY_CUT_ID, title: 'Improved Quality · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeQualityCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IQ-Cut out/improved-quality-cut.mp4',
    // (its variation with the words under a smaller 9:16 phone: the look `remotion-under`)
    renders: {under: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IQ-Cut-Under out/improved-quality-cut-under.mp4'},
    // (its variation told as Increased Efficiency is, the look `remotion-like-ie`, the user, 2026-11-11: the same plan, but words of its own, rewritten short, so a cut of its own here:
    // its retyped words are kept apart from Variations 2 and 3's)
    layouts: {[IE_LAYOUT]: {id: QUALITY_IE_CUT_ID, make: makeQualityCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IQ-Cut-IE out/improved-quality-cut-ie.mp4'},
      [NARRATOR]: {id: QUALITY_IE_CUT_ID, make: makeQualityCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IQ-Cut-Narrator out/improved-quality-cut-narrator.mp4'}}},
  // (the user, 2026-11-11: "now do a variation in live oversight using the same way we did both previous videos, make sure to use remotion": lib/remotion/oversightCut.mjs)
  'live-oversight-v2': {id: OVERSIGHT_CUT_ID, title: 'Live Oversight · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeOversightCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LO-Cut out/live-oversight-cut.mp4',
    layouts: {[NARRATOR]: {id: OVERSIGHT_CUT_ID, make: makeOversightCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LO-Cut-Narrator out/live-oversight-cut-narrator.mp4'}}},
  // (the user, 2026-11-12: "do next ones dynamic auditing and precision planing ... using remotion and same style as increased effeciency": lib/remotion/auditingCut.mjs, lib/remotion/planningCut.mjs)
  'dynamic-auditing-v2': {id: AUDITING_CUT_ID, title: 'Dynamic Auditing · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeAuditingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render DA-Cut out/dynamic-auditing-cut.mp4',
    layouts: {[NARRATOR]: {id: AUDITING_CUT_ID, make: makeAuditingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render DA-Cut-Narrator out/dynamic-auditing-cut-narrator.mp4'}}},
  'precision-planning-v2': {id: PLANNING_CUT_ID, title: 'Precision Planning · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makePlanningCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PP-Cut out/precision-planning-cut.mp4',
    layouts: {[NARRATOR]: {id: PLANNING_CUT_ID, make: makePlanningCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PP-Cut-Narrator out/precision-planning-cut-narrator.mp4'}}},
  // (the user, 2026-11-12: "do next request maintenance": lib/remotion/maintenanceCut.mjs)
  'requesting-maintenance-v2': {id: MAINTENANCE_CUT_ID, title: 'Requesting Maintenance · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeMaintenanceCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RM-Cut out/requesting-maintenance-cut.mp4',
    layouts: {[NARRATOR]: {id: MAINTENANCE_CUT_ID, make: makeMaintenanceCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RM-Cut-Narrator out/requesting-maintenance-cut-narrator.mp4'}}},
  // (the user, 2026-11-16: "based on all videos like requesting maintenance, precision planing, increased effeciency, the style and everything should be done to requesting support till
  // reports & AI ... make it with remotion": the films made of sections, cards and panels, lib/remotion/sectionCore.mjs; Reporting & AI's is one big page, as Precision Planning's)
  'tracking-expirations-v2': {id: EXPIRATIONS_CUT_ID, title: 'Tracking Expirations · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeExpirationsCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TE-Cut out/tracking-expirations-cut.mp4',
    layouts: {[NARRATOR]: {id: EXPIRATIONS_CUT_ID, make: makeExpirationsCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TE-Cut-Narrator out/tracking-expirations-cut-narrator.mp4'}}},
  'requesting-support-v2': {id: SUPPORT_CUT_ID, title: 'Requesting Support · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeSupportCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RS-Cut out/requesting-support-cut.mp4',
    layouts: {[NARRATOR]: {id: SUPPORT_CUT_ID, make: makeSupportCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RS-Cut-Narrator out/requesting-support-cut-narrator.mp4'}}},
  'replenishing-inventory-v2': {id: INVENTORY_CUT_ID, title: 'Replenishing Inventory · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeInventoryCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RI-Cut out/replenishing-inventory-cut.mp4',
    layouts: {[NARRATOR]: {id: INVENTORY_CUT_ID, make: makeInventoryCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RI-Cut-Narrator out/replenishing-inventory-cut-narrator.mp4'}}},
  'exception-management-v2': {id: EXCEPTIONS_CUT_ID, title: 'Exception Management · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeExceptionsCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render EM-Cut out/exception-management-cut.mp4',
    layouts: {[NARRATOR]: {id: EXCEPTIONS_CUT_ID, make: makeExceptionsCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render EM-Cut-Narrator out/exception-management-cut-narrator.mp4'}}},
  'reporting-ai-v2': {id: REPORTING_CUT_ID, title: 'Reporting & AI · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeReportingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RA-Cut out/reporting-ai-cut.mp4',
    layouts: {[NARRATOR]: {id: REPORTING_CUT_ID, make: makeReportingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RA-Cut-Narrator out/reporting-ai-cut-narrator.mp4'}}},
  // (the Training films, the user, 2026-11-17: "do the first 3 videos in training same way look and feel as operations with a narator variation": lib/remotion/coachingCut.mjs, reactiveCut.mjs, testingCut.mjs)
  'automated-coaching-v2': {id: COACHING_CUT_ID, title: 'Automated Coaching · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeCoachingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AC-Cut out/automated-coaching-cut.mp4',
    // ('narrator-zoom': the narrator's film with the camera moving on the dashboard, lib/remotion/coachingCut.mjs ZOOM_LAYOUT; the user, 2026-11-19)
    layouts: {[NARRATOR]: {id: COACHING_CUT_ID, make: makeCoachingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AC-Cut-Narrator out/automated-coaching-cut-narrator.mp4'},
      'narrator-zoom': {id: COACHING_CUT_ID, make: makeCoachingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AC-Cut-Narrator-Zoom out/automated-coaching-cut-narrator-zoom.mp4'},
      // ('narrator-rows': the narrator's film where micro-training is a list of mission rows with thumbnails, a pop-up card and the Repeat Training frame, lib/remotion/coachingCut.mjs ROWS_LAYOUT; the user, 2026-11-20)
      'narrator-rows': {id: COACHING_CUT_ID, make: makeCoachingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AC-Cut-Narrator-Rows out/automated-coaching-cut-narrator-rows.mp4'}}},
  'reactive-training-v2': {id: REACTIVE_CUT_ID, title: 'Reactive Training · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeReactiveCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RT-Cut out/reactive-training-cut.mp4',
    // ('narrator-alone': the narrator's film where the first Fail's three cards fade out and the audit scrolls up to the next answer's one card, lib/remotion/reactiveCut.mjs ALONE_LAYOUT; the user, 2026-11-20)
    layouts: {[NARRATOR]: {id: REACTIVE_CUT_ID, make: makeReactiveCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RT-Cut-Narrator out/reactive-training-cut-narrator.mp4'},
      'narrator-alone': {id: REACTIVE_CUT_ID, make: makeReactiveCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RT-Cut-Narrator-Alone out/reactive-training-cut-narrator-alone.mp4'}}},
  'dynamic-testing-v2': {id: TESTING_CUT_ID, title: 'Dynamic Testing · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeTestingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render DT-Cut out/dynamic-testing-cut.mp4',
    layouts: {[NARRATOR]: {id: TESTING_CUT_ID, make: makeTestingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render DT-Cut-Narrator out/dynamic-testing-cut-narrator.mp4'}}},
  // (Live Monitoring's, the user, 2026-11-18: "make the dynamic testing and live monitoring videos using remotion": lib/remotion/monitoringCut.mjs)
  'live-monitoring-v2': {id: MONITORING_CUT_ID, title: 'Live Monitoring · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeMonitoringCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LM-Cut out/live-monitoring-cut.mp4',
    layouts: {[NARRATOR]: {id: MONITORING_CUT_ID, make: makeMonitoringCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LM-Cut-Narrator out/live-monitoring-cut-narrator.mp4'}}},
  // (Automated Certification's, Training's 5th video; the user, 2026-11-19: "make sure we have first 5 videos as slides of operations and training": lib/remotion/certificationCut.mjs)
  'automated-certification-v2': {id: CERTIFICATION_CUT_ID, title: 'Automated Certification · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeCertificationCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CE-Cut out/automated-certification-cut.mp4',
    layouts: {[NARRATOR]: {id: CERTIFICATION_CUT_ID, make: makeCertificationCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CE-Cut-Narrator out/automated-certification-cut-narrator.mp4'}}},
  // (the rest of Training; the user, 2026-11-23: "now do all the rest of training, fix them same way we have the previous ones": Learning Efficiency, Mass Broadcasting, Data & AI:
  // lib/remotion/learningCut.mjs, broadcastCut.mjs, trainingDataCut.mjs)
  'learning-efficiency-v2': {id: LEARNING_CUT_ID, title: 'Learning Efficiency · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeLearningCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LE-Cut out/learning-efficiency-cut.mp4',
    layouts: {[NARRATOR]: {id: LEARNING_CUT_ID, make: makeLearningCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render LE-Cut-Narrator out/learning-efficiency-cut-narrator.mp4'}}},
  'mass-broadcasting-v2': {id: BROADCAST_CUT_ID, title: 'Mass Broadcasting · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeBroadcastCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MB-Cut out/mass-broadcasting-cut.mp4',
    layouts: {[NARRATOR]: {id: BROADCAST_CUT_ID, make: makeBroadcastCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MB-Cut-Narrator out/mass-broadcasting-cut-narrator.mp4'}}},
  'training-data-ai-v2': {id: TRAINING_DATA_CUT_ID, title: 'Data & AI · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeTrainingDataCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TD-Cut out/training-data-ai-cut.mp4',
    layouts: {[NARRATOR]: {id: TRAINING_DATA_CUT_ID, make: makeTrainingDataCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TD-Cut-Narrator out/training-data-ai-cut-narrator.mp4'}}},
  // (the Risk and Knowledge films: the user, 2026-11-24: "now do risk and knowledge and do their mobile version": Risk & Liability, Meal & Rest Breaks, Prediction & AI;
  // Standardizing Enterprise, Powering Franchising, Innovating Consulting, Content Adaptation: lib/remotion/riskCut.mjs, breaksCut.mjs, predictionCut.mjs, standardizingCut.mjs,
  // franchisingCut.mjs, consultingCut.mjs, adaptationCut.mjs. Each draws its own vertical film when the picture is portrait: the look `remotion-mobile`, nothing more to say here)
  'risk-liability-v2': {id: RISK_CUT_ID, title: 'Risk & Liability · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeRiskCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RK-Cut out/risk-liability-cut.mp4',
    layouts: {[NARRATOR]: {id: RISK_CUT_ID, make: makeRiskCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RK-Cut-Narrator out/risk-liability-cut-narrator.mp4'}}},
  'meal-rest-breaks-v2': {id: BREAKS_CUT_ID, title: 'Meal & Rest Breaks · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeBreaksCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render BK-Cut out/meal-rest-breaks-cut.mp4',
    layouts: {[NARRATOR]: {id: BREAKS_CUT_ID, make: makeBreaksCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render BK-Cut-Narrator out/meal-rest-breaks-cut-narrator.mp4'}}},
  'prediction-ai-v2': {id: PREDICTION_CUT_ID, title: 'Prediction & AI · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makePredictionCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PA-Cut out/prediction-ai-cut.mp4',
    layouts: {[NARRATOR]: {id: PREDICTION_CUT_ID, make: makePredictionCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PA-Cut-Narrator out/prediction-ai-cut-narrator.mp4'}}},
  'standardizing-enterprise-v2': {id: STANDARDIZING_CUT_ID, title: 'Standardizing Enterprise · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeStandardizingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render SE-Cut out/standardizing-enterprise-cut.mp4',
    layouts: {[NARRATOR]: {id: STANDARDIZING_CUT_ID, make: makeStandardizingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render SE-Cut-Narrator out/standardizing-enterprise-cut-narrator.mp4'}}},
  'powering-franchising-v2': {id: FRANCHISING_CUT_ID, title: 'Powering Franchising · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeFranchisingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PF-Cut out/powering-franchising-cut.mp4',
    layouts: {[NARRATOR]: {id: FRANCHISING_CUT_ID, make: makeFranchisingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render PF-Cut-Narrator out/powering-franchising-cut-narrator.mp4'}}},
  'innovating-consulting-v2': {id: CONSULTING_CUT_ID, title: 'Innovating Consulting · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeConsultingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IC-Cut out/innovating-consulting-cut.mp4',
    layouts: {[NARRATOR]: {id: CONSULTING_CUT_ID, make: makeConsultingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render IC-Cut-Narrator out/innovating-consulting-cut-narrator.mp4'}}},
  'content-adaptation-v2': {id: ADAPTATION_CUT_ID, title: 'Content Adaptation · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeAdaptationCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CA-Cut out/content-adaptation-cut.mp4',
    layouts: {[NARRATOR]: {id: ADAPTATION_CUT_ID, make: makeAdaptationCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CA-Cut-Narrator out/content-adaptation-cut-narrator.mp4'}}},
  // (THE INTRODUCTION TO TASKMAVERICK, the user, 2026-11-23: "make an introduction video to taskmaverick just one 1-2 mins video": lib/remotion/introCut.mjs. It is not a board of the
  // storyboard: it has no slides and is not on the All videos page. It is the first video of the landing page (components/LandingFilm.jsx); it is registered here so that its voice
  // is made (`npm run gen:voice -- --video taskmaverick-intro --layout narrator`), the dev page /cut-stage can draw it, and its render command stands with the others)
  [INTRO_BOARD]: {id: INTRO_CUT_ID, title: 'Introduction · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeIntroCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TM-Intro out/taskmaverick-intro.mp4',
    layouts: {[NARRATOR]: {id: INTRO_CUT_ID, make: makeIntroCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render TM-Intro-Narrator out/taskmaverick-intro-narrator.mp4'}}},
  // (THE WEBSITE'S NEW VIDEOS, the user, 2026-11-25: "create for me a new video page in /storyboard with new videos for the website ... make it using remotion and same style as videos in
  // /storyboard?video=all-videos with everything same": the page Website videos, lib/storyboardWebsiteVideos.mjs. A board of that page is a film only, no slides. The first: Micro-Training,
  // lib/remotion/microTrainingCut.mjs, the user's own script)
  [MICRO_TRAINING_BOARD]: {id: MICRO_TRAINING_CUT_ID, title: 'Micro-Training · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeMicroTrainingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MT-Cut out/micro-training-cut.mp4',
    layouts: {[NARRATOR]: {id: MICRO_TRAINING_CUT_ID, make: makeMicroTrainingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MT-Cut-Narrator out/micro-training-cut-narrator.mp4'},
      // ('narrator-words': the narrator's film with only each sentence's key words on the screen and captions for its voice: the user, 2026-11-27; lib/remotion/microTrainingCut.mjs `WORDS_LAYOUT`)
      'narrator-words': {id: MICRO_TRAINING_CUT_ID, make: makeMicroTrainingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MT-Cut-Words out/micro-training-cut-words.mp4'},
      // ('narrator-swipe': the narrator's film in which the checklist's quiz is swiped up as a screen of its own, the video on top of it, then closed: the user, 2026-12-01; `SWIPE_LAYOUT`)
      'narrator-swipe': {id: MICRO_TRAINING_CUT_ID, make: makeMicroTrainingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MT-Cut-Narrator-Swipe out/micro-training-cut-narrator-swipe.mp4'},
      // ('narrator-motion': the narrator's film in the MOTION LOOK, flat backdrops that flip with a circle, kinetic key words, screens that spring and tilt in: the user, 2026-12-01,
      // "closely match the motion, the morphing the beauty of [a product explainer] while keeping our elements"; lib/remotion/motionCore.mjs, microTrainingCut.mjs `MOTION_LAYOUT`)
      'narrator-motion': {id: MICRO_TRAINING_CUT_ID, make: makeMicroTrainingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render MT-Cut-Narrator-Motion out/micro-training-cut-narrator-motion.mp4'},
      // ('narrator-motion-split': the motion look with two titles more, in which the plan lists THE FILM'S THREE SHORTER VIDEOS, `plan.splits`: the user, 2026-12-09, "split
      // training into 3 videos that are talking each about one specific idea"; lib/remotion/cutSplit.mjs, microTrainingCut.mjs `SPLIT_LAYOUT`. No variation has it: the page
      // plays the three under the film, lib/storyboardIllustrations.mjs `SPLITS`)
      'narrator-motion-split': {id: MICRO_TRAINING_CUT_ID, make: makeMicroTrainingCut}}},
  // (Certification Tracking, the website's next video: the user, 2026-11-30, "do now certification and workflow ... same style as training innovation where we go step by step"; lib/remotion/certTrackingCut.mjs)
  [CERT_TRACKING_BOARD]: {id: CERT_TRACKING_CUT_ID, title: 'Certification Tracking · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeCertTrackingCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CT-Cut out/certification-tracking-cut.mp4',
    layouts: {[NARRATOR]: {id: CERT_TRACKING_CUT_ID, make: makeCertTrackingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CT-Cut-Narrator out/certification-tracking-cut-narrator.mp4'},
      // ('narrator-motion': the narrator's film in the MOTION LOOK, as Training Innovation's Variation 7: the user, 2026-12-02, "make the second video same style as first video
      // variation of motion"; lib/remotion/motionCore.mjs, certTrackingCut.mjs `MOTION_LAYOUT`)
      'narrator-motion': {id: CERT_TRACKING_CUT_ID, make: makeCertTrackingCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render CT-Cut-Narrator-Motion out/certification-tracking-cut-narrator-motion.mp4'}}},
  // (Workflow Automation, the website's next video: the user, 2026-11-30, "do now certification and workflow ... same style as training innovation where we go step by step"; lib/remotion/workflowCut.mjs)
  [WORKFLOW_BOARD]: {id: WORKFLOW_CUT_ID, title: 'Workflow Automation · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeWorkflowCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render WA-Cut out/workflow-automation-cut.mp4',
    layouts: {[NARRATOR]: {id: WORKFLOW_CUT_ID, make: makeWorkflowCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render WA-Cut-Narrator out/workflow-automation-cut-narrator.mp4'},
      // ('narrator-motion': the narrator's film in the MOTION LOOK, as Training Innovation's Variation 7 and Certification Tracking's Variation 5: the user, 2026-12-03, "do next
      // video"; lib/remotion/motionCore.mjs, workflowCut.mjs `MOTION_LAYOUT`)
      'narrator-motion-split': {id: WORKFLOW_CUT_ID, make: makeWorkflowCut}, // (the telling its three shorter videos are cut from: the motion look + two opening titles; no variation plays it)
      'narrator-motion': {id: WORKFLOW_CUT_ID, make: makeWorkflowCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render WA-Cut-Narrator-Motion out/workflow-automation-cut-narrator-motion.mp4'}}},
  // (Auditing Effectively, the website's next video: the user, 2026-11-30, "do the next video"; lib/remotion/auditingWebCut.mjs)
  [AUDITING_WEB_BOARD]: {id: AUDITING_WEB_CUT_ID, title: 'Auditing Effectively · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeAuditingWebCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AE-Cut out/auditing-effectively-cut.mp4',
    layouts: {[NARRATOR]: {id: AUDITING_WEB_CUT_ID, make: makeAuditingWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AE-Cut-Narrator out/auditing-effectively-cut-narrator.mp4'},
      // ('narrator-motion': the narrator's film in the MOTION LOOK, as the three other website videos have it: the user, 2026-12-04, "work on Auditing Effectively now on
      // same style ... do motion design graphics"; lib/remotion/motionCore.mjs, auditingWebCut.mjs `MOTION_LAYOUT`)
      'narrator-motion': {id: AUDITING_WEB_CUT_ID, make: makeAuditingWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render AE-Cut-Narrator-Motion out/auditing-effectively-cut-narrator-motion.mp4'}}},
  // (Risk Prevention, Break Automation, Monitoring Live, Knowledge Continuity: the website's last four videos; the user, 2026-12-05, "do all the videos from Risk Prevention to
  // Knowledge Continuity, and put them in website"; each with the narrator's film and its MOTION LOOK, as the four before them)
  [RISK_WEB_BOARD]: {id: RISK_WEB_CUT_ID, title: 'Risk Prevention · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeRiskWebCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RP-Cut out/risk-prevention-cut.mp4',
    layouts: {[NARRATOR]: {id: RISK_WEB_CUT_ID, make: makeRiskWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RP-Cut-Narrator out/risk-prevention-cut-narrator.mp4'},
      'narrator-motion': {id: RISK_WEB_CUT_ID, make: makeRiskWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render RP-Cut-Narrator-Motion out/risk-prevention-cut-narrator-motion.mp4'}}},
  [BREAK_WEB_BOARD]: {id: BREAK_WEB_CUT_ID, title: 'Break Automation · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeBreakWebCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render BA-Cut out/break-automation-cut.mp4',
    layouts: {[NARRATOR]: {id: BREAK_WEB_CUT_ID, make: makeBreakWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render BA-Cut-Narrator out/break-automation-cut-narrator.mp4'},
      'narrator-motion': {id: BREAK_WEB_CUT_ID, make: makeBreakWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render BA-Cut-Narrator-Motion out/break-automation-cut-narrator-motion.mp4'}}},
  [MONITORING_WEB_BOARD]: {id: MONITORING_WEB_CUT_ID, title: 'Monitoring Live · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeMonitoringWebCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render ML-Cut out/monitoring-live-cut.mp4',
    layouts: {[NARRATOR]: {id: MONITORING_WEB_CUT_ID, make: makeMonitoringWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render ML-Cut-Narrator out/monitoring-live-cut-narrator.mp4'},
      'narrator-motion': {id: MONITORING_WEB_CUT_ID, make: makeMonitoringWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render ML-Cut-Narrator-Motion out/monitoring-live-cut-narrator-motion.mp4'}}},
  [KNOWLEDGE_WEB_BOARD]: {id: KNOWLEDGE_WEB_CUT_ID, title: 'Knowledge Continuity · Remotion cut', fps: CUT_FPS, width: CUT_W, height: CUT_H, make: makeKnowledgeWebCut,
    render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render KC-Cut out/knowledge-continuity-cut.mp4',
    layouts: {[NARRATOR]: {id: KNOWLEDGE_WEB_CUT_ID, make: makeKnowledgeWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render KC-Cut-Narrator out/knowledge-continuity-cut-narrator.mp4'},
      'narrator-motion': {id: KNOWLEDGE_WEB_CUT_ID, make: makeKnowledgeWebCut, render: 'cd "D:\\Documents\\Saas\\videos" && npx remotion render KC-Cut-Narrator-Motion out/knowledge-continuity-cut-narrator-motion.mp4'}}},
};
// How the board's cut is laid out, as the variation that plays has it (null: the cut's own way)
export const cutLayoutOf = edits => cutLookOf(edits)?.layout ?? null;
// THE MOBILE VARIATION (the look `remotion-mobile`; the user, 2026-11-23: "make a mobile variation (vertical videos instead of horizontal) for all the videos"; lib/remotion/mobileCore.mjs):
// the film its layout names (the narrator's), drawn as a VERTICAL picture. It is the same cut (the same id: its words, its titles, its voice); only the picture's size differs, and the
// film's frame draws itself for a portrait picture (components/remotion/CutParts.jsx `MobileFrame`). `cutMobileOf(edits)`: the variation that plays is it; `cutSizeOf(cut, edits)`: the
// picture's size, for the Player; `mobileRender(command)`: a film's render command for its mobile composition (<composition>-Mobile, <file>-mobile.mp4), its pictures drawn IN ORDER
// (`--concurrency=1`): the camera follows softly from one picture to the next, so each needs the one before
export const cutMobileOf = edits => !!cutLookOf(edits)?.mobile;
export const cutSizeOf = (cut, edits) => (cutMobileOf(edits) ? MOBILE.video : {width: cut.width, height: cut.height});
// How many shared audio tags Remotion's Player is given for a board's film (`numberOfSharedAudioTags`: every `<Audio>` on at one time takes one, and one more is taken on the
// frame a sound starts as another ends). Remotion's own 5 for a film with a voice alone; more for a board that has a sound-effects layout (a layout named '...sfx':
// lib/remotion/sfx.mjs `SFX_AUDIO_TAGS`). BY BOARD, whatever variation plays: the number cannot change while a Player is mounted (Remotion throws)
export const cutAudioTagsOf = board => (Object.keys(CUTS[board]?.layouts ?? {}).some(l => /sfx$/.test(l)) ? SFX_AUDIO_TAGS : 5);
export const mobileRender = command => String(command ?? '').replace(/ render (\S+) (\S+?)\.mp4$/, ' render $1-Mobile $2-mobile.mp4 --concurrency=1');
// The cut a board plays laid out `layout` (a layout that is a cut of its own: that one; the same object each time)
const laidOut = new Map();
export function cutFor(board, layout = null) {
  const c = CUTS[board], own = c && layout ? c.layouts?.[layout] : null;
  if (!own) return c ?? null;
  const key = `${board}|${layout}`;
  if (!laidOut.has(key)) laidOut.set(key, {...c, ...own, layouts: undefined, layout});
  return laidOut.get(key);
}
// The board's cut (as its edits lay it out, when they are given)
export const cutOf = (board, edits = null) => cutFor(board, edits ? cutLayoutOf(edits) : null);
export const cutPartOf = board => (CUTS[board] ? {id: CUT_PART, title: CUTS[board].title, frames: []} : null);
// The cut the board plays now: its playing variation's look is a Remotion cut and the board has one (else null: it plays its slides)
export const playingCutOf = (board, edits) => (edits && cutLookOf(edits) && CUTS[board] ? cutFor(board, cutLayoutOf(edits)) : null);
// The command that renders the board's cut as its variation lays it out
export const renderCommandOf = (board, edits) => { const layout = cutLayoutOf(edits), c = cutFor(board, layout), command = c ? (layout && c.renders?.[layout]) || c.render : null; return command && cutMobileOf(edits) ? mobileRender(command) : command; };
// The cut of a board as its edits have it (its retyped words, its variation's layout)
export const cutPlanOf = (board, edits) => { const layout = cutLayoutOf(edits), c = cutFor(board, layout); return c ? c.make(cutWordsOf(edits, c.id), {layout}) : null; };
