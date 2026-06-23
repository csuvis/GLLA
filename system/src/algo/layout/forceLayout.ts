// import { ALPHA_MAX, ALPHA_MIN, MAX_ITERS } from "../../type/constant";
// import { Edge, NodePositionArray, Parameter } from "../../type/interface";
// import { WorkerLoadMessage } from "../../type/workerType";
// import solveShortestPath from "../shortPath";

// interface Constraint {
// 	i: number;
// 	j: number;
// 	dij: number;
// 	para: Parameter;
// }


// class ForceLayout {
// 	private _nodesPos: NodePositionArray = [];
// 	private _links: Edge[] = [];

// 	private _maxIters: number = 0;
// 	private _alphaList: number[] = [];
// 	private _constraints: Constraint[] = [];
// 	private _shortestPath: number[][] = [];

// 	private _param: Parameter = {
// 		k1: 1,
// 		alpha1: -2,
// 		beta1: 1,
// 		k2: 10,
// 		alpha2: 1,
// 		beta2: 0,
// 		maxIters: MAX_ITERS,
// 		dijMethod: 0,
// 		range1: 0,
// 		range2: 0,
// 	};

// 	private static instance = new ForceLayout();
// 	public static getInstance() {
// 		return this.instance;
// 	}


// 	public loadGraphData(payload: WorkerLoadMessage) {
// 		this._nodesPos = Array.from({ length: payload.nodes.count }, () => [0, 0]);
// 		this._links = payload.links;
// 		this._maxIters = payload.param.maxIters;
// 		this.initNodesPosition();
// 	}

// 	public loadParam(param: Parameter) {
// 		this._param = param;
// 	}


// 	public getNodesPosition(): [number, number][] {
// 		// let maxX = -Infinity,
// 		// 	minX = Infinity,
// 		// 	maxY = -Infinity,
// 		// 	minY = Infinity;

// 		// for (const node of this._nodesPos) {
// 		// 	if (node[0] > maxX) maxX = node[0];
// 		// 	if (node[0] < minX) minX = node[0];
// 		// 	if (node[1] > maxY) maxY = node[1];
// 		// 	if (node[1] < minY) minY = node[1];
// 		// }

// 		// const length = Math.max(maxX - minX, maxY - minY);
// 		// if (length === 0) {
// 		// 	return this._nodesPos.map(
// 		// 		([x, y]) => [x + 100, y + 100] as [number, number]
// 		// 	);
// 		// }


// 		// const centeredNodesPos = this._nodesPos.map(([x, y]) => {
// 		// 	const newX = ((x - minX) / length) * 1500;
// 		// 	const newY = ((y - minY) / length) * 1500;
// 		// 	return [newX, newY] as [number, number];
// 		// });

// 		// return centeredNodesPos;
// 		return this._nodesPos;
// 	}


// 	public tick(iter: number): boolean {
// 		if (iter >= this._maxIters) {
// 			return false;
// 		}
// 		if (iter % 10 == 0) {
// 			this.fisherYatesShuffle();
// 		}
// 		const alpha = this._alphaList[iter];
// 		for (let index: number = 0; index < this._constraints.length; index++) {
// 			const { i, j, dij, para } = this._constraints[index];
// 			if (!this._nodesPos[i] || !this._nodesPos[j]) {
// 				throw new Error("Invalid node index");
// 				continue;
// 			}
// 			const dx = this._nodesPos[i][0] - this._nodesPos[j][0];
// 			const dy = this._nodesPos[i][1] - this._nodesPos[j][1];
// 			let dist = Math.sqrt(dx * dx + dy * dy);
// 			if (dist < 0.1) {
// 				dist = 0.1;
// 			}
// 			const fa =
// 				para.k1 * Math.pow(dij, para.alpha1) * Math.pow(dist, para.beta1);
// 			const fr =
// 				para.k2 * Math.pow(dij, para.alpha2) * Math.pow(dist, para.beta2);

// 			const f = alpha * (fa - fr);

// 			const mvx = (f * dx) / dist;
// 			const mvy = (f * dy) / dist;

// 			this._nodesPos[i][0] -= mvx;
// 			this._nodesPos[i][1] -= mvy;
// 			this._nodesPos[j][0] += mvx;
// 			this._nodesPos[j][1] += mvy;
// 		}
// 		return true;
// 	}

// 	public preTick() {
// 		this.initAlphaList();
// 		this.initShortestPath();
// 		this.initConstraints();
// 		this.fisherYatesShuffle();
// 	}

// 	// public getMeasuresInfo(): CalcMeasureInfo {
// 	// 	return getMeasuresInfo(this._nodesPos, this._links, this._shortestPath);
// 	// }


// 	private initNodesPosition() {
// 		const r = 10.0;
// 		const angle = Math.PI * (3.0 - Math.sqrt(5));
// 		this._nodesPos.forEach((node, index) => {
// 			const iR = r * Math.sqrt(index);
// 			const iAngle = angle * index;
// 			node[0] = iR * Math.sin(iAngle);
// 			node[1] = iR * Math.cos(iAngle);
// 		});
// 	}


// 	private initAlphaList() {
// 		const lambda = Math.log(ALPHA_MIN / ALPHA_MAX) / (this._maxIters - 1);
// 		this._alphaList = Array.from({ length: this._maxIters }, (_, i) => {
// 			return ALPHA_MAX * Math.exp(lambda * i);
// 		});
// 		return;
// 	}


// 	private initShortestPath() {
// 		this._shortestPath = solveShortestPath(this._nodesPos.length, this._links);
// 	}


// 	private initConstraints() {
// 		this._constraints = [];

// 		for (let i = 0; i < this._nodesPos.length; i++) {
// 			for (let j = i + 1; j < this._nodesPos.length; j++) {
// 				const dij = this._shortestPath[i][j];
// 				if (dij > 0) {
// 					this._constraints.push({ i, j, dij, para: this._param });
// 				}
// 			}
// 		}
// 	}

// 	// Fisher-Yates shuffle
// 	private fisherYatesShuffle() {
// 		for (let i = this._constraints.length - 1; i > 0; i--) {
// 			const j = Math.floor(Math.random() * (i + 1));
// 			[this._constraints[i], this._constraints[j]] = [
// 				this._constraints[j],
// 				this._constraints[i],
// 			];
// 		}
// 	}
// }

// export default ForceLayout;
