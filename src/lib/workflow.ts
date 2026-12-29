import { architectureNodes } from "../data/content";

export const AGENT = architectureNodes.findIndex((n) => n.id === "agent");
export const APPROVAL = architectureNodes.findIndex((n) => n.id === "validation");
export const OUTPUT = architectureNodes.length - 1;

export interface WorkflowState {
  stage: number;
  running: boolean;
  approved: boolean;
  /** How many times the visitor has sent the draft back. */
  revisions: number;
}

export type WorkflowAction =
  | { type: "start" | "pause" | "resume" | "tick" | "approve" | "reject" | "reset" }
  | { type: "select"; stage: number };

export const initialWorkflow: WorkflowState = { stage: 0, running: false, approved: false, revisions: 0 };

/** The sample run always stops at the approval stage until the visitor decides. */
export function workflowReducer(s: WorkflowState, a: WorkflowAction): WorkflowState {
  switch (a.type) {
    case "start":
      return { ...initialWorkflow, running: true };
    case "reset":
      return initialWorkflow;
    case "pause":
      return { ...s, running: false };
    case "resume":
      return { ...s, running: s.stage < OUTPUT };
    case "tick": {
      if (!s.running || s.stage >= OUTPUT || (s.stage === APPROVAL && !s.approved)) return s;
      const stage = s.stage + 1;
      return { ...s, stage, running: stage < OUTPUT };
    }
    case "approve":
      return s.stage === APPROVAL ? { ...s, approved: true, stage: OUTPUT, running: false } : s;
    case "reject":
      return s.stage === APPROVAL
        ? { stage: AGENT, running: true, approved: false, revisions: s.revisions + 1 }
        : s;
    case "select":
      return { ...s, stage: Math.min(Math.max(a.stage, 0), OUTPUT), running: false };
  }
}
