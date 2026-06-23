import { toJS } from "mobx";
import { LinksInfo, NodeInfo } from "../type/interface";

function createIndexMap(sortedNodes: NodeInfo[]): Map<number, number> {
	return new Map(sortedNodes.map((node, index) => [Number(node.name), index]));
}

function exportNode2CSV(nodes: NodeInfo[], dataname: string = "nodes.csv") {
	const sortedNodes = [...nodes].sort(
		(a, b) => Number(a.name) - Number(b.name)
	);

	const header = "id,pos_x,pos_y\n";
	const rows = sortedNodes
		.map((node) => `${node.name},${node.x.toFixed(4)},${node.y.toFixed(4)}`)
		.join("\n");

	downloadCSV(header + rows, `node_${dataname.replace(".json", ".csv")}`);
}

function exportLink2CSV(
	links: LinksInfo[],
	indexMap: Map<number, number>,
	dataname: string = "nodes.csv"
) {
	const header = "source,target\n";
	const rows = links
		.map((link) => {
			const source = indexMap.get(link.source) ?? -1;
			const target = indexMap.get(link.target) ?? -1;
			return `${source},${target}`;
		})
		.filter((row) => !row.includes("-1"))
		.join("\n");

	downloadCSV(header + rows, `link_${dataname.replace(".json", ".csv")}`);
}

function downloadCSV(content: string, fileName: string) {
	const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = fileName;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}

function exportCSV(nodes: NodeInfo[], links: LinksInfo[], fileName: string) {
	const sortedNodes = [...nodes].sort(
		(a, b) => Number(a.name) - Number(b.name)
	);
	const indexMap = createIndexMap(sortedNodes);

	exportNode2CSV(nodes, fileName);
	exportLink2CSV(links, indexMap, fileName);
}

export { exportCSV };
