# GLLA

GLLA is a unified force-directed graph layout framework supporting local adjustments on a given layout. It consists of three core components: two unified parametric force expressions, a unified force model, and an improved stochastic gradient descent-based layout solver. The three components enable GLLA to reproduce the graph layout behaviors of mainstream force-directed algorithms and possess the capability to perform local adjustments on graph layouts. The GLLA project consists of two packages: `algorithm`, which implements the layout algorithm in C++ and compiles it into WebAssembly, and `system`, which provides the browser-based interactive graph-layout system.

## Dependencies

### Algorithm package

The `algorithm` package contains the C++ implementation. It is compiled to WebAssembly before it can be used by the system.

- Emscripten SDK, with `emcc` available in the command line
- PowerShell (for `build.ps1`)

### System package

The `system` package is a React, TypeScript, and Vite web application.

- Node.js 18 or later
- npm

Install the system dependencies with:

```powershell
cd system
npm install
```

## Usage

### 1. Build the algorithm package

The algorithm is not a standalone executable. It is compiled into a WebAssembly module and loaded by the system.

```powershell
cd algorithm
New-Item -ItemType Directory -Path controller -Force
cd src
./build.ps1
```

After building, copy the generated module to the system package:

```powershell
Copy-Item ../controller/forceWasm.mjs ../../system/src/algo/wasm/controller/forceWasm.mjs -Force
```

> If PowerShell blocks script execution, run `powershell -ExecutionPolicy Bypass -File ./build.ps1` from the `algorithm/src` directory.

### 2. Start the system

```powershell
cd system
npm install
npm run dev
```

### 3. Open the URL

Open the URL printed by Vite in a browser. By default, it is usually:

```text
http://localhost:5173
```

### 4. Build a production version (optional)

```powershell
cd system
npm run build
npm run preview
```

## Reference Paper

- Genghuai Bai, Songjie Yi, Zhongtian Li, Aiwen Sun, Jiang Zhang, Jiang Long, Fangfang Zhou, and Ying Zhao*. GLLA: A Unified Force-Directed Graph Layout Framework Supporting Local Adjustments. Accepted by *IEEE Transactions on Visualization and Computer Graphics*, DOI: 10.1109/TVCG.2026.3706503.