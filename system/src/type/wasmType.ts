export type WASM_FUNCTION = {
  _malloc(a: number): number;
  _free(a: number): number;

  _clearAllInfo(): void;
  _clearConstraints(): void;

  _setNodes(nodes: number, count: number, doInit: boolean): void;
  _setLinks(links: number, count: number): void;

  _setLocalNodesArray(nodes: number): void;
  _setLocalNodes(count: number): void;

  // Case
  _setLinkForceParaArray(nodes: number): void;
  _setLinkForcePara(count: number): void;

  _setManyBodyForceParaArray(nodes: number): void;
  _setManyBodyForcePara(count: number): void;

  _setCaseInfo(caseId: number, caseType: number): void;
  _caseTick(iter: number): boolean;

  _appendVRangeGlobal(
    k1: number,
    a1: number,
    b1: number,
    k2: number,
    a2: number,
    b2: number
  ): void;
  _appendERangeGlobal(
    k1: number,
    a1: number,
    b1: number,
    k2: number,
    a2: number,
    b2: number
  ): void;
  _appendVSimpleLocal(k: number, a: number, b: number): void;
  _appendESimpleLocal(k: number, a: number, b: number): void;
  _appendCenterLocal(
    k: number,
    a: number,
    b: number,
    x: number,
    y: number
  ): void;
  _appendRadialLocal(
    k: number,
    a: number,
    b: number,
    x: number,
    y: number,
    r: number
  ): void;

  _setIteration(iters: number): void;
  _setAlphaRange(min: number, max: number): void;

  _setAlpha(alpha: number): void;

  _solveSP(): void;
  _preTick(): void;

  _tick(iter: number): boolean;

  HEAPF32: Float32Array;
  HEAP32: Int32Array;
};

export class NodeInfoIndex {
  static readonly x = 0;
  static readonly y = 1;
}

export const NODE_INFO_SIZE = 2;

export class LinkInfoIndex {
  static readonly source = 0;
  static readonly target = 1;
}

export const LINK_INFO_SIZE = 2;

export const FLOAT_SIZE = 4;
export const INT32_SIZE = 4;
