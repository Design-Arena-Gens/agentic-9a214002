"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { format } from "date-fns";
import Sidebar, { NavItemId } from "@/components/sidebar";
import Header from "@/components/header";
import StatCard from "@/components/stat-card";
import SectionCard from "@/components/section-card";
import IncidentsTable from "@/components/incidents-table";
import InspectionsTable from "@/components/inspections-table";
import TrainingsTable from "@/components/trainings-table";
import ActionsTable from "@/components/actions-table";
import Modal from "@/components/modal";
import IncidentForm from "@/components/incident-form";
import InspectionForm from "@/components/inspection-form";
import TrainingForm from "@/components/training-form";
import ActionForm from "@/components/action-form";
import RiskMatrix from "@/components/risk-matrix";
import AnalyticsTrendChart from "@/components/analytics-trend-chart";
import KeyRiskList from "@/components/key-risk-list";
import ActivityTimeline from "@/components/activity-timeline";
import Toast from "@/components/toast";
import MobileDrawer from "@/components/mobile-drawer";
import { fetcher, mutate as mutateRequest } from "@/lib/api";
import type {
  AnalyticsSnapshot,
  CorrectiveAction,
  Incident,
  Inspection,
  TrainingEvent
} from "@/types/ehs";

type IncidentPayload = Omit<Incident, "id" | "reference" | "correctiveActions"> & {
  correctiveActions?: string[];
};

interface ModalState<T> {
  open: boolean;
  mode: "create" | "edit";
  record?: T;
}

type ToastState = { message: string; type: "success" | "error" } | null;

export default function DashboardShell() {
  const [activeView, setActiveView] = useState<NavItemId>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [incidentModal, setIncidentModal] = useState<ModalState<Incident>>({ open: false, mode: "create" });
  const [inspectionModal, setInspectionModal] = useState<ModalState<Inspection>>({ open: false, mode: "create" });
  const [trainingModal, setTrainingModal] = useState<ModalState<TrainingEvent>>({ open: false, mode: "create" });
  const [actionModal, setActionModal] = useState<ModalState<CorrectiveAction>>({ open: false, mode: "create" });
  const [toast, setToast] = useState<ToastState>(null);

  const {
    data: incidents = [],
    mutate: mutateIncidents
  } = useSWR<Incident[]>("/api/incidents", fetcher);
  const {
    data: inspections = [],
    mutate: mutateInspections
  } = useSWR<Inspection[]>("/api/inspections", fetcher);
  const {
    data: trainings = [],
    mutate: mutateTrainings
  } = useSWR<TrainingEvent[]>("/api/trainings", fetcher);
  const {
    data: actions = [],
    mutate: mutateActions
  } = useSWR<CorrectiveAction[]>("/api/actions", fetcher);
  const {
    data: analytics,
    mutate: mutateAnalytics
  } = useSWR<AnalyticsSnapshot>("/api/analytics", fetcher);

  const trendData = useMemo(() => {
    const now = new Date();
    const months: { month: string; key: string }[] = [];
    for (let i = 5; i >= 0; i -= 1) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ month: format(date, "MMM"), key: format(date, "yyyy-MM") });
    }

    const mapByMonth = <T, K extends keyof T>(items: T[], key: K) =>
      months.map(({ key: monthKey }) =>
        items.filter((item) => {
          const value = item[key];
          if (typeof value !== "string") return false;
          return value.startsWith(monthKey);
        }).length
      );

    const incidentCounts = mapByMonth(incidents, "reportedOn");
    const inspectionCounts = mapByMonth(inspections, "scheduledFor");
    const trainingCounts = mapByMonth(trainings, "scheduledFor");

    return months.map(({ month }, index) => ({
      month,
      incidents: incidentCounts[index],
      inspections: inspectionCounts[index],
      trainings: trainingCounts[index]
    }));
  }, [incidents, inspections, trainings]);

  const closeIncidentModal = () => setIncidentModal({ open: false, mode: "create" });
  const closeInspectionModal = () => setInspectionModal({ open: false, mode: "create" });
  const closeTrainingModal = () => setTrainingModal({ open: false, mode: "create" });
  const closeActionModal = () => setActionModal({ open: false, mode: "create" });

  const handleToast = (message: string, type: "success" | "error" = "success") => setToast({ message, type });
  const refreshAll = async () => {
    await Promise.all([mutateIncidents(), mutateInspections(), mutateTrainings(), mutateActions(), mutateAnalytics()]);
  };

  const upsertIncident = async (payload: IncidentPayload) => {
    if (incidentModal.mode === "edit" && incidentModal.record) {
      await mutateRequest<Incident>(`/api/incidents/${incidentModal.record.id}`, {
        method: "PUT",
        json: { ...payload, correctiveActions: incidentModal.record.correctiveActions }
      });
      handleToast("Incident updated");
    } else {
      await mutateRequest<Incident>("/api/incidents", {
        method: "POST",
        json: payload
      });
      handleToast("Incident created");
    }
    closeIncidentModal();
    await refreshAll();
  };

  const removeIncident = async (incident: Incident) => {
    await mutateRequest(`/api/incidents/${incident.id}`, { method: "DELETE" });
    handleToast("Incident deleted");
    await refreshAll();
  };

  const upsertInspection = async (payload: Omit<Inspection, "id">) => {
    if (inspectionModal.mode === "edit" && inspectionModal.record) {
      await mutateRequest<Inspection>(`/api/inspections/${inspectionModal.record.id}`, {
        method: "PUT",
        json: payload
      });
      handleToast("Inspection updated");
    } else {
      await mutateRequest<Inspection>("/api/inspections", {
        method: "POST",
        json: payload
      });
      handleToast("Inspection scheduled");
    }
    closeInspectionModal();
    await refreshAll();
  };

  const removeInspection = async (inspection: Inspection) => {
    await mutateRequest(`/api/inspections/${inspection.id}`, { method: "DELETE" });
    handleToast("Inspection deleted");
    await refreshAll();
  };

  const upsertTraining = async (payload: Omit<TrainingEvent, "id">) => {
    if (trainingModal.mode === "edit" && trainingModal.record) {
      await mutateRequest<TrainingEvent>(`/api/trainings/${trainingModal.record.id}`, {
        method: "PUT",
        json: payload
      });
      handleToast("Training updated");
    } else {
      await mutateRequest<TrainingEvent>("/api/trainings", {
        method: "POST",
        json: payload
      });
      handleToast("Training scheduled");
    }
    closeTrainingModal();
    await refreshAll();
  };

  const removeTraining = async (training: TrainingEvent) => {
    await mutateRequest(`/api/trainings/${training.id}`, { method: "DELETE" });
    handleToast("Training deleted");
    await refreshAll();
  };

  const upsertAction = async (payload: Omit<CorrectiveAction, "id">) => {
    if (actionModal.mode === "edit" && actionModal.record) {
      await mutateRequest<CorrectiveAction>(`/api/actions/${actionModal.record.id}`, {
        method: "PUT",
        json: payload
      });
      handleToast("Corrective action updated");
    } else {
      await mutateRequest<CorrectiveAction>("/api/actions", {
        method: "POST",
        json: payload
      });
      handleToast("Corrective action created");
    }
    closeActionModal();
    await refreshAll();
  };

  const removeAction = async (action: CorrectiveAction) => {
    await mutateRequest(`/api/actions/${action.id}`, { method: "DELETE" });
    handleToast("Corrective action removed");
    await refreshAll();
  };

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open Incidents"
          value={analytics?.incidentSummary.open ?? 0}
          change={{ trend: "down", value: "-6% vs last month" }}
          description="Active investigations requiring follow-up"
          accent="danger"
        />
        <StatCard
          label="Inspection Completion"
          value={`${analytics?.inspectionSummary.completed ?? 0}/${analytics?.inspectionSummary.total ?? 0}`}
          change={{ trend: "up", value: "+3 completed" }}
          description="Site walkthroughs finalized this quarter"
        />
        <StatCard
          label="Training Compliance"
          value={`${analytics?.trainingSummary.completed ?? 0} completed`}
          change={{ trend: "up", value: "+12 attendees" }}
          description="Employees current on required safety courses"
          accent="success"
        />
        <StatCard
          label="Action Closure Rate"
          value={`${analytics?.actionSummary.completionRate ?? 0}%`}
          change={{ trend: "steady", value: "On target" }}
          description="Corrective actions closed within due date"
          accent="primary"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <SectionCard title="Performance trends" description="Track monthly momentum across key EHS indicators">
          <AnalyticsTrendChart data={trendData} />
        </SectionCard>
        <SectionCard title="Key risk register" description="Most critical incidents flagged for leadership review">
          <KeyRiskList incidents={incidents} />
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard title="Risk heat map" description="Visualize likelihood vs severity distribution">
          <RiskMatrix data={analytics?.riskMatrix ?? []} />
        </SectionCard>
        <SectionCard title="Recent activity" description="Latest submissions across the program">
          <ActivityTimeline
            incidents={incidents}
            inspections={inspections}
            trainings={trainings}
            actions={actions}
          />
        </SectionCard>
      </div>
    </div>
  );

  const renderIncidents = () => (
    <SectionCard
      title="Incident log"
      description="Capture and track environmental, health, and safety incidents"
      action={(
        <button
          type="button"
          onClick={() => setIncidentModal({ open: true, mode: "create" })}
          className="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
        >
          New incident
        </button>
      )}
    >
      <IncidentsTable
        incidents={incidents}
        onEdit={(incident) => setIncidentModal({ open: true, mode: "edit", record: incident })}
        onDelete={removeIncident}
      />
    </SectionCard>
  );

  const renderInspections = () => (
    <SectionCard
      title="Inspection program"
      description="Plan, execute, and close site inspections"
      action={(
        <button
          type="button"
          onClick={() => setInspectionModal({ open: true, mode: "create" })}
          className="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
        >
          Schedule inspection
        </button>
      )}
    >
      <InspectionsTable
        inspections={inspections}
        onEdit={(inspection) => setInspectionModal({ open: true, mode: "edit", record: inspection })}
        onDelete={removeInspection}
      />
    </SectionCard>
  );

  const renderTrainings = () => (
    <SectionCard
      title="Training calendar"
      description="Coordinate competency and compliance programs"
      action={(
        <button
          type="button"
          onClick={() => setTrainingModal({ open: true, mode: "create" })}
          className="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
        >
          Schedule training
        </button>
      )}
    >
      <TrainingsTable
        trainings={trainings}
        onEdit={(training) => setTrainingModal({ open: true, mode: "edit", record: training })}
        onDelete={removeTraining}
      />
    </SectionCard>
  );

  const renderActions = () => (
    <SectionCard
      title="Corrective action tracker"
      description="Close the loop on investigations and audit findings"
      action={(
        <button
          type="button"
          onClick={() => setActionModal({ open: true, mode: "create" })}
          className="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500"
        >
          New corrective action
        </button>
      )}
    >
      <ActionsTable
        actions={actions}
        onEdit={(action) => setActionModal({ open: true, mode: "edit", record: action })}
        onDelete={removeAction}
      />
    </SectionCard>
  );

  const renderContent = () => {
    switch (activeView) {
      case "incidents":
        return renderIncidents();
      case "inspections":
        return renderInspections();
      case "trainings":
        return renderTrainings();
      case "actions":
        return renderActions();
      case "dashboard":
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar active={activeView} onSelect={setActiveView} />

      <MobileDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        active={activeView}
        onSelect={setActiveView}
      />

      <div className="flex flex-1 flex-col">
        <Header onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-6xl space-y-8">{renderContent()}</div>
        </main>
      </div>

      <Modal
        open={incidentModal.open}
        onClose={closeIncidentModal}
        title={incidentModal.mode === "edit" ? "Edit incident" : "Log new incident"}
        description="Standardized incident intake ensures consistent investigations."
      >
        <IncidentForm
          initialData={incidentModal.record}
          onSubmit={upsertIncident}
          onCancel={closeIncidentModal}
        />
      </Modal>

      <Modal
        open={inspectionModal.open}
        onClose={closeInspectionModal}
        title={inspectionModal.mode === "edit" ? "Update inspection" : "Schedule inspection"}
        description="Track walkthroughs and audits from planning to closure."
      >
        <InspectionForm
          initialData={inspectionModal.record}
          onSubmit={upsertInspection}
          onCancel={closeInspectionModal}
        />
      </Modal>

      <Modal
        open={trainingModal.open}
        onClose={closeTrainingModal}
        title={trainingModal.mode === "edit" ? "Update training" : "Schedule training"}
        description="Keep your workforce current on critical competencies."
      >
        <TrainingForm
          initialData={trainingModal.record}
          onSubmit={upsertTraining}
          onCancel={closeTrainingModal}
        />
      </Modal>

      <Modal
        open={actionModal.open}
        onClose={closeActionModal}
        title={actionModal.mode === "edit" ? "Update corrective action" : "New corrective action"}
        description="Assign accountable owners and due dates to drive closure."
      >
        <ActionForm
          initialData={actionModal.record}
          incidents={incidents.map((item) => ({ id: item.id, title: item.title }))}
          inspections={inspections.map((item) => ({ id: item.id, site: item.site }))}
          trainings={trainings.map((item) => ({ id: item.id, topic: item.topic }))}
          onSubmit={upsertAction}
          onCancel={closeActionModal}
        />
      </Modal>

      <Toast message={toast?.message ?? null} type={toast?.type ?? "success"} onDismiss={() => setToast(null)} />
    </div>
  );
}
