import {
  WorkerCaseMessage,
  WorkerLoadMessage,
  WorkerReceiveMessage,
  WorkerReceiveType,
} from "../type/workerType";
import WasmForceLayout from "../algo/layout/wasmForceLayout";
import WasmManager from "../algo/wasm/controller/wasmManager";
import {
  ALPHA_DEFULT,
  ALPHA_MAX,
  ALPHA_MIN,
  MAX_ITERS,
} from "../type/constant";
import graphStore from "../store";

class WasmForceWorker {
  private _timer: NodeJS.Timeout | null = null;
  private _force: WasmForceLayout = WasmForceLayout.getInstance();
  private _iter: number = 0;
  private _maxIters: number = 0;
  private _alpha: number = 1.0;
  private _caseId: number = 0;

  constructor() {
    this.init();
    addEventListener("message", this.onMessage.bind(this));
  }

  private init(): void {
    WasmManager.getForceWasm().then(() => {
      self.postMessage({ type: "READY" });
    });
  }

  private onMessage(e: MessageEvent<WorkerReceiveMessage>) {
    const { type, payload } = e.data;
    const handler = this.handleMessage[type];
    handler(payload);
  }

  private handleMessage: {
    [key in WorkerReceiveType]: (
      payload: WorkerLoadMessage | WorkerCaseMessage,
    ) => void;
  } = {
    LOAD: (payload: any) => this.handleLoad(payload as WorkerLoadMessage),
    CASE: (payload: any) => {
      this.handleCase(payload as WorkerCaseMessage);
    },
    STOP: () => this.handleStop(),
    START: () => this.handleStart(),
    COMPUTE: () => this.handleCompute(),
    ANIMATE: () => this.handleAnimate(),
  };

  private handleLoad(payload: WorkerLoadMessage) {
    console.log("handleLoad333333333333333", payload);
    this._force.initGraph(payload);
    this.setMaxIter(payload.param.maxIters ?? MAX_ITERS);
    this._force.loadAlphaRange(
      payload.minAlpha ?? ALPHA_MIN,
      payload.maxAlpha ?? ALPHA_MAX,
    );
    this.sendLoadedMessage();
    return;
  }

  private handleStop() {
    this.clearTimer();
    self.postMessage({ type: "STOPPED" });
    return;
  }

  private handleStart() {
    this.clearTimer();
    this._force.preTick();
    this._timer = setInterval(() => {
      if (this._iter < this._maxIters && this.tick()) {
        this._iter++;
      } else {
        this.clearTimer();
        postMessage({
          type: "COMPUTED_STOPPED",
          payload: this._force.getNodesPosition(),
        });
      }
    }, 0);
    return;
  }

  private handleCompute() {
    this.clearTimer();
    this._force.preTick();
    while (this._iter < this._maxIters && this.tick()) {
      this._iter++;
    }
    postMessage({
      type: "COMPUTED_STOPPED",
      payload: this._force.getNodesPosition(),
    });
    return;
  }

  private handleAnimate() {
    postMessage({ type: "GRAPH", payload: this._force.getNodesPosition() });
    return;
  }
  private handleCase01(payload: WorkerCaseMessage) {
    console.log("handleCase01");

    let LinkLen1 = 50;
    let LinkLen2 = 50;
    let LinkLen3 = 50;
    let ManyBodyStreng = 100;
    if (payload.constraints == null) {
      LinkLen1 = 50;
      LinkLen2 = 50;
      LinkLen3 = 50;
    } else {
      let gravity_k =
        (payload.constraints?.[
          "gravity_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let gravity_alpha =
        (payload.constraints?.[
          "gravity_alpha" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let gravity_beta =
        (payload.constraints?.[
          "gravity_beta" as keyof typeof payload.constraints
        ] as number) ?? 1;
      LinkLen2 =
        ((60 - (gravity_k - 1) * 4 - gravity_alpha + 1 - gravity_beta + 1) /
          120.0) *
        100;
    }

    const nodesCount = payload.nodes.count;
    const links = payload.links;
    const LinkForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      LinkForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        LinkForceMap[i][j] = 0;
      }
    }
    for (let k = 0; k < links.length; k++) {
      const [source, target] = links[k];
      LinkForceMap[source][target] = LinkLen1;
      LinkForceMap[target][source] = LinkLen1;
    }

    for (let k = 0; k < links.length; k++) {
      const [source, target] = links[k];
      if (
        source === 0 &&
        (target === 9 || target === 6 || target === 11 || target === 12)
      ) {
        LinkForceMap[source][target] = LinkLen2;
        LinkForceMap[target][source] = LinkLen2;
      }
      if (source === 14 && (target === 15 || target === 18 || target === 19)) {
        LinkForceMap[source][target] = LinkLen2;
        LinkForceMap[target][source] = LinkLen2;
      }
      if (source === 23 && target === 26) {
        LinkForceMap[source][target] = LinkLen2;
        LinkForceMap[target][source] = LinkLen2;
      }
      if (source === 34 && (target === 37 || target === 35 || target === 36)) {
        LinkForceMap[source][target] = LinkLen2;
        LinkForceMap[target][source] = LinkLen2;
      }
    }

    const ManyBodyForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      ManyBodyForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = 0;
      }
    }

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = ManyBodyStreng;
      }
    }
    this._force.addCaseLinkForce(LinkForceMap, nodesCount);
    this._force.addCaseManbodyForce(ManyBodyForceMap, nodesCount);
  }

  private handleCase02(payload: WorkerCaseMessage) {
    console.log("handleCase022222222222222", payload);

    let LinkLen1 = 40;
    let LinkLen2 = 25;
    let LinkLen3 = 10;
    let ManyBodyStreng = 10;
    let ManyBodyStrengA = 10;
    let ManyBodyStrengB = 10;

    let layout_gravity_k3 = 1;
    let layout_gravity_alpha3 = 1;
    let layout_gravity_beta3 = 1;
    let layout_gravity_k4 = 1;
    let layout_gravity_alpha4 = 1;
    let layout_gravity_beta4 = 1;

    if (payload.constraints == null) {
      ManyBodyStreng = 10;
      ManyBodyStrengA = 10;
      ManyBodyStrengB = 10;
    } else {
      let repulsionA_k =
        (payload.constraints?.[
          "repulsionA_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let repulsionA_alpha =
        (payload.constraints?.[
          "repulsionA_alpha" as keyof typeof payload.constraints
        ] as number) ?? -1;
      let repulsionA_beta =
        (payload.constraints?.[
          "repulsionA_beta" as keyof typeof payload.constraints
        ] as number) ?? -1;

      let repulsionB_k =
        (payload.constraints?.[
          "repulsionB_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let repulsionB_alpha =
        (payload.constraints?.[
          "repulsionB_alpha" as keyof typeof payload.constraints
        ] as number) ?? -1;
      let repulsionB_beta =
        (payload.constraints?.[
          "repulsionB_beta" as keyof typeof payload.constraints
        ] as number) ?? -1;

      if (payload.constraints2 != null && repulsionA_k == 1) {
        repulsionA_k =
          (payload.constraints2?.[0]?.paramValues?.k as number) ?? 1;

        repulsionA_alpha =
          (payload.constraints2?.[0]?.paramValues?.alpha as number) ?? -1;

        repulsionA_beta =
          (payload.constraints2?.[0]?.paramValues?.beta as number) ?? -1;

        repulsionB_k =
          (payload.constraints2?.[1]?.paramValues?.k as number) ?? 1;

        repulsionB_alpha =
          (payload.constraints2?.[1]?.paramValues?.alpha as number) ?? -1;

        repulsionB_beta =
          (payload.constraints2?.[1]?.paramValues?.beta as number) ?? -1;

        layout_gravity_k3 =
          (payload.constraints2?.[2]?.paramValues?.k as number) ?? 1;

        layout_gravity_alpha3 =
          (payload.constraints2?.[2]?.paramValues?.alpha as number) ?? 1;

        layout_gravity_beta3 =
          (payload.constraints2?.[2]?.paramValues?.beta as number) ?? 1;

        layout_gravity_k4 =
          (payload.constraints2?.[3]?.paramValues?.k as number) ?? 1;

        layout_gravity_alpha4 =
          (payload.constraints2?.[3]?.paramValues?.alpha as number) ?? 1;

        layout_gravity_beta4 =
          (payload.constraints2?.[3]?.paramValues?.beta as number) ?? 1;
      }
      let Aval =
        ((repulsionA_k - 2) * 4 + repulsionA_alpha + 1 + repulsionA_beta + 1) /
        60.0;
      let Bval =
        ((repulsionB_k - 1.5) * 4 +
          repulsionB_alpha +
          1 +
          repulsionB_beta +
          1) /
        60.0;

      if (repulsionA_k == 1) {
        Aval =
          ((repulsionA_k - 1) * 4 +
            repulsionA_alpha +
            1 +
            repulsionA_beta +
            1) /
          60.0;
        Bval =
          ((repulsionB_k - 1) * 4 +
            repulsionB_alpha +
            1 +
            repulsionB_beta +
            1) /
          60.0;
      }

      // 0-10-300
      if (Aval < 0) {
        ManyBodyStrengA = -Aval * 20;
        ManyBodyStrengB = -Bval * 20;
      } else {
        ManyBodyStrengA = 10 + Aval * 500;
        ManyBodyStrengB = 10 + Bval * 500;
      }
    }

    const nodesCount = payload.nodes.count;
    const links = payload.links;

    const LinkForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      LinkForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        LinkForceMap[i][j] = 0;
      }
    }

    for (let k = 0; k < links.length; k++) {
      const [source, target] = links[k];
      LinkForceMap[source][target] = LinkLen1;
      LinkForceMap[target][source] = LinkLen1;
    }

    const ManyBodyForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      ManyBodyForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = 0;
      }
    }

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = ManyBodyStreng;
      }
    }

    if (layout_gravity_k3 != 1) {
      const LayoutSpecialNodes3 = [
        67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84,
        85, 86,
      ];
      for (let k = 0; k < links.length; k++) {
        const [source, target] = links[k];
        if (
          LayoutSpecialNodes3.includes(source) &&
          LayoutSpecialNodes3.includes(target)
        ) {
          LinkForceMap[source][target] = LinkLen2;
          LinkForceMap[target][source] = LinkLen2;
        }
      }
    }

    if (layout_gravity_k4 != 1) {
      const LayoutSpecialNodes4 = [
        52, 53, 54, 55, 56, 57, 59, 60, 61, 62, 63, 64,
      ];
      for (let k = 0; k < links.length; k++) {
        const [source, target] = links[k];
        if (
          LayoutSpecialNodes4.includes(source) &&
          LayoutSpecialNodes4.includes(target)
        ) {
          LinkForceMap[source][target] = LinkLen3;
          LinkForceMap[target][source] = LinkLen3;
        }
      }
    }

    const specialNodes = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
      39, 40, 41, 43, 44, 45, 47, 48, 49, 50, 51, 87, 88,
    ];
    const specialNodes2 = [
      97, 98, 99, 101, 104, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116,
      117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131,
      132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146,
      149, 150, 151, 152, 153, 154, 155, 157, 159, 160, 161, 162, 163, 164, 165,
      166, 167, 168, 169, 170, 171, 172, 173, 174, 177, 178, 179,
    ];

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        if (i === j) continue; 

        const isSpecialNode_i = specialNodes.includes(i);
        const isSpecialNode_j = specialNodes.includes(j);
        const isSpecialNode_i2 = specialNodes2.includes(i);
        const isSpecialNode_j2 = specialNodes2.includes(j);

        if (isSpecialNode_i && isSpecialNode_j) {
          ManyBodyForceMap[i][j] = ManyBodyStrengA;
        } else if (isSpecialNode_i || isSpecialNode_j) {
          ManyBodyForceMap[i][j] = ManyBodyStreng;
        } else if (isSpecialNode_i2 && isSpecialNode_j2) {
          ManyBodyForceMap[i][j] = ManyBodyStrengB;
        } else if (isSpecialNode_i2 || isSpecialNode_j2) {
          if (ManyBodyStrengA + ManyBodyStrengB > 20) {
            if (ManyBodyStrengA == 60 && ManyBodyStrengB == 60) {
              ManyBodyForceMap[i][j] = 18;
            } else {
              ManyBodyForceMap[i][j] =
                ((ManyBodyStrengA + ManyBodyStrengB) / 300) * 20 +
                ManyBodyStreng;
            }
          } else {
            ManyBodyForceMap[i][j] = ManyBodyStreng;
          }
        } else {
          ManyBodyForceMap[i][j] = ManyBodyStreng;
        }
      }
    }

    this._force.addCaseLinkForce(LinkForceMap, nodesCount);
    this._force.addCaseManbodyForce(ManyBodyForceMap, nodesCount);
  }

  private handleCase03(payload: WorkerCaseMessage) {
    console.log("handleCase03");
    let LinkLen1 = 50;
    let LinkLen2 = 50;
    let LinkLen3 = 50;
    let ManyBodyStreng = 60;

    const nodesCount = payload.nodes.count;
    const links = payload.links;
    const LinkForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      LinkForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        LinkForceMap[i][j] = 0;
      }
    }
    for (let k = 0; k < links.length; k++) {
      const [source, target] = links[k];
      LinkForceMap[source][target] = LinkLen1;
      LinkForceMap[target][source] = LinkLen1;
    }

    if (payload.selectedIndexes != null) {
      for (let i = 0; i < payload.selectedIndexes.length; i++) {
        const index = payload.selectedIndexes[i];
        switch (index) {
          case 0:
            LinkForceMap[42][19] = LinkLen2;
            LinkForceMap[19][42] = LinkLen2;
            LinkForceMap[42][43] = LinkLen2;
            LinkForceMap[43][42] = LinkLen2;
            LinkForceMap[42][36] = LinkLen2;
            LinkForceMap[36][42] = LinkLen2;
            LinkForceMap[42][41] = LinkLen2;
            LinkForceMap[41][42] = LinkLen2;
            break;
          case 1:
            LinkForceMap[22][45] = LinkLen2;
            LinkForceMap[45][22] = LinkLen2;
            break;
          case 2:
            LinkForceMap[34][37] = LinkLen2;
            LinkForceMap[37][34] = LinkLen2;
            break;
          case 3:
            LinkForceMap[24][25] = LinkLen2;
            LinkForceMap[25][24] = LinkLen2;
            LinkForceMap[25][12] = LinkLen2;
            LinkForceMap[12][25] = LinkLen2;
            break;
          default:
        }
      }
    }
    const ManyBodyForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      ManyBodyForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = 0;
      }
    }

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = ManyBodyStreng;
      }
    }
    this._force.addCaseLinkForce(LinkForceMap, nodesCount);
    this._force.addCaseManbodyForce(ManyBodyForceMap, nodesCount);
  }

  private handleCase04(payload: WorkerCaseMessage) {
    console.log("handleCase04", payload);
    console.log(payload.links.length);

    let zreoLinkNodes = [];
    let oldLinks = payload.links;
    for (let i = 0; i < oldLinks.length; i++) {
      let link = oldLinks[i];
      if (link[0] == 0) {
        zreoLinkNodes.push(link[1]);
      } else if (link[1] == 0) {
        zreoLinkNodes.push(link[0]);
      }
    }
    console.log("zeroLinkNodes:", zreoLinkNodes);
    for (let k = 0; k < 10; k++) {
      for (let i = 0; i < zreoLinkNodes.length; i++) {
        payload.links.push([0, zreoLinkNodes[i]]);
      }
    }

    let LinkLen1 = 40;
    let LinkLen_gravity = 40;
    let ManyBodyStreng = 30;
    let ManyBodyStreng_repulsion = 30;
    let ManyBodyStreng_central = 30;

    if (payload.constraints == null) {
      LinkLen1 = 40;
      LinkLen_gravity = 40;
      ManyBodyStreng = 30;
      ManyBodyStreng_repulsion = 30;
      ManyBodyStreng_central = 30;
    } else {
      let repulsion_k =
        (payload.constraints?.[
          "repulsion_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let repulsion_alpha =
        (payload.constraints?.[
          "repulsion_alpha" as keyof typeof payload.constraints
        ] as number) ?? -1;
      let repulsion_beta =
        (payload.constraints?.[
          "repulsion_beta" as keyof typeof payload.constraints
        ] as number) ?? -1;

      let central_k =
        (payload.constraints?.[
          "central_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let central_alpha =
        (payload.constraints?.[
          "central_alpha" as keyof typeof payload.constraints
        ] as number) ?? -1;
      let central_beta =
        (payload.constraints?.[
          "central_beta" as keyof typeof payload.constraints
        ] as number) ?? -1;

      let gravity_k =
        (payload.constraints?.[
          "gravity_k" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let gravity_alpha =
        (payload.constraints?.[
          "gravity_alpha" as keyof typeof payload.constraints
        ] as number) ?? 1;
      let gravity_beta =
        (payload.constraints?.[
          "gravity_beta" as keyof typeof payload.constraints
        ] as number) ?? 1;
      // 9
      if (repulsion_k == 0) {
        repulsion_k = 0.0001;
      }
      let repulsion =
        ((1 / repulsion_k - 1) * 9 + repulsion_alpha + 1 + repulsion_beta + 1) /
        60.0;
      let central =
        -((central_k - 1) * 6 + central_alpha + 1 + central_beta + 1) / 60.0;
      let gravity =
        ((gravity_k - 1) * 9 + gravity_alpha - 1 + gravity_beta - 1) / 60.0;

      // 150 - 30 - 1
      if (central < 0) {
        //1-30
        ManyBodyStreng_central = 1 + (0.5 + central) * 60;
      } else {
        //30-150
        ManyBodyStreng_central = 30 + central * 240;
      }

      // 300 - 30 - 1
      if (repulsion < 0) {
        //1-30
        ManyBodyStreng_repulsion = 1 + -repulsion * 60;
      } else {
        //30-300
        ManyBodyStreng_repulsion = 30 + repulsion * 540;
      }

      // link 80 == 40 == 0
      if (gravity <= 0) {
        LinkLen_gravity = 40;
      } else {
        // 0 - 40
        LinkLen_gravity = (1 - gravity) * 20;
      }
      // console.log(
      //   "ManyBodyStreng_repulsion",
      //   ManyBodyStreng_repulsion,
      //   "ManyBodyStreng_central",
      //   ManyBodyStreng_central,
      //   "LinkLen_gravity",
      //   LinkLen_gravity,
      //   "ManyBodyStreng",
      //   ManyBodyStreng
      // );
    }
    const nodesCount = payload.nodes.count;
    const links = payload.links;
    const LinkForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      LinkForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        LinkForceMap[i][j] = 0;
      }
    }

    for (let k = 0; k < links.length; k++) {
      const [source, target] = links[k];
      if (source === 0 || target === 0) {
        // console.log(source, target);
        LinkForceMap[source][target] = LinkLen_gravity;
        LinkForceMap[target][source] = LinkLen_gravity;
      } else {
        LinkForceMap[source][target] = LinkLen1;
        LinkForceMap[target][source] = LinkLen1;
      }
    }

    const ManyBodyForceMap: number[][] = [];
    for (let i = 0; i < nodesCount; i++) {
      ManyBodyForceMap[i] = [];
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = 0;
      }
    }

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        ManyBodyForceMap[i][j] = ManyBodyStreng;
      }
    }
    const specialNodes = [
      133, 159, 91, 101, 102, 138, 172, 130, 11, 83, 88, 78, 75, 6, 118, 119,
      186, 148, 154, 155, 59, 156, 192, 191, 163, 106, 190, 179, 174, 177, 168,
      96, 30, 53, 55, 182, 176, 116, 147, 103, 76, 70, 178, 58, 57, 97, 189, 20,
      29, 141, 143, 89, 81, 34, 73,
    ];

    for (let i = 0; i < nodesCount; i++) {
      for (let j = 0; j < nodesCount; j++) {
        if (i === j) {
          ManyBodyForceMap[i][j] = 0;
          continue;
        }
        const isSpecialNode_i = specialNodes.includes(i);
        const isSpecialNode_j = specialNodes.includes(j);
        if (isSpecialNode_i && isSpecialNode_j) {
          ManyBodyForceMap[i][j] = ManyBodyStreng;
        } else if (isSpecialNode_i || isSpecialNode_j) {
          ManyBodyForceMap[i][j] = ManyBodyStreng_central;
        } else {
          ManyBodyForceMap[i][j] = ManyBodyStreng_repulsion;
        }
      }
    }
    // this._force.setLinks(payload.links);

    this._force.addCaseLinkForce(LinkForceMap, nodesCount);
    this._force.addCaseManbodyForce(ManyBodyForceMap, nodesCount);
  }

  public handleInitForcePara(payload: WorkerCaseMessage) {
    console.log("handleInitForcePara--Case:", payload.caseId);
    console.log("handleInitForcePara--payload:", payload);
    switch (payload.caseId) {
      case 1:
        this.handleCase01(payload);
        break;
      case 2:
        this.handleCase02(payload);
        break;
      case 3:
        this.handleCase03(payload);
        break;
      case 4:
        this.handleCase04(payload);
        break;
      default:
        this.handleCase01(payload);
        break;
    }
  }

  private handleCase(payload: WorkerCaseMessage) {
    this.setMaxIter(payload.maxIters ?? MAX_ITERS);
    this.setAlphaIter(payload.alpha ?? ALPHA_DEFULT);
    this.setCaseId(payload.caseId ?? 0);
    this._force.loadCaseInfo(payload);

    this.handleInitForcePara(payload);
    this.clearTimer();
    this._force.preTick();
    this._timer = setInterval(() => {
      if (this.caseTick()) {
        if (this._iter >= 1) {
          return;
        }
        this.handleAnimate();
        this._iter++;
      } else {
        this.clearTimer();
        postMessage({
          type: "COMPUTED_STOPPED",
          payload: this._force.getNodesPosition(),
        });
      }
    }, 0);
    return;
  }

  private clearTimer() {
    this._iter = 0;
    this._timer && clearInterval(this._timer);
  }

  private tick(): boolean {
    return this._force.tick(this._iter);
  }

  private caseTick(): boolean {
    return this._force.caseTick(this._iter);
  }

  private sendLoadedMessage(): void {
    self.postMessage({
      type: "LOADED",
      payload: this._force.getNodesPosition(),
    });
  }

  private setMaxIter(iters: number): void {
    this._force.loadMaxIters(iters);
    this._maxIters = iters;
  }

  private setAlphaIter(alpha: number): void {
    this._force.loadAlpha(alpha);
    this._alpha = alpha;
  }
  private setCaseId(caseId: number): void {
    this._caseId = caseId;
  }
}

export default WasmForceWorker;
