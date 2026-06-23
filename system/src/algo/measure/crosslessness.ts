import { Edge, NodePositionArray } from "../../type/interface";
import { calcEdgeCross } from "./helper";

function calcCrosslessness(edges: Edge[], pos: NodePositionArray): number {
	let nonCrossingPairs = 0;
	let totalPairs = 0;

	for (let i = 0; i < edges.length; i++) {
		for (let j = i + 1; j < edges.length; j++) {
			totalPairs++;
			if (!calcEdgeCross(edges[i], edges[j], pos)) {
				nonCrossingPairs++;
			}
		}
	}

	return totalPairs > 0 ? nonCrossingPairs / totalPairs : 1;
}

export default calcCrosslessness;
