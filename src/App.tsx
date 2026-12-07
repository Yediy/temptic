import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ShareLinkNotifier } from "@/components/passport/ShareLinkNotifier";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AppLayout } from "@/components/AppLayout";
import { ClientLayout } from "@/components/ClientLayout";
import { WorkerLayout } from "@/components/WorkerLayout";

// Auth pages
import AgencyLogin from "@/pages/auth/AgencyLogin";
import ClientLogin from "@/pages/auth/ClientLogin";
import WorkerLogin from "@/pages/auth/WorkerLogin";
import Register from "@/pages/auth/Register";
import Unauthorized from "@/pages/Unauthorized";
import AgencyForgotPassword from "@/pages/auth/AgencyForgotPassword";
import AgencyResetPassword from "@/pages/auth/AgencyResetPassword";

// Agency pages
import Dashboard from "@/pages/Dashboard";
import Tickets from "@/pages/Tickets";
import CreateTicket from "@/pages/CreateTicket";
import CreateWeeklyTicket from "@/pages/CreateWeeklyTicket";
import TicketDetail from "@/pages/TicketDetail";
import EditTicket from "@/pages/EditTicket";
import Clients from "@/pages/Clients";
import Workers from "@/pages/Workers";
import Archive from "@/pages/Archive";
import Templates from "@/pages/Templates";
import Billing from "@/pages/Billing";
import PendingInvites from "@/pages/PendingInvites";

// Admin pages
import AdminAgencies from "@/pages/admin/AdminAgencies";
import AdminTicketSearch from "@/pages/admin/AdminTicketSearch";
import AdminNotifications from "@/pages/admin/AdminNotifications";
import AdminRateLimits from "@/pages/admin/AdminRateLimits";
import AdminSecurityFindings from "@/pages/admin/AdminSecurityFindings";
import AdminPassportAccess from "@/pages/admin/AdminPassportAccess";

// Client pages
import ClientDashboard from "@/pages/client/ClientDashboard";
import ClientPending from "@/pages/client/ClientPending";
import ClientHistory from "@/pages/client/ClientHistory";
import ClientTicketSign from "@/pages/client/ClientTicketSign";
import ClientOnboarding from "@/pages/client/ClientOnboarding";
import ClientForgotPassword from "@/pages/auth/ClientForgotPassword";
import ClientResetPassword from "@/pages/auth/ClientResetPassword";

// Worker pages
import WorkerTickets from "@/pages/worker/WorkerTickets";
import WorkerSignoff from "@/pages/worker/WorkerSignoff";
import WorkerScreening, { WorkerScreeningDocument } from "@/pages/worker/WorkerScreening";
import WorkerHours from "@/pages/worker/WorkerHours";
import WorkerCheckIn from "@/pages/worker/WorkerCheckIn";
import SiteQrCodes from "@/pages/tto/SiteQrCodes";
import WorkerOnboarding from "@/pages/worker/WorkerOnboarding";
import WorkerForgotPassword from "@/pages/auth/WorkerForgotPassword";
import WorkerResetPassword from "@/pages/auth/WorkerResetPassword";

import QAChecklist from "@/pages/QAChecklist";
import Help from "@/pages/Help";
import Security from "@/pages/Security";
import Handoff from "@/pages/admin/Handoff";
import Terms from "@/pages/legal/Terms";
import Privacy from "@/pages/legal/Privacy";
import Contact from "@/pages/legal/Contact";
import NotFound from "./pages/NotFound";
import Unsubscribe from "@/pages/Unsubscribe";
import ApproveTicketLink from "@/pages/ApproveTicketLink";
import OAuthConsent from "@/pages/OAuthConsent";
import TalentList from "@/pages/talent/TalentList";
import TalentPassport from "@/pages/talent/TalentPassport";
import OnboardingKanban from "@/pages/onboarding/OnboardingKanban";
import OnboardingOsLayout from "@/pages/onboarding-os/OnboardingOsLayout";
import OnboardingOsDashboard from "@/pages/onboarding-os/OnboardingOsDashboard";
import OnboardingReadiness from "@/pages/onboarding-os/OnboardingReadiness";
import ClientRequirementsPage from "@/pages/onboarding-os/ClientRequirementsPage";
import OnboardingAssistantPage from "@/pages/onboarding-os/OnboardingAssistantPage";
import TrainingCatalog from "@/pages/training/TrainingCatalog";
import CoursePlayer from "@/pages/training/CoursePlayer";
import JobBoard from "@/pages/jobs/JobBoard";
import JobDetail from "@/pages/jobs/JobDetail";
import BlindReview from "@/pages/talent/BlindReview";
import ScreeningList from "@/pages/screening/ScreeningList";
import ScreeningAccessLog from "@/pages/screening/ScreeningAccessLog";
import ComplianceReport from "@/pages/screening/ComplianceReport";
import Scheduling from "@/pages/scheduling/Scheduling";
import Timecards from "@/pages/timecards/Timecards";
import Reports from "@/pages/reports/Reports";
import AICenter from "@/pages/ai-center/AICenter";
import NetworkPage from "@/pages/network/Network";
import { ModulePlaceholder } from "@/components/ModulePlaceholder";
import WoicLayout from "@/pages/woic/WoicLayout";
import WoicCognitive from "@/pages/woic/WoicCognitive";

import WoicIdentity from "@/pages/woic/WoicIdentity";
import WoicKnowledge from "@/pages/woic/WoicKnowledge";
import WoicDecisions from "@/pages/woic/WoicDecisions";
import WoicRecommendations from "@/pages/woic/WoicRecommendations";
import WoicPredictions from "@/pages/woic/WoicPredictions";
import WoicLearning from "@/pages/woic/WoicLearning";
import WoicCompliance from "@/pages/woic/WoicCompliance";
import WoicContext from "@/pages/woic/WoicContext";
import WoicRegistry from "@/pages/woic/WoicRegistry";
import WoicAuditTrail from "@/pages/woic/WoicAuditTrail";
import GraphLayout from "@/pages/graph/GraphLayout";
import GraphExplorer from "@/pages/graph/GraphExplorer";
import GraphIntelligence from "@/pages/graph/GraphIntelligence";
import GraphPaths from "@/pages/graph/GraphPaths";
import GraphTaxonomy from "@/pages/graph/GraphTaxonomy";
import PlatformOverview from "@/pages/graph/PlatformOverview";
import DomainGraphPage from "@/pages/graph/DomainGraphPage";
import DependencyGraph from "@/pages/graph/DependencyGraph";
import ImpactAnalysis from "@/pages/graph/ImpactAnalysis";
import GraphSearchPage from "@/pages/graph/GraphSearch";
import SavedViews from "@/pages/graph/SavedViews";
import GraphSettings from "@/pages/graph/GraphSettings";
import SimulationLayout from "@/pages/simulation/SimulationLayout";
import SimulationHome from "@/pages/simulation/SimulationHome";
import ScenarioBuilder from "@/pages/simulation/ScenarioBuilder";
import ScenarioLibrary from "@/pages/simulation/ScenarioLibrary";
import CompareScenarios from "@/pages/simulation/CompareScenarios";
import LiveRuns from "@/pages/simulation/LiveRuns";
import SimulationHistory from "@/pages/simulation/SimulationHistory";
import ProjectedTimeline from "@/pages/simulation/ProjectedTimeline";
import ImpactMap from "@/pages/simulation/ImpactMap";
import RiskExplorer from "@/pages/simulation/RiskExplorer";
import AssumptionInspector from "@/pages/simulation/AssumptionInspector";
import Calibration from "@/pages/simulation/Calibration";
import SavedSimulations from "@/pages/simulation/SavedSimulations";
import SimulationSettings from "@/pages/simulation/SimulationSettings";
import AutonomyLayout from "@/pages/autonomy/AutonomyLayout";
import OperationsOverview from "@/pages/autonomy/OperationsOverview";
import LiveCoordinations from "@/pages/autonomy/LiveCoordinations";
import AutonomyObjectives from "@/pages/autonomy/ObjectivesPage";
import AutonomyPlans from "@/pages/autonomy/PlansPage";
import AutonomyTasks from "@/pages/autonomy/TasksPage";
import ActorCenter from "@/pages/autonomy/ActorCenter";
import AuthorityCenter from "@/pages/autonomy/AuthorityCenter";
import ApprovalQueue from "@/pages/autonomy/ApprovalQueue";
import InterventionCenter from "@/pages/autonomy/InterventionCenter";
import AutonomyEscalations from "@/pages/autonomy/EscalationsPage";
import AutonomyLedger from "@/pages/autonomy/AutonomyLedger";
import AutonomyPerformance from "@/pages/autonomy/PerformancePage";
import IncidentCenter from "@/pages/autonomy/IncidentCenter";
import AutonomySettings from "@/pages/autonomy/AutonomySettings";
import ArchitectureLayout from "@/pages/architecture/ArchitectureLayout";
import ArchitectureOverview from "@/pages/architecture/ArchitectureOverview";
import PlatformOrganisms from "@/pages/architecture/PlatformOrganisms";
import OrganismDetail from "@/pages/architecture/OrganismDetail";
import PlatformLayers from "@/pages/architecture/PlatformLayers";
import PlatformDomains from "@/pages/architecture/PlatformDomains";
import DependencyExplorer from "@/pages/architecture/DependencyExplorer";
import DataOwnership from "@/pages/architecture/DataOwnership";
import ApiCatalog from "@/pages/architecture/ApiCatalog";
import EventCatalog from "@/pages/architecture/EventCatalog";
import PermissionRegistry from "@/pages/architecture/PermissionRegistry";
import PlatformContracts from "@/pages/architecture/PlatformContracts";
import CapabilitySpecs from "@/pages/architecture/CapabilitySpecs";
import PlatformDnaPage from "@/pages/architecture/PlatformDnaPage";
import AdrsPage from "@/pages/architecture/AdrsPage";
import ConstitutionViewer from "@/pages/architecture/ConstitutionViewer";
import VersionsPage from "@/pages/architecture/VersionsPage";
import CompatibilityMatrix from "@/pages/architecture/CompatibilityMatrix";
import ArchitectureHealth from "@/pages/architecture/ArchitectureHealth";
import ChangeImpact from "@/pages/architecture/ChangeImpact";
import TechnicalDebt from "@/pages/architecture/TechnicalDebt";
import IpRegister from "@/pages/architecture/IpRegister";
import EngineerSearch from "@/pages/architecture/EngineerSearch";
import ArchSettings from "@/pages/architecture/ArchSettings";
import CognitionLayout from "@/pages/cognition/CognitionLayout";
import CognitiveOverview from "@/pages/cognition/CognitiveOverview";
import ActiveSessions from "@/pages/cognition/ActiveSessions";
import CognitiveRequests from "@/pages/cognition/CognitiveRequests";
import FacultyRegistry from "@/pages/cognition/FacultyRegistry";
import EvidenceExplorer from "@/pages/cognition/EvidenceExplorer";
import ClaimExplorer from "@/pages/cognition/ClaimExplorer";
import ContradictionCenter from "@/pages/cognition/ContradictionCenter";
import UncertaintyCenter from "@/pages/cognition/UncertaintyCenter";
import ModelOperations from "@/pages/cognition/ModelOperations";
import CognitiveBudgets from "@/pages/cognition/CognitiveBudgets";
import CognitiveEscalations from "@/pages/cognition/EscalationCenter";
import CognitivePerformance from "@/pages/cognition/CognitivePerformance";
import CognitiveArchitecture from "@/pages/cognition/CognitiveArchitecture";
import CognitionSettings from "@/pages/cognition/CognitionSettings";
import PerceptionLayout from "@/pages/perception/PerceptionLayout";
import PerceptionOverview from "@/pages/perception/PerceptionOverview";
import LiveObservations from "@/pages/perception/LiveObservations";
import ContextPacks from "@/pages/perception/ContextPacks";
import EntityResolution from "@/pages/perception/EntityResolution";
import RelevanceView from "@/pages/perception/RelevanceView";
import AttentionSignals from "@/pages/perception/AttentionSignals";
import PerceptionContradictions from "@/pages/perception/PerceptionContradictions";
import MissingInformation from "@/pages/perception/MissingInformation";
import ContextFreshness from "@/pages/perception/ContextFreshness";
import SourceHealth from "@/pages/perception/SourceHealth";
import PerceptionSettings from "@/pages/perception/PerceptionSettings";
import MemoryLayout from "@/pages/memory/MemoryLayout";
import MemoryOverview from "@/pages/memory/MemoryOverview";
import MemorySessions from "@/pages/memory/MemorySessions";
import CognitiveStateView from "@/pages/memory/CognitiveStateView";
import MemoryItems from "@/pages/memory/MemoryItems";
import GoalsView from "@/pages/memory/GoalsView";
import OpenQuestions from "@/pages/memory/OpenQuestions";
import HypothesesView from "@/pages/memory/HypothesesView";
import EvidenceView from "@/pages/memory/EvidenceView";
import CheckpointCenter from "@/pages/memory/CheckpointCenter";
import CompressionView from "@/pages/memory/CompressionView";
import MemoryLifecycleView from "@/pages/memory/MemoryLifecycle";
import MemoryBudgets from "@/pages/memory/MemoryBudgets";
import MemoryHealth from "@/pages/memory/MemoryHealth";
import ReasoningLayout from "@/pages/reasoning/ReasoningLayout";
import ReasoningOverview from "@/pages/reasoning/ReasoningOverview";
import ActiveReasoning from "@/pages/reasoning/ActiveReasoning";
import ReasoningConclusions from "@/pages/reasoning/Conclusions";
import HypothesesExplorer from "@/pages/reasoning/HypothesesExplorer";
import EvidenceMatrix from "@/pages/reasoning/EvidenceMatrix";
import ReasoningContradictions from "@/pages/reasoning/Contradictions";
import ReasoningAlternatives from "@/pages/reasoning/Alternatives";
import CriticalReview from "@/pages/reasoning/CriticalReview";
import Causality from "@/pages/reasoning/Causality";
import ModelDisagreement from "@/pages/reasoning/ModelDisagreement";
import ReasoningHistory from "@/pages/reasoning/ReasoningHistory";
import ReasoningHealth from "@/pages/reasoning/ReasoningHealth";
import OptimizationLayout from "@/pages/optimization/OptimizationLayout";
import OptimizationHome from "@/pages/optimization/OptimizationHome";
import ObjectiveBuilder from "@/pages/optimization/ObjectiveBuilder";
import ConstraintCenter from "@/pages/optimization/ConstraintCenter";
import StrategyExplorer from "@/pages/optimization/StrategyExplorer";
import CompareStrategies from "@/pages/optimization/CompareStrategies";
import ParetoExplorer from "@/pages/optimization/ParetoExplorer";
import SensitivityLab from "@/pages/optimization/SensitivityLab";
import ResourcePlanner from "@/pages/optimization/ResourcePlanner";
import RiskTradeoffs from "@/pages/optimization/RiskTradeoffs";
import OptimizationRuns from "@/pages/optimization/OptimizationRuns";
import OptCalibration from "@/pages/optimization/OptCalibration";
import SavedOptimizations from "@/pages/optimization/SavedOptimizations";
import OptimizationSettings from "@/pages/optimization/OptimizationSettings";
import RecruitLayout from "@/pages/recruit/RecruitLayout";
import RecruitDashboard from "@/pages/recruit/RecruitDashboard";
import RecruitCandidates from "@/pages/recruit/RecruitCandidates";
import RecruitMarketplace from "@/pages/recruit/RecruitMarketplace";
import RecruitJobs from "@/pages/recruit/RecruitJobs";
import RecruitClientsPage from "@/pages/recruit/RecruitClients";
import RecruitPipeline from "@/pages/recruit/RecruitPipeline";
import RecruitInterviews from "@/pages/recruit/RecruitInterviews";
import RecruitPlacements from "@/pages/recruit/RecruitPlacements";
import RecruitAnalytics from "@/pages/recruit/RecruitAnalytics";
import RecruitAssistant from "@/pages/recruit/RecruitAssistant";
import PassportLayout from "@/pages/passport/PassportLayout";
import PassportHome from "@/pages/passport/PassportHome";
import PassportRedirect from "@/pages/passport/PassportRedirect";
import PassportSettings from "@/pages/passport/PassportSettings";
import {
  PassportIdentity, PassportSkills, PassportCertifications, PassportTraining,
  PassportEmployment, PassportCompliancePage, PassportDocuments,
  PassportCareerCoach, PassportOpportunities,
} from "@/pages/passport/PassportTabs";
import PassportTimelineView from "@/pages/passport/PassportTimelineView";
import PassportReputation from "@/pages/passport/PassportReputation";
import PassportVerifications from "@/pages/passport/PassportVerifications";
import PassportBadges from "@/pages/passport/PassportBadges";
import PassportSharing from "@/pages/passport/PassportSharing";
import PassportSharedView from "@/pages/passport/PassportSharedView";
import PassportPortfolioManager from "@/pages/passport/PassportPortfolioManager";
import TwinIndex from "@/pages/twin/TwinIndex";
import TwinLayout from "@/pages/twin/TwinLayout";
import TwinDashboard from "@/pages/twin/TwinDashboard";
import TwinCapabilities from "@/pages/twin/TwinCapabilities";
import TwinPredictions from "@/pages/twin/TwinPredictions";
import TwinCareerSim from "@/pages/twin/TwinCareerSim";
import TwinAssignmentSim from "@/pages/twin/TwinAssignmentSim";
import TwinCoaching from "@/pages/twin/TwinCoaching";
import TwinGrowth from "@/pages/twin/TwinGrowth";
import TwinTimeline from "@/pages/twin/TwinTimeline";
import TwinKnowledgeGraph from "@/pages/twin/TwinKnowledgeGraph";
import TwinOrganization from "@/pages/twin/TwinOrganization";
import TtoLayout from "@/pages/tto/TtoLayout";
import TtoContracts from "@/pages/tto/Contracts";
import TtoAssignments from "@/pages/tto/Assignments";
import TtoNewTimeTicket from "@/pages/tto/NewTimeTicket";
import PbLayout from "@/pages/pb/PbLayout";
import PayrollCommandCenter from "@/pages/pb/PayrollCommandCenter";
import PayrollRuns from "@/pages/pb/PayrollRuns";
import PayrollExceptionCenter from "@/pages/pb/PayrollExceptionCenter";
import Invoices from "@/pages/pb/Invoices";
import PaymentCenter from "@/pages/pb/PaymentCenter";
import RateBook from "@/pages/pb/RateBook";
import CommissionCenter from "@/pages/pb/CommissionCenter";
import MarginIntelligence from "@/pages/pb/MarginIntelligence";
import FinancialForecast from "@/pages/pb/FinancialForecast";
import ExecutiveDashboard from "@/pages/pb/ExecutiveDashboard";
import PbAnalytics from "@/pages/pb/PbAnalytics";
import PbCompliance from "@/pages/pb/PbCompliance";
import PbIntegrations from "@/pages/pb/PbIntegrations";
import ClientWorkspaceLayout from "@/pages/cc/ClientWorkspaceLayout";
import CcCommandCenter from "@/pages/cc/CommandCenter";
import CcJobOrders from "@/pages/cc/JobOrderCenter";
import CcCandidates from "@/pages/cc/CandidateReview";
import CcApprovals from "@/pages/cc/ApprovalCenter";
import CcDocuments from "@/pages/cc/DocumentCenter";
import CcCommunication from "@/pages/cc/CommunicationCenter";
import CcRequests from "@/pages/cc/ServiceRequests";
import CcAnalytics from "@/pages/cc/ClientAnalytics";
import CcAdvisor from "@/pages/cc/ClientAdvisor";
import CcCalendar from "@/pages/cc/CcCalendar";
import CcNotifs from "@/pages/cc/NotificationsCenter";
import CcExecutive from "@/pages/cc/ExecutiveView";
import CcPermissions from "@/pages/cc/Permissions";
import CcApi from "@/pages/cc/ClientApiKeys";
import TimeTicketDashboard from "@/pages/tto/TimeTicketDashboard";
import WorkerTimeCenter from "@/pages/tto/WorkerTimeCenter";
import SupervisorApprovalCenter from "@/pages/tto/SupervisorApprovalCenter";
import CorrectionQueue from "@/pages/tto/CorrectionQueue";
import PayrollPrep from "@/pages/tto/PayrollPrep";
import BillingPrep from "@/pages/tto/BillingPrep";
import LiveLaborDashboard from "@/pages/tto/LiveLaborDashboard";
import LaborAnalytics from "@/pages/tto/LaborAnalytics";
import AuditCenter from "@/pages/tto/AuditCenter";
import AutomationLayout from "@/pages/automation/AutomationLayout";
import AutomationDashboard from "@/pages/automation/AutomationDashboard";
import RuleBuilder from "@/pages/automation/RuleBuilder";
import LiveMonitor from "@/pages/automation/LiveMonitor";
import TemplatesLibrary from "@/pages/automation/TemplatesLibrary";
import AgentActivity from "@/pages/automation/AgentActivity";
import AutomationLogs from "@/pages/automation/AutomationLogs";
import DeadLetterQueue from "@/pages/automation/DeadLetterQueue";
import AutomationAnalyticsPage from "@/pages/automation/AutomationAnalytics";
import WorkflowBuilder from "@/pages/automation/WorkflowBuilder";
import TriggersCatalog from "@/pages/automation/TriggersCatalog";
import ActionsCatalog from "@/pages/automation/ActionsCatalog";
import ConditionsCatalog from "@/pages/automation/ConditionsCatalog";
import ApprovalsCenter from "@/pages/automation/ApprovalsCenter";
import WorkflowTesting from "@/pages/automation/WorkflowTesting";
import AutomationSettings from "@/pages/automation/AutomationSettings";
import VersionHistory from "@/pages/automation/VersionHistory";
// Operational Intelligence Center (IWOS 4.9)
import ActivityLayout from "@/pages/activity/ActivityLayout";
import ActivityLiveEvents from "@/pages/activity/LiveEvents";
import ActivityExplorer from "@/pages/activity/EventExplorer";
import ActivityTimeline from "@/pages/activity/EventTimeline";
import ActivityReplay from "@/pages/activity/EventReplay";
import ActivitySystemHealth from "@/pages/activity/SystemHealth";
import ActivityNotifications from "@/pages/activity/ActivityNotifications";
import ActivityAi from "@/pages/activity/AiActivity";
import { OrganizationActivity as ActivityOrgs, WorkerActivity as ActivityWorkers } from "@/pages/activity/SubjectActivity";
import ActivityAudit from "@/pages/activity/AuditHistory";
import TimelineLayout from "@/pages/timeline/TimelineLayout";
import TimelineWorkspace from "@/pages/timeline/TimelineWorkspace";
import TimelineSavedViews from "@/pages/timeline/TimelineSavedViews";
import TimelineSettingsPage from "@/pages/timeline/TimelineSettings";
import CommsLayout from "@/pages/comms/CommsLayout";
import CommsInbox from "@/pages/comms/CommsInbox";
import CommsConversations from "@/pages/comms/CommsConversations";
import CommsAssistant from "@/pages/comms/CommsAssistant";
import CommsNotifications from "@/pages/comms/CommsNotifications";
import CommsBroadcasts from "@/pages/comms/CommsBroadcasts";
import CommsAnnouncements from "@/pages/comms/CommsAnnouncements";
import CommsCalls from "@/pages/comms/CommsCalls";
import CommsMeetings from "@/pages/comms/CommsMeetings";
import CommsTasks from "@/pages/comms/CommsTasks";
import CommsFiles from "@/pages/comms/CommsFiles";
import CommsHistory from "@/pages/comms/CommsHistory";
import CommsSearch from "@/pages/comms/CommsSearch";
import CommsAnalytics from "@/pages/comms/CommsAnalytics";
import CommsTemplates from "@/pages/comms/CommsTemplates";
import CommsSettings from "@/pages/comms/CommsSettings";
import KnowledgeLayout from "@/pages/knowledge/KnowledgeLayout";
import KnowledgeHome from "@/pages/knowledge/KnowledgeHome";
import KnowledgeSearchPage from "@/pages/knowledge/KnowledgeSearchPage";
import KnowledgeInsights from "@/pages/knowledge/KnowledgeInsights";
import KnowledgeGraphPage from "@/pages/knowledge/KnowledgeGraphPage";
import KnowledgeCollections from "@/pages/knowledge/KnowledgeCollections";
import KnowledgeApprovals from "@/pages/knowledge/KnowledgeApprovals";
import KnowledgeAnalyticsPage from "@/pages/knowledge/KnowledgeAnalytics";
import KnowledgeSettingsPage from "@/pages/knowledge/KnowledgeSettings";
import {
  KnowledgeBase, KnowledgePolicies, KnowledgeSops, KnowledgeRegulations,
  KnowledgeTraining, KnowledgeCertifications, KnowledgeDocuments,
} from "@/pages/knowledge/KnowledgeSections";
import OicLayout from "@/pages/oic/OicLayout";
import MissionControl from "@/pages/oic/MissionControl";
import OrganizationHealthPage from "@/pages/oic/OrganizationHealthPage";
import LiveEventStreamPage from "@/pages/oic/LiveEventStreamPage";
import OicRiskCenter from "@/pages/oic/RiskCenter";
import OicExecutiveOverview from "@/pages/oic/ExecutiveOverview";

const queryClient = new QueryClient();

function LoginRedirect() {
  const { user, portalType, loading } = useAuth();
  if (loading) return null;
  if (!user) return <AgencyLogin />;
  if (portalType === "client") return <Navigate to="/client" replace />;
  if (portalType === "worker") return <Navigate to="/worker" replace />;
  return <Navigate to="/" replace />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ShareLinkNotifier />
          <Routes>
            {/* Public auth routes */}
            <Route path="/login" element={<LoginRedirect />} />
            <Route path="/client/login" element={<ClientLogin />} />
            <Route path="/worker/login" element={<WorkerLogin />} />
            <Route path="/worker/sign-off" element={<WorkerSignoff />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/client/onboarding/:token" element={<ClientOnboarding />} />
            <Route path="/forgot-password" element={<AgencyForgotPassword />} />
            <Route path="/reset-password" element={<AgencyResetPassword />} />
            <Route path="/client/forgot-password" element={<ClientForgotPassword />} />
            <Route path="/client/reset-password" element={<ClientResetPassword />} />
            <Route path="/worker/forgot-password" element={<WorkerForgotPassword />} />
            <Route path="/worker/reset-password" element={<WorkerResetPassword />} />
              <Route path="/passport/share/:token" element={<PassportSharedView />} />
              <Route path="/unsubscribe" element={<Unsubscribe />} />
              <Route path="/approve/:token" element={<ApproveTicketLink />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />

            {/* Public legal / info routes */}
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/contact" element={<Contact />} />

            {/* Agency portal */}
            <Route element={<ProtectedRoute allowedRoles={["super_admin", "agency_admin", "agency_owner", "compliance_specialist"]} />}>
              <Route element={<AppLayout />}>
                <Route path="/compliance" element={<ComplianceReport />} />
                <Route path="/screening/report/:id" element={<WorkerScreeningDocument kind="report" mode="agency" />} />
                <Route path="/screening/consent/:id" element={<WorkerScreeningDocument kind="consent" mode="agency" />} />
                <Route path="/screening/access-log" element={<ScreeningAccessLog />} />
              </Route>
            </Route>
            <Route element={<ProtectedRoute allowedRoles={["super_admin", "agency_admin", "dispatcher", "payroll", "viewer"]} redirectTo="/login" />}>
              <Route element={<AppLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/help" element={<Help />} />
                <Route path="/tickets" element={<Tickets />} />
                <Route path="/tickets/create" element={<CreateTicket />} />
                <Route path="/tickets/create/weekly" element={<CreateWeeklyTicket />} />
                <Route path="/tickets/:id" element={<TicketDetail />} />
                <Route path="/tickets/:id/edit" element={<EditTicket />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/workers" element={<Workers />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/invites" element={<PendingInvites />} />
                <Route path="/billing" element={<Billing />} />
                <Route path="/qa" element={<QAChecklist />} />
                <Route path="/security" element={<Security />} />
                {/* Workforce OS: live modules */}
                <Route path="/talent" element={<TalentList />} />
                <Route path="/talent/:id" element={<TalentPassport />} />
                {/* Workforce OS: disclosed placeholders */}
                <Route path="/jobs" element={<JobBoard />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route path="/candidates" element={<BlindReview />} />
                <Route path="/screening" element={<ScreeningList />} />
                <Route path="/onboarding" element={<OnboardingKanban />} />
                <Route path="/training" element={<TrainingCatalog />} />
                <Route path="/training/:id" element={<CoursePlayer />} />
                <Route path="/scheduling" element={<Scheduling />} />
                <Route path="/onboarding-os" element={<OnboardingOsLayout />}>
                  <Route index element={<OnboardingOsDashboard />} />
                  <Route path="tasks" element={<OnboardingKanban />} />
                  <Route path="readiness" element={<OnboardingReadiness />} />
                  <Route path="requirements" element={<ClientRequirementsPage />} />
                  <Route path="assistant" element={<OnboardingAssistantPage />} />
                </Route>
                <Route path="/timecards" element={<Timecards />} />
                <Route path="/payroll" element={<ModulePlaceholder moduleKey="payroll" />} />
                <Route path="/ai-center" element={<AICenter />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/network" element={<NetworkPage />} />
                <Route path="/settings" element={<ModulePlaceholder moduleKey="settings" />} />
                {/* Recruit OS operating profile */}
                <Route path="/recruit" element={<RecruitLayout />}>
                  <Route index element={<RecruitDashboard />} />
                  <Route path="candidates" element={<RecruitCandidates />} />
                  <Route path="marketplace" element={<RecruitMarketplace />} />
                  <Route path="jobs" element={<RecruitJobs />} />
                  <Route path="clients" element={<RecruitClientsPage />} />
                  <Route path="pipeline" element={<RecruitPipeline />} />
                  <Route path="interviews" element={<RecruitInterviews />} />
                  <Route path="placements" element={<RecruitPlacements />} />
                  <Route path="analytics" element={<RecruitAnalytics />} />
                  <Route path="assistant" element={<RecruitAssistant />} />
                </Route>
                {/* Payroll & Billing OS (IWOS 4.6) */}
                <Route path="/pb" element={<PbLayout />}>
                  <Route index element={<PayrollCommandCenter />} />
                  <Route path="payroll" element={<PayrollRuns />} />
                  <Route path="exceptions" element={<PayrollExceptionCenter />} />
                  <Route path="invoices" element={<Invoices />} />
                  <Route path="payments" element={<PaymentCenter />} />
                  <Route path="rates" element={<RateBook />} />
                  <Route path="commissions" element={<CommissionCenter />} />
                  <Route path="margin" element={<MarginIntelligence />} />
                  <Route path="forecast" element={<FinancialForecast />} />
                  <Route path="executive" element={<ExecutiveDashboard />} />
                  <Route path="analytics" element={<PbAnalytics />} />
                  <Route path="compliance" element={<PbCompliance />} />
                  <Route path="integrations" element={<PbIntegrations />} />
                </Route>
                {/* Automation Studio (IWOS 4.8) */}
                <Route path="/automation" element={<AutomationLayout />}>
                  <Route index element={<AutomationDashboard />} />
                  <Route path="builder" element={<RuleBuilder />} />
                  <Route path="monitor" element={<LiveMonitor />} />
                  <Route path="templates" element={<TemplatesLibrary />} />
                  <Route path="agents" element={<AgentActivity />} />
                  <Route path="logs" element={<AutomationLogs />} />
                  <Route path="dead-letter" element={<DeadLetterQueue />} />
                  <Route path="analytics" element={<AutomationAnalyticsPage />} />
                  <Route path="workflow" element={<WorkflowBuilder />} />
                  <Route path="triggers" element={<TriggersCatalog />} />
                  <Route path="actions" element={<ActionsCatalog />} />
                  <Route path="conditions" element={<ConditionsCatalog />} />
                  <Route path="approvals" element={<ApprovalsCenter />} />
                  <Route path="testing" element={<WorkflowTesting />} />
                  <Route path="versions" element={<VersionHistory />} />
                  <Route path="settings" element={<AutomationSettings />} />
                </Route>
                {/* System Activity Center — Universal Event Fabric (IWOS 5.1B) */}
                <Route path="/activity" element={<ActivityLayout />}>
                  <Route index element={<ActivityLiveEvents />} />
                  <Route path="explorer" element={<ActivityExplorer />} />
                  <Route path="timeline" element={<ActivityTimeline />} />
                  <Route path="replay" element={<ActivityReplay />} />
                  <Route path="health" element={<ActivitySystemHealth />} />
                  <Route path="notifications" element={<ActivityNotifications />} />
                  <Route path="ai" element={<ActivityAi />} />
                  <Route path="organizations" element={<ActivityOrgs />} />
                  <Route path="workers" element={<ActivityWorkers />} />
                  <Route path="audit" element={<ActivityAudit />} />
                </Route>
                {/* Universal Timeline Workspace (IWOS 5.4B) */}
                <Route path="/timeline" element={<TimelineLayout />}>
                  <Route index element={<TimelineWorkspace scopeKey="global" />} />
                  <Route path="worker" element={<TimelineWorkspace scopeKey="worker" />} />
                  <Route path="organization" element={<TimelineWorkspace scopeKey="organization" />} />
                  <Route path="project" element={<TimelineWorkspace scopeKey="project" />} />
                  <Route path="assignment" element={<TimelineWorkspace scopeKey="assignment" />} />
                  <Route path="recruiting" element={<TimelineWorkspace scopeKey="recruiting" />} />
                  <Route path="compliance" element={<TimelineWorkspace scopeKey="compliance" />} />
                  <Route path="payroll" element={<TimelineWorkspace scopeKey="payroll" />} />
                  <Route path="communication" element={<TimelineWorkspace scopeKey="communication" />} />
                  <Route path="ai" element={<TimelineWorkspace scopeKey="ai" />} />
                  <Route path="automation" element={<TimelineWorkspace scopeKey="automation" />} />
                  <Route path="twin" element={<TimelineWorkspace scopeKey="twin" />} />
                  <Route path="explorer" element={<ActivityExplorer />} />
                  <Route path="views" element={<TimelineSavedViews />} />
                  <Route path="settings" element={<TimelineSettingsPage />} />
                </Route>
                {/* Knowledge Workspace (IWOS 5.5B) */}
                <Route path="/knowledge" element={<KnowledgeLayout />}>
                  <Route index element={<KnowledgeHome />} />
                  <Route path="search" element={<KnowledgeSearchPage />} />
                  <Route path="base" element={<KnowledgeBase />} />
                  <Route path="policies" element={<KnowledgePolicies />} />
                  <Route path="sops" element={<KnowledgeSops />} />
                  <Route path="regulations" element={<KnowledgeRegulations />} />
                  <Route path="training" element={<KnowledgeTraining />} />
                  <Route path="certifications" element={<KnowledgeCertifications />} />
                  <Route path="documents" element={<KnowledgeDocuments />} />
                  <Route path="insights" element={<KnowledgeInsights />} />
                  <Route path="graph" element={<KnowledgeGraphPage />} />
                  <Route path="collections" element={<KnowledgeCollections />} />
                  <Route path="approvals" element={<KnowledgeApprovals />} />
                  <Route path="analytics" element={<KnowledgeAnalyticsPage />} />
                  <Route path="settings" element={<KnowledgeSettingsPage />} />
                </Route>
                {/* Unified Communications Workspace (IWOS 5.6B) */}
                <Route path="/comms" element={<CommsLayout />}>
                  <Route index element={<CommsInbox />} />
                  <Route path="conversations" element={<CommsConversations />} />
                  <Route path="assistant" element={<CommsAssistant />} />
                  <Route path="notifications" element={<CommsNotifications />} />
                  <Route path="broadcasts" element={<CommsBroadcasts />} />
                  <Route path="announcements" element={<CommsAnnouncements />} />
                  <Route path="calls" element={<CommsCalls />} />
                  <Route path="meetings" element={<CommsMeetings />} />
                  <Route path="tasks" element={<CommsTasks />} />
                  <Route path="files" element={<CommsFiles />} />
                  <Route path="history" element={<CommsHistory />} />
                  <Route path="search" element={<CommsSearch />} />
                  <Route path="templates" element={<CommsTemplates />} />
                  <Route path="analytics" element={<CommsAnalytics />} />
                  <Route path="settings" element={<CommsSettings />} />
                </Route>
                {/* Operational Intelligence Center (IWOS 4.9) */}
                <Route path="/oic" element={<OicLayout />}>
                  <Route index element={<MissionControl />} />
                  <Route path="health" element={<OrganizationHealthPage />} />
                  <Route path="stream" element={<LiveEventStreamPage />} />
                  <Route path="risk" element={<OicRiskCenter />} />
                  <Route path="executive" element={<OicExecutiveOverview />} />
                </Route>
                {/* Client Collaboration Workspace (IWOS 4.7) */}
                <Route path="/cc/:clientId" element={<ClientWorkspaceLayout />}>
                  <Route index element={<CcCommandCenter />} />
                  <Route path="orders" element={<CcJobOrders />} />
                  <Route path="candidates" element={<CcCandidates />} />
                  <Route path="approvals" element={<CcApprovals />} />
                  <Route path="documents" element={<CcDocuments />} />
                  <Route path="communication" element={<CcCommunication />} />
                  <Route path="requests" element={<CcRequests />} />
                  <Route path="analytics" element={<CcAnalytics />} />
                  <Route path="advisor" element={<CcAdvisor />} />
                  <Route path="calendar" element={<CcCalendar />} />
                  <Route path="notifications" element={<CcNotifs />} />
                  <Route path="executive" element={<CcExecutive />} />
                  <Route path="permissions" element={<CcPermissions />} />
                  <Route path="api" element={<CcApi />} />
                </Route>
                {/* Digital Worker Twin (IWOS 4.4) */}
                <Route path="/twin" element={<TwinIndex />} />
                <Route path="/twin/:workerId" element={<TwinLayout />}>
                  <Route index element={<TwinDashboard />} />
                  <Route path="capabilities" element={<TwinCapabilities />} />
                  <Route path="predictions" element={<TwinPredictions />} />
                  <Route path="career" element={<TwinCareerSim />} />
                  <Route path="assignments" element={<TwinAssignmentSim />} />
                  <Route path="coaching" element={<TwinCoaching />} />
                  <Route path="growth" element={<TwinGrowth />} />
                  <Route path="timeline" element={<TwinTimeline />} />
                  <Route path="knowledge" element={<TwinKnowledgeGraph />} />
                  <Route path="organization" element={<TwinOrganization />} />
                </Route>
                {/* Workforce Passport (IWOS Build 4.1) */}
                <Route path="/passport" element={<PassportRedirect />} />
                <Route path="/passport/:passportId" element={<PassportLayout />}>
                  <Route index element={<PassportHome />} />
                  <Route path="identity" element={<PassportIdentity />} />
                  <Route path="verifications" element={<PassportVerifications />} />
                  <Route path="badges" element={<PassportBadges />} />
                  <Route path="sharing" element={<PassportSharing />} />
                  <Route path="skills" element={<PassportSkills />} />
                  <Route path="certifications" element={<PassportCertifications />} />
                  <Route path="training" element={<PassportTraining />} />
                  <Route path="employment" element={<PassportEmployment />} />
                  <Route path="compliance" element={<PassportCompliancePage />} />
                  <Route path="documents" element={<PassportDocuments />} />
                  <Route path="portfolio" element={<PassportPortfolioManager />} />
                  <Route path="reputation" element={<PassportReputation />} />
                  <Route path="timeline" element={<PassportTimelineView />} />
                  <Route path="coach" element={<PassportCareerCoach />} />
                  <Route path="opportunities" element={<PassportOpportunities />} />
                  <Route path="settings" element={<PassportSettings />} />
                </Route>
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["super_admin", "agency_owner", "agency_admin", "dispatcher", "payroll", "viewer"]} redirectTo="/login" />}>
              <Route element={<AppLayout />}>
                <Route path="/tto" element={<TtoLayout />}>
                  <Route index element={<TimeTicketDashboard />} />
                  <Route path="contracts" element={<TtoContracts />} />
                  <Route path="assignments" element={<TtoAssignments />} />
                  <Route path="new-ticket" element={<TtoNewTimeTicket />} />
                  <Route path="live" element={<LiveLaborDashboard />} />
                  <Route path="site-qr" element={<SiteQrCodes />} />
                  <Route path="approvals" element={<SupervisorApprovalCenter />} />
                  <Route path="corrections" element={<CorrectionQueue />} />
                  <Route path="payroll" element={<PayrollPrep />} />
                  <Route path="billing" element={<BillingPrep />} />
                  <Route path="analytics" element={<LaborAnalytics />} />
                  <Route path="audit" element={<AuditCenter />} />
                  <Route path="worker" element={<WorkerTimeCenter />} />
                </Route>
              </Route>
            </Route>

            {/* WOIC Administration Center — super_admin only */}
            <Route element={<ProtectedRoute allowedRoles={["super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/woic" element={<WoicLayout />}>
                  <Route index element={<WoicCognitive />} />
                  <Route path="cognitive" element={<WoicCognitive />} />
                  <Route path="identity" element={<WoicIdentity />} />

                  <Route path="knowledge" element={<WoicKnowledge />} />
                  <Route path="decisions" element={<WoicDecisions />} />
                  <Route path="recommendations" element={<WoicRecommendations />} />
                  <Route path="predictions" element={<WoicPredictions />} />
                  <Route path="learning" element={<WoicLearning />} />
                  <Route path="compliance" element={<WoicCompliance />} />
                  <Route path="context" element={<WoicContext />} />
                  <Route path="registry" element={<WoicRegistry />} />
                  <Route path="audit" element={<WoicAuditTrail />} />
                </Route>
              </Route>
            </Route>

            {/* IWOS Global Workforce Graph */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/graph" element={<GraphLayout />}>
                  <Route index element={<PlatformOverview />} />
                  <Route path="overview" element={<PlatformOverview />} />
                  <Route path="domain/:domainKey" element={<DomainGraphPage />} />
                  <Route path="dependencies" element={<DependencyGraph />} />
                  <Route path="impact" element={<ImpactAnalysis />} />
                  <Route path="search" element={<GraphSearchPage />} />
                  <Route path="views" element={<SavedViews />} />
                  <Route path="settings" element={<GraphSettings />} />
                  <Route path="explorer" element={<GraphExplorer />} />
                  <Route path="intelligence" element={<GraphIntelligence />} />
                  <Route path="paths" element={<GraphPaths />} />
                  <Route path="taxonomy" element={<GraphTaxonomy />} />
                </Route>
              </Route>
            </Route>


            {/* IWOS Platform Simulation Workspace (Phase 5.8B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/simulation" element={<SimulationLayout />}>
                  <Route index element={<SimulationHome />} />
                  <Route path="builder" element={<ScenarioBuilder />} />
                  <Route path="library" element={<ScenarioLibrary />} />
                  <Route path="compare" element={<CompareScenarios />} />
                  <Route path="runs" element={<LiveRuns />} />
                  <Route path="history" element={<SimulationHistory />} />
                  <Route path="timeline" element={<ProjectedTimeline />} />
                  <Route path="impact" element={<ImpactMap />} />
                  <Route path="risk" element={<RiskExplorer />} />
                  <Route path="assumptions" element={<AssumptionInspector />} />
                  <Route path="calibration" element={<Calibration />} />
                  <Route path="saved" element={<SavedSimulations />} />
                  <Route path="settings" element={<SimulationSettings />} />
                </Route>
              </Route>
            </Route>

            {/* IWOS Autonomous Operations Workspace (Phase 5.9B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/autonomy" element={<AutonomyLayout />}>
                  <Route index element={<OperationsOverview />} />
                  <Route path="coordinations" element={<LiveCoordinations />} />
                  <Route path="objectives" element={<AutonomyObjectives />} />
                  <Route path="plans" element={<AutonomyPlans />} />
                  <Route path="tasks" element={<AutonomyTasks />} />
                  <Route path="actors" element={<ActorCenter />} />
                  <Route path="authority" element={<AuthorityCenter />} />
                  <Route path="approvals" element={<ApprovalQueue />} />
                  <Route path="intervention" element={<InterventionCenter />} />
                  <Route path="escalations" element={<AutonomyEscalations />} />
                  <Route path="ledger" element={<AutonomyLedger />} />
                  <Route path="performance" element={<AutonomyPerformance />} />
                  <Route path="incidents" element={<IncidentCenter />} />
                  <Route path="settings" element={<AutonomySettings />} />
                </Route>
              </Route>
            </Route>


            {/* WOIC Cognitive Control & Observability Workspace (Phase 6.0B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/cognition" element={<CognitionLayout />}>
                  <Route index element={<CognitiveOverview />} />
                  <Route path="sessions" element={<ActiveSessions />} />
                  <Route path="requests" element={<CognitiveRequests />} />
                  <Route path="faculties" element={<FacultyRegistry />} />
                  <Route path="evidence" element={<EvidenceExplorer />} />
                  <Route path="claims" element={<ClaimExplorer />} />
                  <Route path="contradictions" element={<ContradictionCenter />} />
                  <Route path="uncertainty" element={<UncertaintyCenter />} />
                  <Route path="models" element={<ModelOperations />} />
                  <Route path="budgets" element={<CognitiveBudgets />} />
                  <Route path="escalations" element={<CognitiveEscalations />} />
                  <Route path="performance" element={<CognitivePerformance />} />
                  <Route path="architecture" element={<CognitiveArchitecture />} />
                  <Route path="settings" element={<CognitionSettings />} />
                </Route>
              </Route>
            </Route>

            {/* WOIC Perception & Context Workspace (Phase 6.1B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/perception" element={<PerceptionLayout />}>
                  <Route index element={<PerceptionOverview />} />
                  <Route path="observations" element={<LiveObservations />} />
                  <Route path="context-packs" element={<ContextPacks />} />
                  <Route path="entities" element={<EntityResolution />} />
                  <Route path="relevance" element={<RelevanceView />} />
                  <Route path="attention" element={<AttentionSignals />} />
                  <Route path="contradictions" element={<PerceptionContradictions />} />
                  <Route path="missing" element={<MissingInformation />} />
                  <Route path="freshness" element={<ContextFreshness />} />
                  <Route path="sources" element={<SourceHealth />} />
                  <Route path="settings" element={<PerceptionSettings />} />
                </Route>
              </Route>
            </Route>

            {/* WOIC Cognitive Memory Workspace (Phase 6.2B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/memory" element={<MemoryLayout />}>
                  <Route index element={<MemoryOverview />} />
                  <Route path="sessions" element={<MemorySessions />} />
                  <Route path="state" element={<CognitiveStateView />} />
                  <Route path="items" element={<MemoryItems />} />
                  <Route path="goals" element={<GoalsView />} />
                  <Route path="questions" element={<OpenQuestions />} />
                  <Route path="hypotheses" element={<HypothesesView />} />
                  <Route path="evidence" element={<EvidenceView />} />
                  <Route path="checkpoints" element={<CheckpointCenter />} />
                  <Route path="compression" element={<CompressionView />} />
                  <Route path="lifecycle" element={<MemoryLifecycleView />} />
                  <Route path="budgets" element={<MemoryBudgets />} />
                  <Route path="health" element={<MemoryHealth />} />
                </Route>
              </Route>
            </Route>

            {/* WOIC Reasoning & Evidence Workspace (Phase 6.3B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/reasoning" element={<ReasoningLayout />}>
                  <Route index element={<ReasoningOverview />} />
                  <Route path="active" element={<ActiveReasoning />} />
                  <Route path="conclusions" element={<ReasoningConclusions />} />
                  <Route path="hypotheses" element={<HypothesesExplorer />} />
                  <Route path="evidence" element={<EvidenceMatrix />} />
                  <Route path="contradictions" element={<ReasoningContradictions />} />
                  <Route path="alternatives" element={<ReasoningAlternatives />} />
                  <Route path="critical-review" element={<CriticalReview />} />
                  <Route path="causality" element={<Causality />} />
                  <Route path="disagreements" element={<ModelDisagreement />} />
                  <Route path="history" element={<ReasoningHistory />} />
                  <Route path="health" element={<ReasoningHealth />} />
                </Route>
              </Route>
            </Route>



            {/* IWOS Architecture & Governance Console (Phase 5.10B) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/architecture" element={<ArchitectureLayout />}>
                  <Route index element={<ArchitectureOverview />} />
                  <Route path="organisms" element={<PlatformOrganisms />} />
                  <Route path="organisms/:organismId" element={<OrganismDetail />} />
                  <Route path="layers" element={<PlatformLayers />} />
                  <Route path="domains" element={<PlatformDomains />} />
                  <Route path="dependencies" element={<DependencyExplorer />} />
                  <Route path="data-ownership" element={<DataOwnership />} />
                  <Route path="apis" element={<ApiCatalog />} />
                  <Route path="events" element={<EventCatalog />} />
                  <Route path="permissions" element={<PermissionRegistry />} />
                  <Route path="contracts" element={<PlatformContracts />} />
                  <Route path="capspecs" element={<CapabilitySpecs />} />
                  <Route path="dna" element={<PlatformDnaPage />} />
                  <Route path="adrs" element={<AdrsPage />} />
                  <Route path="constitution" element={<ConstitutionViewer />} />
                  <Route path="versions" element={<VersionsPage />} />
                  <Route path="compatibility" element={<CompatibilityMatrix />} />
                  <Route path="health" element={<ArchitectureHealth />} />
                  <Route path="impact" element={<ChangeImpact />} />
                  <Route path="debt" element={<TechnicalDebt />} />
                  <Route path="ip" element={<IpRegister />} />
                  <Route path="search" element={<EngineerSearch />} />
                  <Route path="settings" element={<ArchSettings />} />
                </Route>
              </Route>
            </Route>



            {/* IWOS Platform Optimization Workspace (Phase 5.8D) */}
            <Route element={<ProtectedRoute allowedRoles={["agency_admin", "super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/optimization" element={<OptimizationLayout />}>
                  <Route index element={<OptimizationHome />} />
                  <Route path="objectives" element={<ObjectiveBuilder />} />
                  <Route path="constraints" element={<ConstraintCenter />} />
                  <Route path="strategies" element={<StrategyExplorer />} />
                  <Route path="compare" element={<CompareStrategies />} />
                  <Route path="pareto" element={<ParetoExplorer />} />
                  <Route path="sensitivity" element={<SensitivityLab />} />
                  <Route path="resources" element={<ResourcePlanner />} />
                  <Route path="risk" element={<RiskTradeoffs />} />
                  <Route path="runs" element={<OptimizationRuns />} />
                  <Route path="calibration" element={<OptCalibration />} />
                  <Route path="saved" element={<SavedOptimizations />} />
                  <Route path="settings" element={<OptimizationSettings />} />
                </Route>
              </Route>
            </Route>

            {/* Admin-only routes (super_admin only) */}
            <Route element={<ProtectedRoute allowedRoles={["super_admin"]} redirectTo="/unauthorized" />}>
              <Route element={<AppLayout />}>
                <Route path="/admin/agencies" element={<AdminAgencies />} />
                <Route path="/admin/tickets" element={<AdminTicketSearch />} />
                <Route path="/admin/notifications" element={<AdminNotifications />} />
                <Route path="/admin/rate-limits" element={<AdminRateLimits />} />
                <Route path="/admin/security" element={<AdminSecurityFindings />} />
                <Route path="/admin/passport-access" element={<AdminPassportAccess />} />
                <Route path="/handoff" element={<Handoff />} />
              </Route>
            </Route>

            {/* Client portal */}
            <Route element={<ProtectedRoute allowedRoles={["client_user"]} redirectTo="/client/login" />}>
              <Route element={<ClientLayout />}>
                <Route path="/client" element={<ClientDashboard />} />
                <Route path="/client/pending" element={<ClientPending />} />
                <Route path="/client/ticket/:id" element={<ClientTicketSign />} />
                <Route path="/client/history" element={<ClientHistory />} />
              </Route>
            </Route>

            {/* Worker portal */}
            <Route element={<ProtectedRoute allowedRoles={["worker_user"]} redirectTo="/worker/login" />}>
              <Route element={<WorkerLayout />}>
                <Route path="/worker" element={<WorkerTickets />} />
                <Route path="/worker/time-tickets" element={<WorkerTimeCenter />} />
                <Route path="/worker/hours" element={<WorkerHours />} />
                <Route path="/worker/checkin/:siteId" element={<WorkerCheckIn />} />
                <Route path="/worker/onboarding" element={<WorkerOnboarding />} />
                <Route path="/worker/screening" element={<WorkerScreening />} />
                <Route path="/worker/screening/report/:id" element={<WorkerScreeningDocument key="report" kind="report" />} />
                <Route path="/worker/screening/consent/:id" element={<WorkerScreeningDocument key="consent" kind="consent" />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
