import { NodePositionArray } from "../../type/interface";
import { calcEuclideanDis } from "./helper";

function calcStressError(pos: NodePositionArray, sp: number[][]): number {
	let stressError = 0;
	const n = pos.length;
	for (let i = 0; i < n; i++) {
		for (let j = i + 1; j < pos.length; j++) {
			const theoreticalDis = sp[i][j];
			if (theoreticalDis <= 0) continue;
			const euclideanDis = calcEuclideanDis(pos[i], pos[j]);
			stressError +=
				Math.pow(euclideanDis - theoreticalDis, 2) /
				Math.pow(theoreticalDis, 2);
		}
	}
	return n > 0 ? Math.sqrt(stressError / n) : 0;
}

export default calcStressError;
