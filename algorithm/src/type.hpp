#ifndef __TYPE_HPP__
#define __TYPE_HPP__

struct Node {
  float x;
  float y;
};

struct Link {
  int source;
  int target;
};

struct Parameter {
  float k1;
  float a1;
  float b1;
  float k2;
  float a2;
  float b2;
};

struct NodeProps {
  float vx, vy;
};

// method 0 : 带dij的引力斥力
// method 1 : 带cx,cy的中心力
// method 2 : 带cx,cy,r的环形力
struct Constraint {
  int method;
  int i;
  int j;
  Parameter para;
  float cx;
  float cy;
  float r;

  Constraint(int _i, int _j, Parameter _para)
      : method(0), i(_i), j(_j), para(_para), cx(0), cy(0), r(0) {}

  Constraint(int _i, int _j, Parameter _para, float _cx, float _cy)
      : method(1), i(_i), j(_j), para(_para), cx(_cx), cy(_cy), r(0) {}

  Constraint(int _i, int _j, Parameter _para, float _cx, float _cy, float _r)
      : method(2), i(_i), j(_j), para(_para), cx(_cx), cy(_cy), r(_r) {}
};

#endif