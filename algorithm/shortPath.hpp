#ifndef __SHORTEST_PATH_HPP__
#define __SHORTEST_PATH_HPP__

#include "type.hpp"
#include <vector>

int **getShortestPath(int nodeCount, Link *links, int linkCount);

void dijkstra(int nodeCount, const std::vector<std::vector<int>> &graph, int start, int *dist);

#endif