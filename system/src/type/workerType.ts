import {
  Edge,
  NewConstraintConfig,
  NodeInfo,
  NodePositionArray,
  Parameter,
} from "./interface";

export type WorkerReceiveType =
  | "LOAD"
  | "STOP"
  | "START"
  | "COMPUTE"
  | "ANIMATE"
  | "CASE";

export type WorkerSendType =
  | "READY"
  | "LOADED"
  | "STOPPED"
  | "COMPUTED_STOPPED"
  | "GRAPH";

export interface WorkerNodeMessage {
  count: number;
}

export interface WorkerCaseMessage {
  nodes: WorkerNodeMessage;
  links: Edge[];
  maxIters: number;
  caseId: number;
  alpha: number;
  nodesData?: NodeInfo[];
  constraints?: NewConstraintConfig[];
  constraints2?: NewConstraintConfig[];
  selectedIndexes?: number[];
}

export type WorkerLoadMessage = {
  nodes?: WorkerNodeMessage;
  links?: Edge[];
  param: Parameter;
  iters: number;
  minAlpha?: number;
  maxAlpha?: number;
  constraints?: NewConstraintConfig[];
};

export interface WorkerReceiveMessage {
  type: WorkerReceiveType;
  payload: WorkerLoadMessage;
}

export type WorkerStatus = "READY" | "LOADED" | "STOPPED" | "COMPUTING";

export interface WorkerSendMessage {
  type: WorkerSendType;
  payload?: WorkerSendMessagePayLoad;
}

export type WorkerSendMessagePayLoad = NodePositionArray | undefined;
