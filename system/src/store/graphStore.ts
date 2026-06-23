import { makeAutoObservable, runInAction, toJS } from "mobx";
import {
  LinksInfo,
  NewConstraintConfig,
  NodeInfo,
  NodePositionArray,
  Parameter,
} from "../type/interface";
import { loadGraphData } from "../data/dataLoader";
import worker from "../worker/getWorker?worker";
import {
  WorkerReceiveMessage,
  WorkerSendMessage,
  WorkerSendMessagePayLoad,
  WorkerSendType,
  WorkerStatus,
} from "../type/workerType";
import { exportCSV } from "../tool/exportCSV";
import { ALPHA_DEFULT } from "../type/constant";

export default class GraphStore {
  private _selectedData: string = "";
  private _lastData: string = "";

  private _nodes: NodeInfo[] = [];
  private _links: LinksInfo[] = [];

  private _worker: Worker = new worker();
  private _workerStatus: WorkerStatus = "STOPPED";

  private _timer: number = 0;
  private _isAnimateEnable: boolean = true;
  private _isDragMode: boolean = true;

  private _startTime: number = 0;
  private _totalRunTime: number = 0;

  private _constraintsHistory: NewConstraintConfig[] = [];

  private _highlightedIds: number[] = [];

  public caseType = 0;
  public Type = 0;

  constructor() {
    makeAutoObservable(this);
    this.initWorkerMessage();
  }

  get nodes() {
    return this._nodes;
  }

  get nodeCount() {
    return this._nodes.length;
  }

  get links() {
    return this._links;
  }

  get linkCount() {
    return this._links.length;
  }

  get calculateStatus() {
    return this._workerStatus === "COMPUTING";
  }

  get selectedData() {
    return this._selectedData;
  }

  get isDragMode() {
    return this._isDragMode;
  }

  get isAnimateMode() {
    return this._isAnimateEnable;
  }

  get runTime() {
    return this._totalRunTime;
  }

  get constraintsHistory() {
    return this._constraintsHistory;
  }

  get constraintsCount() {
    return this._constraintsHistory.length;
  }

  get highlightedIds() {
    return this._highlightedIds;
  }

  public downloadGraphData() {
    if (this._workerStatus !== "COMPUTING") {
      exportCSV(toJS(this._nodes), toJS(this.links), this._selectedData);
    }
  }

  public clearData() {
    this._nodes = [];
    this._links = [];
  }
  public addNewConstraints(config: NewConstraintConfig) {
    this._constraintsHistory.push(config);
    return;
  }

  public clearAllConstraints() {
    this._constraintsHistory = [];
    return;
  }

  public removeConstraint(id: number) {
    this._constraintsHistory = this._constraintsHistory.filter(
      (item) => item.id !== id
    );
    return;
  }

  public updateConstraintParam(
    id: number,
    paramKey: string,
    paramValue: number
  ) {
    const constraint = this._constraintsHistory.find((item) => item.id === id);
    if (constraint) {
      if (paramKey === "k1") {
        constraint.paramValues.k = paramValue;
      } else if (paramKey === "alpha1") {
        constraint.paramValues.alpha = paramValue;
      } else if (paramKey === "beta1") {
        constraint.paramValues.beta = paramValue;
      } else if (paramKey === "range1") {
        // range1: 0 -> "V", 1 -> "E"
        constraint.scope = paramValue === 0 ? "V" : "E";
      }
    }
    return;
  }

  public setDataset(data: string) {
    this._selectedData = data;
  }

  public setDatasetWithXY() {
    if (this._workerStatus !== "COMPUTING") {
      loadGraphData(this._selectedData).then((data) => {
        runInAction(() => {
          this._totalRunTime = 0;
          this._nodes = data.nodes;
          this.updateNodePos(
            data.nodes.map((node) => {
              return [node.x, node.y];
            })
          );
          this._links = data.links;
        });
      });
    }
  }

  public startCalculate(param: Parameter, isRandom: boolean) {
    if (this._workerStatus === "COMPUTING") {
      this._worker.postMessage({ type: "STOP" });
      this._totalRunTime = performance.now() - this._startTime;
    } else {
      this.initData(param, isRandom);
      this.initMeasures();
    }
  }

  public setDragMode(mode: boolean) {
    this._isDragMode = mode;
  }

  public setAnimation(mode: boolean) {
    this._isAnimateEnable = mode;
  }

  public setNodePosition(index: number, x: number, y: number) {
    this._nodes[index].x = x;
    this._nodes[index].y = y;
  }

  public highlightNodes(ids: number[]) {
    console.log("set highlight:ssssssssssssssssss", ids);
    this._highlightedIds = ids;
  }

  public resetHighlight() {
    this._highlightedIds = [];
  }


  public renderCaseGraph(
    index: number,
    params: Record<string, number>,
    selectedIndexes: number[]
  ) {
    this.caseType = index;
    // console.log("params:", params);
    if (this._workerStatus !== "COMPUTING") {
      const caseFile = ["Use Case 1", "Use Case 2", "Use Case 3", "Use Case 4"];
      this._selectedData = caseFile[index - 1];
      loadGraphData(this._selectedData).then((data) => {
        runInAction(() => {
          this._nodes = data.nodes;
          this._links = data.links;

          // let links = data.links;
          // let userNodes = [];
          // for (let i = 0; i < links.length; i++) {
          //   if (links[i].source == 0) {
          //     userNodes.push(links[i].target);
          //   } else if (links[i].target == 0) {
          //     userNodes.push(links[i].source);
          //   }
          // }
          // for (let k = 0; k < 2; k++) {
          //   console.log(k);
          //   for (let i = 0; i < userNodes.length; i++) {
          //     links.push({
          //       source: 0,
          //       target: userNodes[i],
          //     });
          //   }
          // }
          // this._links = links;
          // console.log("userNodes:", userNodes);
        });
        this.sendCaseMessage(index, params, selectedIndexes);
      });
      this._startTime = performance.now();
    }
  }


  private updateNodePos(pos: [number, number][]): void {
    runInAction(() => {
      pos = this.normalizePos(pos);
      this._nodes.forEach((node, index) => {
        node.x = pos[index][0];
        node.y = pos[index][1];
      });
    });
  }

  private initData(param: Parameter, isRandom: boolean) {
    // if (this._selectedData === this._lastData) {
    //   console.log("Same Data, No Need to Init");
    //   console.log(param);
    //   this.sendInitMessage(param, isRandom);
    //   return;
    // }
    loadGraphData(this._selectedData).then((data) => {
      runInAction(() => {
        this._nodes = data.nodes;
        this._links = data.links;
      });
      this.sendInitMessage(param, true);
      this._lastData = this._selectedData;
    });
  }

  private initWorkerMessage() {
    this._worker.onmessage = (event: MessageEvent<WorkerSendMessage>) => {
      const { type, payload } = event.data;
      const handler = this.handleMessage[type];
      handler(payload);
    };
  }

  private handleMessage: {
    [key in WorkerSendType]: (payload: WorkerSendMessagePayLoad) => void;
  } = {
      READY: this.handleReady.bind(this),
      LOADED: (payload) => this.handleLoaded(payload as NodePositionArray),
      STOPPED: this.handleStopped.bind(this),
      COMPUTED_STOPPED: (payload) =>
        this.handleComputedStopped(payload as NodePositionArray),
      GRAPH: (payload) => this.handleGraph(payload as NodePositionArray),
    };

  // 更新状态
  private handleReady(): void {
    runInAction(() => {
      this._workerStatus = "READY";
    });
  }

  private handleLoaded(payload: NodePositionArray): void {
    runInAction(() => {
      this._workerStatus = "LOADED";
      payload && this.updateNodePos(payload);
    });

    this.sendStartMessage();
  }

  private handleStopped(): void {
    runInAction(() => {
      this.cleanAnimate();
      this._workerStatus = "STOPPED";
      // this._totalRunTime = performance.now() - this._startTime;
    });
  }

  private handleComputedStopped(payload: NodePositionArray): void {
    runInAction(() => {
      payload && this.updateNodePos(payload);
      this._workerStatus = "STOPPED";
      this._totalRunTime = performance.now() - this._startTime;
    });
  }

  private handleGraph(payload: NodePositionArray): void {
    runInAction(() => {
      payload && this.updateNodePos(payload);
    });
    this.doAnimation();
  }

  private sendInitMessage(param: Parameter, needNode: boolean): void {
    if (!(this._workerStatus == "COMPUTING")) {
      const message: WorkerReceiveMessage = {
        type: "LOAD",
        payload: {
          iters: param.maxIters,
          param: param,
          constraints: toJS(this._constraintsHistory),
        },
      };
      if (needNode) {
        message.payload.nodes = {
          count: this._nodes.length,
        };
        message.payload.links = this._links.map((link) => {
          return [link.source, link.target];
        });
        this.clearAllConstraints;
      }

      this._worker.postMessage(message);
    } else {
      this._worker.postMessage({ type: "STOP" });
      setTimeout(() => {
        this.sendInitMessage(param, needNode);
      }, 100);
    }
  }

  private sendCaseMessage(
    index: number,
    params: Record<string, number>,
    selectedIndexes: number[]
  ): void {
    if (!(this._workerStatus == "COMPUTING")) {
      if (index === 3) {
        const message = {
          type: "CASE",
          payload: {
            caseId: index,
            selectedIndexes: selectedIndexes,
            maxIters: 0,
            alpha: ALPHA_DEFULT,
            nodes: { count: this.nodeCount },
            nodesData: this._nodes.map((node) => {
              return [node.id, node.name, node.color, node.label];
            }),
            links: this._links.map((link) => {
              return [link.source, link.target];
            }),
          },
        };
        this._worker.postMessage(message);
      } else {
        const message = {
          type: "CASE",
          payload: {
            caseId: index,
            constraints: params,
            constraints2: toJS(this._constraintsHistory),
            maxIters: 0,
            alpha: ALPHA_DEFULT,
            nodes: { count: this.nodeCount },
            nodesData: this._nodes.map((node) => {
              return [node.id, node.name, node.color, node.label];
            }),
            links: this._links.map((link) => {
              return [link.source, link.target];
            }),
          },
        };
        this._worker.postMessage(message);
      }
    } else {
      this._worker.postMessage({ type: "STOP" });
      setTimeout(() => {
        this.sendCaseMessage(index, params, selectedIndexes);
      }, 100);
    }
  }

  private sendStartMessage(): void {
    runInAction(() => {
      this._workerStatus = "COMPUTING";
    });

    this._startTime = performance.now();

    if (this._isAnimateEnable) {
      this._worker.postMessage({ type: "START" });
      this.doAnimation();
    } else {
      this._worker.postMessage({ type: "COMPUTE" });
    }
  }

  private doAnimation(): void {
    if (this._workerStatus === "COMPUTING") {
      this._timer = requestAnimationFrame(() => {
        this._worker.postMessage({ type: "ANIMATE" });
      });
    }
  }

  private cleanAnimate(): void {
    this._timer && cancelAnimationFrame(this._timer);
  }

  private initMeasures(): void {
    this._totalRunTime = -1;
  }

  private normalizePos(pos: [number, number][]): [number, number][] {
    let maxX = -Infinity,
      minX = Infinity,
      maxY = -Infinity,
      minY = Infinity;

    for (const p of pos) {
      if (p[0] > maxX) maxX = p[0];
      if (p[0] < minX) minX = p[0];
      if (p[1] > maxY) maxY = p[1];
      if (p[1] < minY) minY = p[1];
    }

    const length = Math.max(maxX - minX, maxY - minY);
    pos.forEach((p) => {
      const newX = ((p[0] - minX) / length) * 1500;
      const newY = ((p[1] - minY) / length) * 1500;
      p[0] = newX;
      p[1] = newY;
    });
    return pos;
  }
}
