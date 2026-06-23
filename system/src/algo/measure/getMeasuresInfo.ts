import { CalcMeasureInfo, Edge, NodePositionArray } from "../../type/interface";
import solveShortestPath from "../shortPath";
import calcCrosslessness from "./crosslessness";
import calcNeighborhoodPreservation from "./neighborhoodPreservation";
import calcStressError from "./stressError";

function getMeasuresInfo(
	nodes: NodePositionArray,
	links: Edge[],
	sp?: number[][]
): CalcMeasureInfo {
	if (!sp) {
		sp = solveShortestPath(nodes.length, links);
	}
	const SE = calcStressError(nodes, sp);
	const NP = calcNeighborhoodPreservation(nodes, sp, 2);
	const CR = calcCrosslessness(links, nodes);

	return { SE, NP, CR };
}

export default getMeasuresInfo;
