import PriorityQueue from "./priorityQueue";

function dijkstra(nCount: number, links: [number, number][]): number[][] {
	const adjMatrix: number[][] = Array.from({ length: nCount }, () =>
		Array(nCount).fill(Infinity)
	);

	links.forEach(([source, target]) => {
		adjMatrix[source][target] = 1;
		adjMatrix[target][source] = 1;
	});

	const shortestPaths: number[][] = Array.from({ length: nCount }, () =>
		Array(nCount).fill(Infinity)
	);

	const solveDij = (start: number) => {
		const distances = Array(nCount).fill(Infinity);
		const visited = Array(nCount).fill(false);
		distances[start] = 0;

		const pq = new PriorityQueue<[number, number]>((a, b) => a[0] - b[0]);
		pq.enqueue([0, start]);

		while (!pq.isEmpty()) {
			const [currentDist, currentNode] = pq.dequeue()!;

			if (visited[currentNode]) continue;
			visited[currentNode] = true;

			for (let neighbor = 0; neighbor < nCount; neighbor++) {
				if (
					!visited[neighbor] &&
					adjMatrix[currentNode][neighbor] !== Infinity
				) {
					const newDist = currentDist + adjMatrix[currentNode][neighbor];
					if (newDist < distances[neighbor]) {
						distances[neighbor] = newDist;
						pq.enqueue([newDist, neighbor]);
					}
				}
			}
		}

		return distances;
	};

	for (let i = 0; i < nCount; i++) {
		shortestPaths[i] = solveDij(i);
	}

	for (let i = 0; i < nCount; i++) {
		for (let j = 0; j < nCount; j++) {
			if (shortestPaths[i][j] === Infinity) {
				shortestPaths[i][j] = -1;
			}
		}
	}

	return shortestPaths;
}

export default dijkstra;
