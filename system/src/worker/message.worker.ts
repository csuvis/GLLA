// import {
// 	WorkerCaseMessage,
// 	WorkerLoadMessage,
// 	WorkerReceiveMessage,
// 	WorkerReceiveType,
// } from "../type/workerType";
// import ForceLayout from "../algo/layout/forceLayout";

// class ForceWorker {
// 	private _timer: NodeJS.Timeout | null = null;
// 	private _force: ForceLayout = ForceLayout.getInstance();
// 	private _iter: number = 0;
// 	private _maxIters: number = 0;

// 	constructor() {
// 		this.init();
// 		addEventListener("message", this.onMessage.bind(this));
// 	}

// 	private init(): void {
// 		self.postMessage({ type: "READY" });
// 	}

// 	private onMessage(e: MessageEvent<WorkerReceiveMessage>) {
// 		const { type, payload } = e.data;
// 		const handler = this.handleMessage[type];
// 		handler(payload);
// 	}

// 	private handleMessage: {
// 		[key in WorkerReceiveType]: (payload: WorkerLoadMessage) => void;
// 	} = {
// 		LOAD: this.handleLoad.bind(this),
// 		TYPE: (payload) => this.handleCase(payload as unknown as WorkerCaseMessage),
// 		STOP: this.handleStop.bind(this),
// 		START: this.handleStart.bind(this),
// 		COMPUTE: this.handleCompute.bind(this),
// 		ANIMATE: this.handleAnimate.bind(this),
// 	};

// 	private handleLoad(payload: WorkerLoadMessage) {
// 		this._force.loadGraphData(payload);
// 		this._force.loadParam(payload.param);
// 		this._maxIters = payload.param.maxIters;
// 		self.postMessage({
// 			type: "LOADED",
// 			payload: this._force.getNodesPosition(),
// 		});
// 		return;
// 	}

// 	private handleCase(payload: WorkerCaseMessage) {
// 		console.log("Received case message:", payload);
// 	}
// 	private handleStop() {
// 		this.clearTimer();
// 		self.postMessage({ type: "STOPPED" });
// 		return;
// 	}

// 	private handleStart() {
// 		this.clearTimer();
// 		this._force.preTick();
// 		this._timer = setInterval(() => {
// 			if (this._iter < this._maxIters && this.tick()) {
// 				this._iter++;
// 			} else {
// 				postMessage({
// 					type: "COMPUTED_STOPPED",
// 					payload: this._force.getNodesPosition(),
// 				});
// 				this.handleStop();
// 			}
// 		}, 0);
// 		return;
// 	}

// 	private handleCompute() {
// 		this.clearTimer();
// 		this._force.preTick();
// 		while (this._iter < this._maxIters && this.tick()) {
// 			this._iter++;
// 		}
// 		postMessage({
// 			type: "COMPUTED_STOPPED",
// 			payload: this._force.getNodesPosition(),
// 		});
// 		return;
// 	}

// 	private handleAnimate() {
// 		postMessage({ type: "GRAPH", payload: this._force.getNodesPosition() });
// 		return;
// 	}

// 	private clearTimer() {
// 		this._iter = 0;
// 		this._timer && clearInterval(this._timer);
// 	}

// 	private tick(): boolean {
// 		return this._force.tick(this._iter);
// 	}
// }

// export default ForceWorker;
