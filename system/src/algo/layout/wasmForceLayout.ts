import { LOCAL_CONTROL_NODES_MAX } from "../../type/constant";
import {
  CentralDirectionType,
  Edge,
  NewConstraintConfig,
  Parameter,
  ScopeType,
  SingleForceParam,
} from "../../type/interface";
import {
  FLOAT_SIZE,
  INT32_SIZE,
  LINK_INFO_SIZE,
  NODE_INFO_SIZE,
  NodeInfoIndex,
  WASM_FUNCTION,
} from "../../type/wasmType";
import {
  WorkerCaseMessage,
  WorkerLoadMessage,
  WorkerNodeMessage,
} from "../../type/workerType";
import WasmManager from "../wasm/controller/wasmManager";

class WasmForceLayout {
  private _wasmForce!: WASM_FUNCTION;
  private static _instance = new WasmForceLayout();

  private _nodesArray: Float32Array = new Float32Array();
  private _linksArray: Int32Array = new Int32Array();

  private _localNodesArray: Int32Array = new Int32Array();
  private _LinkForceParaArray: Int32Array = new Int32Array();
  private _ManyBodyForceParaArray: Int32Array = new Int32Array();

  private _nodesPtr: number = 0;
  private _linksPtr: number = 0;

  private _LinkForceParaPtr: number = 0;
  private _ManyBodyForceParaPtr: number = 0;
  private _localNodesPtr: number = 0;

  private _nodeNum: number = 0;
  private _linkNum: number = 0;

  constructor() {
    this.initWasm();
  }

  public static getInstance() {
    return this._instance;
  }

  public initGraph(graph: WorkerLoadMessage) {
    graph.nodes && graph.links && this.loadGraphData(graph.nodes, graph.links);
    graph.param && this.loadParam(graph.param);
    graph.constraints && this.addLocalConstraint(graph.constraints);
  }

  public loadMaxIters(iters: number) {
    this._wasmForce._setIteration(iters);
  }

  public loadAlpha(alpha: number) {
    this._wasmForce._setAlpha(alpha);
  }

  public loadAlphaRange(minAlpha: number, maxAlpha: number) {
    this._wasmForce._setAlphaRange(minAlpha, maxAlpha);
  }

  public getNodesPosition(): [number, number][] {
    const ret: [number, number][] = [];
    for (let i = 0; i < this._nodeNum; i++) {
      ret.push([
        this._nodesArray[i * NODE_INFO_SIZE + NodeInfoIndex.x],
        this._nodesArray[i * NODE_INFO_SIZE + NodeInfoIndex.y],
      ]);
    }
    return ret;
  }

  public preTick() {
    this._wasmForce._preTick();
  }

  public tick(iter: number): boolean {
    return this._wasmForce._tick(iter);
  }

  public caseTick(iter: number): boolean {
    return this._wasmForce._caseTick(iter);
  }

  public loadCaseInfo(Info: WorkerCaseMessage) {
    console.log(Info, "==========");

    this.loadGraphData(Info.nodes, Info.links);
    this._wasmForce._setCaseInfo(Info.caseId, Info.caseId);
  }

  private loadGraphData(nodes: WorkerNodeMessage, links: Edge[]) {
    this._wasmForce._clearAllInfo();
    nodes && this.setNodes(nodes);
    links && this.setLinks(links);
  }

  private loadParam(param: Parameter) {
    // console.log("xXXXXXXXXXXXXX", param);
    this._wasmForce._clearConstraints();
    const { range1, range2, k1, alpha1, beta1, k2, alpha2, beta2 } = param;
    const appendVRange = (k: number, alpha: number, beta: number) => {
      this._wasmForce._appendVRangeGlobal(k, alpha, beta, 0, 0, 0);
    };

    const appendERange = (k: number, alpha: number, beta: number) => {
      this._wasmForce._appendERangeGlobal(k, alpha, beta, 0, 0, 0);
    };

    if (range1 === 0 && range2 === 0) {

      this._wasmForce._appendVRangeGlobal(k1, alpha1, beta1, k2, alpha2, beta2);
    } else if (range1 === 1 && range2 === 1) {
      this._wasmForce._appendERangeGlobal(k1, alpha1, beta1, k2, alpha2, beta2);
    } else {
      // 一个 V 一个 E
      if (range1 === 0) {
        appendVRange(k1, alpha1, beta1);
        appendERange(-k2, alpha2, beta2);
      } else {
        appendERange(k1, alpha1, beta1);
        appendVRange(-k2, alpha2, beta2);
      }
    }
  }

  private addLocalConstraint(configs: NewConstraintConfig[]) {
    for (let i = 0; i < configs.length; i++) {
      const config = configs[i];
      this.addLocalNode(config.selectedIds);
      switch (config.forceType) {
        case "gravity":
          this.addSimpleConstraint(config.paramValues, config.scope ?? "V");
          break;
        case "repulsion":
          config.paramValues.k = -config.paramValues.k;
          this.addSimpleConstraint(config.paramValues, config.scope ?? "V");
          break;
        case "central":
          const [x, y] = this.getCenterPosition(config.selectedIds);
          this.addCentralConstraint(
            config.paramValues,
            config.direction ?? "attract",
            x,
            y,
          );
          break;
        case "collision":
          this.addCollisionConstraint(config.paramValues);
          break;
        case "radial":
          const [cx, cy] = this.getCenterPosition(config.selectedIds);
          this.addRadialConstraint(
            config.paramValues,
            config.radius ?? 5,
            cx,
            cy,
          );
          break;
      }
    }
  }

  private async initWasm() {
    WasmManager.getForceWasm().then((wasm) => {
      this._wasmForce = wasm;
      this._initLocalNodesArray();
    });
  }

  private _initLocalNodesArray() {
    this.buildLocalNodesArray();
    this._wasmForce._setLocalNodesArray(this._localNodesPtr);
    this._wasmForce._setLinkForceParaArray(this._LinkForceParaPtr);
    this._wasmForce._setManyBodyForceParaArray(this._ManyBodyForceParaPtr);
  }

  private buildLocalNodesArray() {
    this._localNodesPtr && this._wasmForce._free(this._localNodesPtr);

    this._LinkForceParaPtr && this._wasmForce._free(this._LinkForceParaPtr);
    this._ManyBodyForceParaPtr &&
      this._wasmForce._free(this._ManyBodyForceParaPtr);

    this._localNodesPtr = this._wasmForce._malloc(
      LOCAL_CONTROL_NODES_MAX * INT32_SIZE,
    );

    this._LinkForceParaPtr = this._wasmForce._malloc(
      LOCAL_CONTROL_NODES_MAX * INT32_SIZE,
    );
    this._ManyBodyForceParaPtr = this._wasmForce._malloc(
      LOCAL_CONTROL_NODES_MAX * INT32_SIZE,
    );

    this._localNodesArray = new Int32Array(
      this._wasmForce.HEAP32.buffer,
      this._localNodesPtr,
      LOCAL_CONTROL_NODES_MAX,
    );

    this._LinkForceParaArray = new Int32Array(
      this._wasmForce.HEAP32.buffer,
      this._LinkForceParaPtr,
      LOCAL_CONTROL_NODES_MAX,
    );

    this._ManyBodyForceParaArray = new Int32Array(
      this._wasmForce.HEAP32.buffer,
      this._ManyBodyForceParaPtr,
      LOCAL_CONTROL_NODES_MAX,
    );
  }

  private setNodes(nodes: WorkerNodeMessage) {
    this._nodeNum = nodes.count;
    this.buildNodesArray();

    this._wasmForce._setNodes(this._nodesPtr, this._nodeNum, true);
  }

  private buildNodesArray() {
    this._nodesPtr && this._wasmForce._free(this._nodesPtr);

    this._nodesPtr = this._wasmForce._malloc(
      this._nodeNum * NODE_INFO_SIZE * FLOAT_SIZE,
    );
    this._nodesArray = new Float32Array(
      this._wasmForce.HEAPF32.buffer,
      this._nodesPtr,
      this._nodeNum * NODE_INFO_SIZE,
    );
  }

  public setLinks(links: Edge[]) {
    this._linkNum = links.length;
    this.buildLinksArray();

    for (let i = 0; i < this._linkNum; i++) {
      this._linksArray[i * LINK_INFO_SIZE + 0] = links[i][0];
      this._linksArray[i * LINK_INFO_SIZE + 1] = links[i][1];
    }

    this._wasmForce._setLinks(this._linksPtr, this._linkNum);
  }

  private buildLinksArray() {
    this._linksPtr && this._wasmForce._free(this._linksPtr);

    this._linksPtr = this._wasmForce._malloc(
      this._linkNum * LINK_INFO_SIZE * INT32_SIZE,
    );

    this._linksArray = new Int32Array(
      this._wasmForce.HEAP32.buffer,
      this._linksPtr,
      this._linkNum * LINK_INFO_SIZE,
    );
  }

  private addLocalNode(nodeId: number[]) {
    console.log(nodeId);
    if (nodeId.length > LOCAL_CONTROL_NODES_MAX) {
      console.warn(
        `local node size ${nodeId.length} exceed max ${LOCAL_CONTROL_NODES_MAX}`,
      );
      return;
    }

    for (let i = 0; i < nodeId.length; i++) {
      this._localNodesArray[i] = nodeId[i];
    }

    this._wasmForce._setLocalNodes(nodeId.length);
  }

  // TODO Case
  public addCaseLinkForce(linkForceMap: number[][], nodesCount: number) {
    let len = 0;
    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        this._LinkForceParaArray[len] = i;
        this._LinkForceParaArray[len + 1] = j;
        this._LinkForceParaArray[len + 2] = linkForceMap[i][j];
        len += 3;
      }
    }

    this._wasmForce._setLinkForcePara(len);
  }

  public addCaseManbodyForce(manBodyForceMap: number[][], nodesCount: number) {
    let len = 0;
    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        this._ManyBodyForceParaArray[len++] = i;
        this._ManyBodyForceParaArray[len++] = j;
        this._ManyBodyForceParaArray[len++] = manBodyForceMap[i][j];
      }
    }

    this._wasmForce._setManyBodyForcePara(len);
  }

  private addSimpleConstraint(param: SingleForceParam, scope: ScopeType) {
    const { k, alpha, beta } = param;
    if (scope === "V") {
      this._wasmForce._appendVSimpleLocal(k, alpha, beta);
    } else {
      this._wasmForce._appendESimpleLocal(k, alpha, beta);
    }
  }

  private addCentralConstraint(
    param: SingleForceParam,
    type: CentralDirectionType,
    x: number,
    y: number,
  ) {
    const { k, alpha, beta } = param;
    const dirK = type === "attract" ? k : -k;
    console.log("addCentralConstraint", dirK, k, alpha, beta, x, y);
    this._wasmForce._appendCenterLocal(dirK, alpha, beta, x, y);
  }

  private addCollisionConstraint(param: SingleForceParam) {
    const { k, alpha, beta } = param;
    this._wasmForce._appendESimpleLocal(-k, alpha, beta);
  }

  private addRadialConstraint(
    param: SingleForceParam,
    radius: number,
    x: number,
    y: number,
  ) {
    const { k, alpha, beta } = param;
    this._wasmForce._appendRadialLocal(k, alpha, beta, x, y, radius);
  }

  private getCenterPosition(ids: number[]): [number, number] {
    let sumX = 0;
    let sumY = 0;

    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      sumX += this._nodesArray[id * NODE_INFO_SIZE + NodeInfoIndex.x];
      sumY += this._nodesArray[id * NODE_INFO_SIZE + NodeInfoIndex.y];
    }

    const centerX = sumX / ids.length;
    const centerY = sumY / ids.length;

    return [centerX, centerY];
  }
}

export default WasmForceLayout;
