function floydWarshall(nCount: number, links: [number, number][]): number[][] {
	const dist: number[][] = Array.from({ length: nCount }, () =>
		Array(nCount).fill(Infinity)
	);
	for (let i = 0; i < nCount; i++) {
		dist[i][i] = 0;
	}
	links.forEach(([source, target]) => {
		dist[source][target] = 1;
		dist[target][source] = 1;
	});
	for (let k = 0; k < nCount; k++) {
		for (let i = 0; i < nCount; i++) {
			for (let j = 0; j < nCount; j++) {
				if (dist[i][j] > dist[i][k] + dist[k][j]) {
					dist[i][j] = dist[i][k] + dist[k][j];
				}
			}
		}
	}

	for (let i = 0; i < nCount; i++) {
		for (let j = 0; j < nCount; j++) {
			if (dist[i][j] === Infinity) {
				dist[i][j] = -1;
			}
		}
	}

	return dist;
}

export default floydWarshall;
