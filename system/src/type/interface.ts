export interface NodeInfo {
  id: number; 
  name: string;
  x: number;
  y: number;
  label?: number;
  color?: string;
}

export interface LinksInfo {
  source: number;
  target: number;
}

export interface GraphData {
  nodes: NodeInfo[];
  links: LinksInfo[];
}

export interface MeasureInfo {
  totalRunTime: number;
}

export interface Parameter {
  k1: number;
  alpha1: number;
  beta1: number;
  range1: number;
  k2: number;
  alpha2: number;
  beta2: number;
  range2: number;

  dijMethod: number;
  maxIters: number;

  [key: string]: number;
}

interface ParamItem<TKey extends string = string> {
  title: string | JSX.Element;
  key: TKey;
}

interface ParamCategory<TSliderKey extends string, TSelectKey extends string> {
  slider: Array<ParamItem<TSliderKey>>;
  select: Array<ParamItem<TSelectKey>>;
}

export type attrParamCategory = ParamCategory<
  keyof Pick<Parameter, "k1" | "alpha1" | "beta1">,
  keyof Pick<Parameter, "range1" | "dijMethod">
>;

export type repParamCategory = ParamCategory<
  keyof Pick<Parameter, "k2" | "alpha2" | "beta2">,
  keyof Pick<Parameter, "range2" | "dijMethod">
>;

export type ParamConfig = {
  attr: attrParamCategory;
  rep: repParamCategory;
};

export type NodePosition = [number, number];
export type Edge = [number, number];

export type NodePositionArray = NodePosition[];

export type ForceType =
  | "gravity"
  | "repulsion"
  | "central"
  | "collision"
  | "radial";

export type ForceTypeD3 =
  | ForceType
  | "repulsionA"
  | "repulsionB"
  | "forceA"
  | "forceB"
  | "forceC"
  | "forceD"
  | "BSM_gravity"
  | "BSM_repulsion";

export type ScopeType = "E" | "V";
export type CentralDirectionType = "attract" | "repel";

export interface SingleForceParam {
  k: number;
  alpha: number;
  beta: number;
}

export interface OhterParam {
  scope: string;
  direction: string;
}

export interface ForceConfig {
  forceType: ForceTypeD3;
  label: string | JSX.Element;
  defaultParams: SingleForceParam;
  oursParams: SingleForceParam;
  otherParams: OhterParam;
  nodeIndex: number[];
}

export interface NewConstraintConfig {
  id: number;
  radius?: number;
  direction?: CentralDirectionType;
  scope?: ScopeType;
  forceType: ForceType;
  paramValues: SingleForceParam;
  selectedIds: number[];
}
