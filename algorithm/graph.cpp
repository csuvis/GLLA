#include "graph.hpp"
#include "randomkit.hpp"
#include "shortPath.hpp"
#include <math.h>
#include <stdio.h>
#include <unordered_map>
#include <unordered_set>
#include <vector>

using namespace std;

Node *nodes;
int nodeCount;

Link *links;
int linkCount;

int *LocalNodes;
int LocalNodeCount;

int *LinkForcePara;
int LinkForcePaeaConut;

int *ManyBodyForcePara;
int ManyBodyForceParaConut;

unordered_map<int, unordered_set<int>> adjHash;
bool hasHashLink = false;

vector<float> alphaList;
float alphaMin;
float alphaMax;

int **shortestPaths;
rk_state r_state;

vector<Constraint> constraints;

int maxIter;

float MIN_DISTANCE = 1e-4;

void clearAllInfo() {
  alphaList.clear();
  if (shortestPaths) {
    for (int i = 0; i < nodeCount; i++) {
      free(shortestPaths[i]);
    }
    free(shortestPaths);
  }
  constraints.clear();
  adjHash.clear();
  hasHashLink = false;
  return;
}

void clearConstraints() {
  constraints.clear();
  return;
}

bool hasEdge(int s, int t) { return adjHash.count(s) && adjHash[s].count(t); }

void generateEdgeMap() {
  if (hasHashLink) {
    return;
  }
  adjHash.reserve(nodeCount);
  for (int i = 0; i < linkCount; i++) {
    adjHash[links[i].source].insert(links[i].target);
    adjHash[links[i].target].insert(links[i].source);
  }
  hasHashLink = true;
  return;
}

void initNodePosition() {
  float r = 10.0;
  float angle = M_PI * (3.0 - sqrt(5));
  for (int i = 0; i < nodeCount; i++) {
    float iR = r * sqrt(float(i));
    float iAngle = angle * float(i);
    nodes[i].x = iR * sin(iAngle);
    nodes[i].y = iR * cos(iAngle);
  }
  return;
}

void initNodeCase01Position() {
  float r = 10.0;
  float angle = M_PI * (3.0 - sqrt(5));
  for (int i = 0; i < nodeCount; i++) {
    float iR = r * sqrt(float(i));
    float iAngle = angle * float(i);
    nodes[i].x = iR * cos(iAngle);
    nodes[i].y = iR * sin(iAngle);
  }
  return;
}

void initAlphaList() {
  if (alphaList.size() == maxIter) {
    return;
  }
  alphaList.clear();
  alphaList.resize(maxIter);
  float lambda = float(log(alphaMin / alphaMax) / (maxIter - 1));
  for (int i = 0; i < maxIter; i++) {
    alphaList[i] = (alphaMax * exp(lambda * i));
  }
  return;
}

void setNodes(void *ptr, int count, bool doInit) {
  nodes = (Node *)ptr;
  nodeCount = count;
  if (doInit) {
    if (case_id == 1) {
      initNodeCase01Position();
    } else {
      initNodePosition();
    }
  }
  // printNodeInfo()
  return;
}

void setLinks(void *ptr, int count) {
  links = (Link *)ptr;
  linkCount = count;

  solveSP();
  // printLinkInfo();
  return;
}

void setCaseInfo(int caseId, int caseType) {
  printf("Case ID: %d, Case Type: %d\n", caseId, caseType);
  case_id = caseId;
  return;
}

void setLocalNodesArray(void *ptr) {
  LocalNodes = (int *)ptr;
  return;
}

void setLocalNodes(int count) {
  LocalNodeCount = count;
  return;
}

void setLinkForceParaArray(void *ptr) {
  LinkForcePara = (int *)ptr;
  return;
}

void setLinkForcePara(int count) {
  LinkForcePaeaConut = count;
  return;
}

void setManyBodyForceParaArray(void *ptr) {
  ManyBodyForcePara = (int *)ptr;
  return;
}

void setManyBodyForcePara(int count) {
  ManyBodyForceParaConut = count;
  return;
}

void setIteration(int iter) {
  maxIter = iter;
  return;
}

void setAlpha(float alpha) {
  case_alpha = alpha;
  return;
}

void setAlphaRange(float min, float max) {
  alphaMin = min;
  alphaMax = max;
  return;
}

void solveSP() {
  shortestPaths = getShortestPath(nodeCount, links, linkCount);
  // printShortestPathInfo();
  return;
}

void appendVRangeGlobal(float k1, float a1, float b1, float k2, float a2,
                        float b2) {
  Parameter param = {k1, a1, b1, k2, a2, b2};
  for (int i = 0; i < nodeCount; i++) {
    for (int j = i + 1; j < nodeCount; j++) {
      constraints.emplace_back(Constraint{i, j, param});
    }
  }
  return;
}

void appendERangeGlobal(float k1, float a1, float b1, float k2, float a2,
                        float b2) {
  Parameter param = {k1, a1, b1, k2, a2, b2};
  for (int i = 0; i < linkCount; i++) {
    constraints.emplace_back(Constraint{
        links[i].source,
        links[i].target,
        param,
    });
  }
  return;
}

void appendVSimpleLocal(float k1, float a1, float b1) {
  Parameter param = {k1, a1, b1, 0, 0, 0};
  for (int i = 0; i < LocalNodeCount; i++) {
    for (int j = i + 1; j < LocalNodeCount; j++) {
      constraints.emplace_back(Constraint{LocalNodes[i], LocalNodes[j], param});
    }
  }
  return;
}

void appendESimpleLocal(float k1, float a1, float b1) {
  Parameter param = {k1, a1, b1, 0, 0, 0};
  if (!hasHashLink) {
    generateEdgeMap();
  }
  for (int i = 0; i < LocalNodeCount; i++) {
    for (int j = i + 1; j < LocalNodeCount; j++) {
      if (hasEdge(LocalNodes[i], LocalNodes[j])) {
        constraints.emplace_back(
            Constraint{LocalNodes[i], LocalNodes[j], param});
      }
    }
  }
  return;
}

void appendCenterLocal(float k1, float a1, float b1, float x, float y) {
  Parameter param = {k1, a1, b1, 0, 0, 0};
  for (int i = 0; i < LocalNodeCount; i++) {
    constraints.emplace_back(Constraint{LocalNodes[i], -1, param, x, y});
  }
  return;
}

void appendRadialLocal(float k1, float a1, float b1, float x, float y,
                       float r) {
  Parameter param = {k1, a1, b1, 0, 0, 0};
  for (int i = 0; i < LocalNodeCount; i++) {
    constraints.emplace_back(Constraint{LocalNodes[i], -1, param, x, y, r});
  }
  return;
}

void preTick() {
  // initNodePosition();
  initAlphaList();
  setSeed(42);
  // printConstraintsInfo(0);
  fisherYatesShuffle();
  return;
}

void setSeed(int seed) { rk_seed(seed, &r_state); }

void fisherYatesShuffle() {
  for (int i = constraints.size() - 1; i > 0; i--) {
    int j = rk_interval(i, &r_state);
    std::swap(constraints[i], constraints[j]);
  }
}

float jiggle() {
  return (static_cast<double>(rand()) / RAND_MAX - 0.5) * MIN_DISTANCE;
}

bool tick(int iter) {

  if (iter >= maxIter) {
    return false;
  }
  if (iter % 5 == 0) {
    fisherYatesShuffle();
  }
  float alpha = alphaList[iter];
  // printf("iter: %d, maxIter: %d, alpha: %f\n", iter, maxIter,
  // alphaList[iter]);
  for (int cur = 0; cur < constraints.size(); cur++) {
    const int &i = constraints[cur].i;
    const int &j = constraints[cur].j;

    float sp = 0;
    float dx = nodes[i].x;
    float dy = nodes[i].y;

    switch (constraints[cur].method) {
    case 0:
      sp = shortestPaths[i][j];
      dx -= nodes[j].x;
      dy -= nodes[j].y;
      break;
    case 1:
      sp = 1.f;
      dx -= constraints[cur].cx;
      dy -= constraints[cur].cy;
      break;
    case 2:
      sp = constraints[cur].r;
      dx -= constraints[cur].cx;
      dy -= constraints[cur].cy;
      break;
    default:
      break;
    }

    if (sp == 0) {
      continue;
    }

    const float &k1 = constraints[cur].para.k1;
    const float &a1 = constraints[cur].para.a1;
    const float &b1 = constraints[cur].para.b1;
    const float &k2 = constraints[cur].para.k2;
    const float &a2 = constraints[cur].para.a2;
    const float &b2 = constraints[cur].para.b2;

    if (abs(dx) < MIN_DISTANCE)
      dx += jiggle();
    if (abs(dy) < MIN_DISTANCE)
      dy += jiggle();

    float dist = sqrtf(dx * dx + dy * dy);
    if (dist < 0.1f) {
      dist = 0.1f;
    }

    float fa = k1, fr = k2;
    if (fa != 0) {
      fa *= powf(dist, a1) / powf(sp, b1);
    }
    if (fr != 0) {
      fr *= powf(dist, a2) / powf(sp, b2);
    }

    float f = alpha * (fa - fr);

    if (k1 == 0 || k2 == 0) {
      if (abs(f) > abs(dist)) {
        if (f > 0) {
          f = dist;
        } else {
          f = -dist;
        }
      }
    } else {
      if (abs(f) > abs(dist - sp)) {
        if (f > 0) {
          f = dist - sp;
        } else {
          f = sp - dist;
        }
      }
    }

    float rx = dx / dist * f / 2;
    float ry = dy / dist * f / 2;

    nodes[i].x -= rx;
    nodes[i].y -= ry;
    if (j == -1) {
      continue;
    }
    nodes[j].x += rx;
    nodes[j].y += ry;
  }
  return true;
}

/***
 * CASE
 */
float case_alpha = 1.0;
float case_id = 0;
float case_alphaSource = 0.001;
float case_alphaTarget = 0.0;
float case_alphaDecay = 0.0228;
float velocityDecay = 0.6;
float COLLIDE_DISTANCE = 1e-4;

vector<NodeProps> nodeProps;

vector<vector<int>> LinkForceMap;
vector<vector<int>> ManyBodyForceMap;

void setLinkForceMap(int *data, int nodesCount) {
  LinkForceMap.clear();
  LinkForceMap.resize(nodesCount, vector<int>(nodesCount, 0));
  for (int i = 0; i < nodesCount; i++) {
    for (int j = 0; j < nodesCount; j++) {
      LinkForceMap[i][j] = 0;
    }
  }

  for (int i = 0; i < LinkForcePaeaConut; i += 3) {
    // if (data[i + 2] == 40) {
    //   printf("%d, %d, %d\n", data[i], data[i + 1], data[i + 2]);
    // }
    LinkForceMap[data[i]][data[i + 1]] = data[i + 2];
  }
}

void setManyBodyForceMap(int *data, int nodesCount) {
  ManyBodyForceMap.clear();
  ManyBodyForceMap.resize(nodesCount, vector<int>(nodesCount, 0));
  for (int i = 0; i < nodesCount; i++) {
    for (int j = 0; j < nodesCount; j++) {
      ManyBodyForceMap[i][j] = 0;
    }
  }
  for (int i = 0; i < ManyBodyForceParaConut; i += 3) {

    ManyBodyForceMap[data[i]][data[i + 1]] = data[i + 2];
  }
}

void linkForce2(int iter, float bias) {
  printf("====================%d\n", linkCount);
  if (case_id == 3) {
    for (int i = 0; i < nodeCount; i++) {
      for (int j = i + 1; j < nodeCount; j++) {
        if (LinkForceMap[i][j] != 0) {
          Node source = nodes[i];
          Node target = nodes[j];
          float dx = target.x + nodeProps[j].vx - source.x - nodeProps[i].vx;
          if (abs(dx) < MIN_DISTANCE) {
            dx += jiggle();
          }
          float dy = target.y + nodeProps[j].vy - source.y - nodeProps[i].vy;
          if (abs(dy) < MIN_DISTANCE) {
            dy += jiggle();
          }

          float l = dx * dx + dy * dy;
          l = sqrt(l);
          float strength = 1.0;
          float deltaL = (l - LinkForceMap[i][j]) / l * strength * case_alpha;

          dx *= deltaL, dy *= deltaL;

          nodeProps[j].vx -= dx * bias;
          nodeProps[j].vy -= dy * bias;
          nodeProps[i].vx += dx * (1 - bias);
          nodeProps[i].vy += dy * (1 - bias);
        }
      }
    }
    return;
  }

  for (int i = 0; i < linkCount; i++) {
    if (links[i].target != links[i].source &&
        LinkForceMap[links[i].source][links[i].target] != 0) {
      Node source = nodes[links[i].source];
      Node target = nodes[links[i].target];
      float dx = target.x + nodeProps[links[i].target].vx - source.x -
                 nodeProps[links[i].source].vx;
      if (abs(dx) < MIN_DISTANCE) {
        dx += jiggle();
      }
      float dy = target.y + nodeProps[links[i].target].vy - source.y -
                 nodeProps[links[i].source].vy;
      if (abs(dy) < MIN_DISTANCE) {
        dy += jiggle();
      }

      float l = dx * dx + dy * dy;
      l = sqrt(l);
      float strength = 1.0;
      float deltaL = (l - LinkForceMap[links[i].source][links[i].target]) / l *
                     strength * case_alpha;

      if (case_id == 4) {

        if (links[i].source == 0) {
          if (links[i].target == 77 || links[i].target == 65) {

            float ddx = dx * deltaL, ddy = dy * deltaL;
            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);
          }
        }
        if (links[i].target == 0) {
          if (links[i].source == 77 || links[i].source == 65) {

            float ddx = dx * deltaL, ddy = dy * deltaL;
            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);
          }
        }
      }

      dx *= deltaL, dy *= deltaL;

      nodeProps[links[i].target].vx -= dx * bias;
      nodeProps[links[i].target].vy -= dy * bias;
      nodeProps[links[i].source].vx += dx * (1 - bias);
      nodeProps[links[i].source].vy += dy * (1 - bias);
    }
  }
}

void linkForce_case4(int iter, float bias) {

  for (int i = 0; i < linkCount; i++) {
    if (links[i].target != links[i].source &&
        LinkForceMap[links[i].source][links[i].target] != 0) {
      if (links[i].source != 0 && links[i].target != 0) {
        continue;
      }
      printf("source%d,target%d\n", links[i].source, links[i].target);
      Node source = nodes[links[i].source];
      Node target = nodes[links[i].target];
      float dx = target.x + nodeProps[links[i].target].vx - source.x -
                 nodeProps[links[i].source].vx;
      if (abs(dx) < MIN_DISTANCE) {
        dx += jiggle();
      }
      float dy = target.y + nodeProps[links[i].target].vy - source.y -
                 nodeProps[links[i].source].vy;
      if (abs(dy) < MIN_DISTANCE) {
        dy += jiggle();
      }

      float l = dx * dx + dy * dy;
      l = sqrt(l);
      float strength = 1.0;
      float deltaL = (l - LinkForceMap[links[i].source][links[i].target]) / l *
                     strength * case_alpha;

      if (case_id == 4) {

        if (links[i].source == 0) {
          if (links[i].target == 77 || links[i].target == 65 ||
              links[i].target == 7 || links[i].target == 42 ||
              links[i].target == 39 || links[i].target == 25 ||
              links[i].target == 26) {

            float ddx = dx * deltaL, ddy = dy * deltaL;
            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);
          }
        }
        if (links[i].target == 0) {
          if (links[i].source == 77 || links[i].source == 65 ||
              links[i].source == 7 || links[i].source == 42 ||
              links[i].source == 39 || links[i].source == 25 ||
              links[i].source == 26) {
            float ddx = dx * deltaL, ddy = dy * deltaL;
            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);

            nodeProps[links[i].target].vx -= ddx * bias;
            nodeProps[links[i].target].vy -= ddy * bias;
            nodeProps[links[i].source].vx += ddx * (1 - bias);
            nodeProps[links[i].source].vy += ddy * (1 - bias);
          }
        }
      }

      dx *= deltaL, dy *= deltaL;

      nodeProps[links[i].target].vx -= dx * bias;
      nodeProps[links[i].target].vy -= dy * bias;
      nodeProps[links[i].source].vx += dx * (1 - bias);
      nodeProps[links[i].source].vy += dy * (1 - bias);
    }
  }
}

void linkForce() {
  printf("case_4 linksForce LinkCount%d\n", linkCount);
  linkCount = 520;
  for (int i = 0; i < linkCount; i++) {

    if (links[i].target != links[i].source) {
      Node source = nodes[links[i].source];
      Node target = nodes[links[i].target];
      float dx = target.x + nodeProps[links[i].target].vx - source.x -
                 nodeProps[links[i].source].vx;
      if (abs(dx) < MIN_DISTANCE) {
        dx += jiggle();
      }
      float dy = target.y + nodeProps[links[i].target].vy - source.y -
                 nodeProps[links[i].source].vy;
      if (abs(dy) < MIN_DISTANCE) {
        dy += jiggle();
      }

      float l = dx * dx + dy * dy;
      l = sqrt(l);

      float deltaL = (l - 40) / l * 1.0 * case_alpha;

      if (links[i].target == 0 || links[i].source == 0) {
        deltaL = (l - 10) / l * 1.0 * case_alpha;
        float ddx = dx * deltaL, ddy = dy * deltaL;
        if (links[i].source == 77 || links[i].target == 77 ||
            links[i].source == 65 || links[i].target == 65) {
          nodeProps[links[i].target].vx -= ddx * 0.5;
          nodeProps[links[i].target].vy -= ddy * 0.5;
          nodeProps[links[i].source].vx += ddx * (1 - 0.5);
          nodeProps[links[i].source].vy += ddy * (1 - 0.5);
          nodeProps[links[i].target].vx -= ddx * 0.5;
          nodeProps[links[i].target].vy -= ddy * 0.5;
          nodeProps[links[i].source].vx += ddx * (1 - 0.5);
          nodeProps[links[i].source].vy += ddy * (1 - 0.5);
        }
      }

      dx *= deltaL, dy *= deltaL;

      nodeProps[links[i].target].vx -= dx * 0.5;
      nodeProps[links[i].target].vy -= dy * 0.5;
      nodeProps[links[i].source].vx += dx * (1 - 0.5);
      nodeProps[links[i].source].vy += dy * (1 - 0.5);
    }
  }
}

void manybodyForce() {
  for (int i = 0; i < nodeCount; i++) {
    for (int j = 0; j < nodeCount; j++) {
      if (i == j) {
        continue;
      }
      float dx = nodes[j].x - nodes[i].x;
      float dy = nodes[j].y - nodes[i].y;
      if (abs(dx) < MIN_DISTANCE)
        dx += jiggle();
      if (abs(dy) < MIN_DISTANCE)
        dy += jiggle();
      float l = dx * dx + dy * dy;
      float w = -30 * case_alpha / l;

      int specialNodes[] = {
          133, 159, 91,  101, 102, 138, 172, 130, 11,  83,  88,  78,  75,  6,
          118, 119, 186, 148, 154, 155, 59,  156, 192, 191, 163, 106, 190, 179,
          174, 177, 168, 96,  30,  53,  55,  182, 176, 116, 147, 103, 76,  70,
          178, 58,  57,  97,  189, 20,  29,  141, 143, 89,  81,  34,  73};
      bool isSpecialNode_i = false, isSpecialNode_j = false;
      for (int k = 0; k < sizeof(specialNodes) / sizeof(specialNodes[0]); k++) {
        if (i == specialNodes[k]) {
          isSpecialNode_i = true;
        }
        if (j == specialNodes[k]) {
          isSpecialNode_j = true;
        }
      }
      if (isSpecialNode_i && isSpecialNode_j) {
        w = -30 * case_alpha / l;
      } else if (isSpecialNode_i || isSpecialNode_j) {
        w = -20 * case_alpha / l;
      } else {
        w = -100 * case_alpha / l;
        // 200
        // 40
      }
      
      nodeProps[i].vx += dx * w;
      nodeProps[i].vy += dy * w;
    }
  }
}

void manybodyForce2() {
  for (int i = 0; i < nodeCount; i++) {
    for (int j = 0; j < nodeCount; j++) {
      if (i == j) {
        continue;
      }
      float dx = nodes[j].x - nodes[i].x;
      float dy = nodes[j].y - nodes[i].y;
      if (abs(dx) < MIN_DISTANCE)
        dx += jiggle();
      if (abs(dy) < MIN_DISTANCE)
        dy += jiggle();
      float l = dx * dx + dy * dy;
      float w = -ManyBodyForceMap[i][j] * case_alpha / l;

      nodeProps[i].vx += dx * w;
      nodeProps[i].vy += dy * w;
    }
  }
}

void centerForce() {
  float cx = 0.0, cy = 0.0;
  for (int i = 0; i < nodeCount; i++) {
    cx += nodes[i].x + nodeProps[i].vx;
    cy += nodes[i].y + nodeProps[i].vy;
  }
  cx = cx / nodeCount - 0.0;
  cy = cy / nodeCount - 0.0;

  for (int i = 0; i < nodeCount; i++) {
    nodes[i].x -= cx * 0.005;
    nodes[i].y -= cy * 0.005;
  }
}

bool handleCollide(int i, int j) {
  if (i == j) {
    return false;
  }
  float R = 10.0;
  float dx = nodes[j].x + nodeProps[j].vx - nodes[i].x - nodeProps[i].vx;
  if (abs(dx) < MIN_DISTANCE)
    dx += jiggle();
  float dy = nodes[j].y + nodeProps[j].vy - nodes[i].y - nodeProps[i].vy;
  if (abs(dy) < MIN_DISTANCE)
    dy += jiggle();
  float l = dx * dx + dy * dy;
  float r = R + R - 5.0;

  if (l < r * r) {
    l = sqrt(l);

    l = (r - l) / l;

    l *= 0.05;
    float jr = R * R / (R * R + R * R);

    nodeProps[j].vx += l * dx * jr;
    nodeProps[j].vy += l * dy * jr;
    nodeProps[i].vx -= l * dx * (1 - jr);
    nodeProps[i].vy -= l * dy * (1 - jr);

    if (l > COLLIDE_DISTANCE) {

      return true;
    }
  }
  return false;
}

float collideForce() {
  float collideCt = 0;
  for (int i = 0; i < nodeCount; i++) {
    for (int j = i + 1; j < nodeCount; j++) {
      if (handleCollide(i, j)) {
        collideCt += 1.0;
      }
    }
  }
  return collideCt;
}

bool caseTick(int iter) {
  // if (iter >= maxIter) {
  //   return false;
  // }
  if (iter == 0) {
    // initNodePosition();
    nodeProps.clear();
    for (int i = 0; i < nodeCount; i++) {
      nodeProps.push_back({0, 0});
    }
    setLinkForceMap(LinkForcePara, nodeCount);
    setManyBodyForceMap(ManyBodyForcePara, nodeCount);
  }

  case_alpha += (case_alphaTarget - case_alpha) * case_alphaDecay;
  collideForce();

  if (case_id == 4) {

    for (int i = 0; i < 3; i++) {
      linkForce2(iter, 0.5);
      // linkForce();
    }
    if (LinkForceMap[0][25] != 40)
      // 保证拉过来
      for (int i = 0; i < 10; i++) {
        linkForce_case4(iter, 0.5);
      }
    manybodyForce2();

  } else {
    for (int i = 0; i < 3; i++) {
      linkForce2(iter, 0.5);
    }
    manybodyForce2();
  }

  centerForce();
  for (int i = 0; i < nodeCount; i++) {
    nodeProps[i].vy *= 0.6;
    nodeProps[i].vx *= 0.6;
    nodes[i].x += nodeProps[i].vx;
    nodes[i].y += nodeProps[i].vy;
  }

  if (case_alpha < case_alphaSource) {
    printf("=========end========== %d\n", iter);
    return false;
  }

  return true;
}

void printNodeInfo() {
  printf("Node Info:\n");
  for (int i = 0; i < nodeCount; i++) {
    printf("Node %d: (%f, %f)\n", i, nodes[i].x, nodes[i].y);
  }
  return;
}

void printLinkInfo() {
  printf("Link Info:\n");
  for (int i = 0; i < linkCount; i++) {
    printf("Link %d: %d -> %d\n", i, links[i].source, links[i].target);
  }
  return;
}

void printAlphaListInfo() {
  printf("Alpha:\n");
  printf("Min: %f, Max: %f\n", alphaMin, alphaMax);
  printf("Alpha List:\n");
  for (int i = 0; i < maxIter; i++) {
    printf("Alpha %d: %f\n", i, alphaList[i]);
  }
  return;
}

void printShortestPathInfo() {
  printf("Shortest Path:\n");
  for (int i = 0; i < nodeCount; i++) {
    printf("Node %d:\n", i);
    for (int j = 0; j < nodeCount; j++) {
      printf("%d ", shortestPaths[i][j]);
    }
    printf("\n");
  }
  return;
}

void printConstraintsInfo(int count) {
  if (count == 0 || count > constraints.size()) {
    count = constraints.size();
  }
  printf("Constraints:\n");
  for (int i = 0; i < count; i++) {
    printf("Constraint %d: %d -> %d \n", i, constraints[i].i, constraints[i].j);
  }
  return;
}
