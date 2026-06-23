#ifndef __GRAPH_HPP__
#define __GRAPH_HPP__

#include "type.hpp"

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#endif

extern Node *nodes;
extern int nodeCount;

extern Link *links;
extern int linkCount;

extern int *LocalNodes;
extern int LocalNodeCount;

extern int *LinkForcePara;
extern int LinkForcePaeaConut;

extern int *ManyBodyForcePara;
extern int ManyBodyForceParaConut;

extern float case_alpha;
extern float case_id;
extern float case_alphaSource;
extern float case_alphaTarget;
extern float case_alphaDecay;
extern float velocityDecay;
extern float COLLIDE_DISTANCE;

void initNodePosition();
void initNodeCase01Position();
void initAlphaList();
void cleanShortestPath();

void setSeed(int seed);
void fisherYatesShuffle();

void addEdgeMap(int s, int t);
bool hasEdge(int s, int t);
void initEdgeMap();
void solveSP();

float jiggle();

void printNodeInfo();
void printLinkInfo();
void printAlphaListInfo();
void printShortestPathInfo();
void printConstraintsInfo(int count);

#ifdef __EMSCRIPTEN__
extern "C" {
#endif

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setNodes(void *ptr, int count, bool doInit);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setLinks(void *ptr, int count);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setCaseInfo(int caseId, int caseType);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setLocalNodesArray(void *ptr);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setLocalNodes(int count);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setLinkForceParaArray(void *ptr);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setLinkForcePara(int count);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setManyBodyForceParaArray(void *ptr);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setManyBodyForcePara(int count);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void clearAllInfo();

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void clearConstraints();

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendVRangeGlobal(float k1, float a1, float b1, float k2, float a2,
                        float b2);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendERangeGlobal(float k1, float a1, float b1, float k2, float a2,
                        float b2);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendVSimpleLocal(float k1, float a1, float b1);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendESimpleLocal(float k1, float a1, float b1);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendCenterLocal(float k1, float a1, float b1, float x, float y);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void appendRadialLocal(float k1, float a1, float b1, float x, float y, float r);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setIteration(int iter);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setAlpha(float alpha);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void setAlphaRange(float min, float max);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
void preTick();

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
bool tick(int iter);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
bool caseTick(int iter);

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_KEEPALIVE
#endif
float *getNodesPos();

#ifdef __EMSCRIPTEN__
}
#endif

#endif