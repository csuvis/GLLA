import { GraphData, LinksInfo } from "../type/interface";

function getAssetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path}`;
}

function loadFile(fileName: string): Promise<{ nodes: any[]; links: any[] }> {
  return fetch(getAssetUrl(`data/${fileName}.json`))
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch JSON file");
      }
      return response.json();
    });
}

function loadLabelFile(dataset: string): Promise<number[]> {
  return fetch(getAssetUrl(`data/${dataset}_label.json`))
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch JSON file");
      }
      return response.json();
    });
}


async function loadGraphData(file: string): Promise<GraphData> {
  const data = await loadFile(file);
  const isClusterDataset =
    file.includes("block_2000") || file.includes("clusterHiera");
  let labels: number[] = [];
  if (isClusterDataset) {
    if (file.includes("block_2000")) {
      labels = await loadLabelFile("block_2000");
    } else {
      labels = await loadLabelFile("clusterHiera");
    }
  }

  // const idMap = new Map();
  const nodes = data.nodes.map((node: any, index: number) => {
    // idMap.set(node.id, index);
    return {
      ...node,
      name: node?.id || index,
      id: index,
      ...(isClusterDataset && { label: labels[Number(node.id)] }),
    };
  });
  const links: LinksInfo[] = data.links.map((link: any) => {
    return { source: link.source, target: link.target };
    // return { source: idMap.get(link.source), target: idMap.get(link.target) };
  });
  return { nodes: nodes, links: links };
}

export { loadGraphData };
