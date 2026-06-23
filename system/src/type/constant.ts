import { Parameter } from "./interface";

export const MAX_ITERS = 100;
export const NODE_RADIUS = 8;
export const ALPHA_MIN = 0.01;
export const ALPHA_MAX = 1.0;
export const LOCAL_CONTROL_NODES_MAX = 1000000;
export const ALPHA_DEFULT = 1.0;

export const RANGE_PARAM = [
  { label: "V²", value: 0 },
  { label: "E", value: 1 },
];

export const DIJ_METHOD_PARAM = [{ label: "Dijkstra", value: 0 }];

export const BSM_LAYOUT_PARAM: Parameter = {
  k1: 1,
  alpha1: 1,
  beta1: 1,
  range1: 0,
  k2: 1,
  alpha2: -1,
  beta2: -1,
  range2: 0,

  dijMethod: 0,

  maxIters: 300,
};

export const KK_LAYOUT_PARAM: Parameter = {
  k1: 2,
  alpha1: 1,
  beta1: 2,
  range1: 0,
  k2: 2,
  alpha2: 0,
  beta2: 1,
  range2: 0,

  dijMethod: 0,

  maxIters: 300,
};

export const FR_LAYOUT_PARAM: Parameter = {
  k1: 1,
  alpha1: 2,
  beta1: 1,
  range1: 1,
  k2: 1,
  alpha2: -1,
  beta2: 1,
  range2: 0,

  dijMethod: 4,

  maxIters: 300,
};
