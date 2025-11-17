export type Severity = "Low" | "Medium" | "High" | "Critical";
export type IncidentStatus = "Open" | "Under Review" | "Corrective Action" | "Closed";
export type InspectionStatus = "Scheduled" | "In Progress" | "Completed" | "Overdue";
export type TrainingStatus = "Planned" | "In Progress" | "Completed" | "Past Due";
export type ActionStatus = "Not Started" | "In Progress" | "Awaiting Verification" | "Completed";

export interface CorrectiveAction {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  status: ActionStatus;
  relatedRecord: {
    type: "Incident" | "Inspection" | "Training";
    id: string;
  };
  notes?: string;
}

export interface Incident {
  id: string;
  title: string;
  reference: string;
  reportedBy: string;
  location: string;
  reportedOn: string;
  severity: Severity;
  status: IncidentStatus;
  description: string;
  rootCause?: string;
  correctiveActions: string[];
}

export interface Inspection {
  id: string;
  site: string;
  inspector: string;
  scheduledFor: string;
  completedOn?: string;
  status: InspectionStatus;
  focusArea: string;
  findings: string[];
  score: number;
}

export interface TrainingEvent {
  id: string;
  topic: string;
  facilitator: string;
  scheduledFor: string;
  location: string;
  status: TrainingStatus;
  attendees: string[];
  certification?: string;
}

export interface AnalyticsSnapshot {
  incidentSummary: {
    total: number;
    open: number;
    closed: number;
    highRisk: number;
  };
  inspectionSummary: {
    total: number;
    completed: number;
    overdue: number;
    averageScore: number;
  };
  trainingSummary: {
    total: number;
    completed: number;
    upcoming: number;
    pastDue: number;
  };
  actionSummary: {
    total: number;
    overdue: number;
    completionRate: number;
  };
  riskMatrix: Array<{
    severity: Severity;
    likelihood: "Rare" | "Unlikely" | "Possible" | "Likely" | "Almost Certain";
    count: number;
  }>;
}

export interface DataStore {
  incidents: Incident[];
  inspections: Inspection[];
  trainings: TrainingEvent[];
  actions: CorrectiveAction[];
}
