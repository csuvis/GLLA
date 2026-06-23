#include "shortPath.hpp"
#include <limits>
#include <queue>

using namespace std;

void dijkstra(int nodeCount, const vector<vector<int>> &graph, int start,
              int *dist) {
  for (int i = 0; i < nodeCount; ++i) {
    dist[i] = numeric_limits<int>::max();
  }
  dist[start] = 0;
  priority_queue<pair<int, int>, vector<pair<int, int>>,
                 greater<pair<int, int>>>
      pq;
  pq.push({0, start});

  while (!pq.empty()) {
    int currentDist = pq.top().first;
    int currentNode = pq.top().second;
    pq.pop();

    if (currentDist > dist[currentNode])
      continue;

    for (int neighborNode : graph[currentNode]) {
      int newDist = dist[currentNode] + 1;
      if (newDist < dist[neighborNode]) {
        dist[neighborNode] = newDist;
        pq.push({newDist, neighborNode});
      }
    }
  }
}

int **getShortestPath(int nodeCount, Link *links, int linkCount) {
  vector<vector<int>> graph(nodeCount);
  for (int i = 0; i < linkCount; i++) {
    graph[links[i].source].emplace_back(links[i].target);
    graph[links[i].target].emplace_back(links[i].source);
  }
  int **shortestPaths = new int *[nodeCount];

  for (int i = 0; i < nodeCount; ++i) {
    shortestPaths[i] = new int[nodeCount];
    dijkstra(nodeCount, graph, i, shortestPaths[i]);
  }
  return shortestPaths;
}