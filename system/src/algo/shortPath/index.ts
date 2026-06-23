import dijkstra from "./dijkstra";
import floydWarshall from "./floydWarshall";

function solveShortestPath(
	nCount: number,
	links: [number, number][]
): number[][] {
	if (links.length < (nCount * nCount) / 2) {
		return dijkstra(nCount, links);
	} else {
		return floydWarshall(nCount, links);
	}
}

export default solveShortestPath;
