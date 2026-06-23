import { Edge, NodePosition, NodePositionArray } from "../../type/interface";

function calcEuclideanDis(p1: NodePosition, p2: NodePosition): number {
	return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2));
}

function calcAngle(
	p1: NodePosition,
	p2: NodePosition,
	p3: NodePosition
): number {
	const a = calcEuclideanDis(p2, p3);
	const b = calcEuclideanDis(p1, p3);
	const c = calcEuclideanDis(p1, p2);
	const cosTheta = (b ** 2 + c ** 2 - a ** 2) / (2 * b * c);
	return Math.acos(cosTheta) * (180 / Math.PI);
}

function calcEdgeCross(e1: Edge, e2: Edge, pos: NodePositionArray): boolean {
	const [p1, p2] = [pos[e1[0]], pos[e1[1]]];
	const [q1, q2] = [pos[e2[0]], pos[e2[1]]];

	function ccw(a: NodePosition, b: NodePosition, c: NodePosition): boolean {
		return (c[1] - a[1]) * (b[0] - a[0]) > (b[1] - a[1]) * (c[0] - a[0]);
	}

	return (
		ccw(p1, q1, q2) !== ccw(p2, q1, q2) && ccw(p1, p2, q1) !== ccw(p1, p2, q2)
	);
}

export { calcEuclideanDis, calcAngle, calcEdgeCross };
