import { NodePositionArray } from "../../type/interface";
import { calcEuclideanDis } from "./helper";

function calcNeighborhoodPreservation(
	pos: NodePositionArray,
	sp: number[][],
	k: number
): number {
	let preservedCount = 0;

	for (let i = 0; i < pos.length; i++) {
		const originalNeighbors = sp[i]
			.map((dist, index) => ({ index, dist }))
			.filter(({ dist }) => dist > 0)
			.sort((a, b) => a.dist - b.dist)
			.slice(0, k)
			.map(({ index }) => index);

		const layoutNeighbors = pos
			.map((_, index) => index)
			.filter((index) => index !== i)
			.sort(
				(a, b) =>
					calcEuclideanDis(pos[i], pos[a]) - calcEuclideanDis(pos[i], pos[b])
			)
			.slice(0, k);

		preservedCount += originalNeighbors.filter((index) =>
			layoutNeighbors.includes(index)
		).length;
	}

	return preservedCount / (pos.length * k);
}

export default calcNeighborhoodPreservation;
