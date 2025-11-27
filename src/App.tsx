import { useState, useEffect } from "react";
import primCode from "./python/prim.py?raw";
import fordFulkersonCode from "./python/ford_fulkerson.py?raw";
import dijkstraCode from "./python/dijkstra.py?raw";
import GraphVisualization from "./components/GraphVisualization";
import NodeSelector from "./components/NodeSelector";
import ResultsDisplay from "./components/ResultsDisplay";
import ExecuteButton from "./components/ExecuteButton";
import AlgorithmResults, { type AlgorithmResultData } from "./components/AlgorithmResults";
import PythonDebugPanel from "./components/PythonDebugPanel";
import FileUploader from "./components/FileUploader";
import { usePyodide } from "./hooks/usePyodide";
import { useGraphData, type GraphData } from "./hooks/useGraphData";
import { useGraphAlgorithmExecutor } from "./hooks/useGraphAlgorithmExecutor";
import type { AlgorithmResult } from "./hooks/useGraphAlgorithmExecutor";

function App() {
  const { pyodide, isLoading, error } = usePyodide();
  const [graphSource, setGraphSource] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  
  const [sourceNode, setSourceNode] = useState<string | number>(0);
  const [targetNode, setTargetNode] = useState<string | number>(0);
  
  const { graphData, loadGraphDataDirectly } = useGraphData(graphSource ?? undefined);

  const handleFileLoad = (data: GraphData, fileName: string) => {
    loadGraphDataDirectly(data);
    setUploadedFileName(fileName);
    setGraphSource(null);
  };

  useEffect(() => {
    if (graphData && graphData.nodes && graphData.nodes.length > 0) {
      setSourceNode(graphData.nodes[0].id);
      setTargetNode(graphData.nodes[graphData.nodes.length - 1].id);
    }
  }, [graphData]);

  const graphAlgorithms = [
    { id: "prim", name: "Árbol de Expansión Mínima (Prim)", code: primCode },
    { id: "ford-fulkerson", name: "Flujo Máximo (Ford-Fulkerson)", code: fordFulkersonCode },
    { id: "dijkstra", name: "Dijkstra", code: dijkstraCode },
  ];

  const {
    output: graphOutput,
    results: graphResults,
    errors: graphErrors,
    isExecuting: isExecutingGraph,
    executeAll: executeAllGraphs,
    currentAlgorithm,
    setCurrentAlgorithm,
  } = useGraphAlgorithmExecutor({
    pyodide,
    algorithms: graphAlgorithms,
    graphData,
    sourceNode,
    targetNode,
  });

  const results = {
    nodes: graphData?.nodes?.length ?? 0,
    edges: graphData?.edges?.length ?? 0,
    graphSource: uploadedFileName || graphSource || "Ninguno",
  };

  const displayOutput = isLoading
    ? "Cargando Pyodide..."
    : error
    ? error
    : graphOutput;

  return (
    <div className="min-h-screen bg-gray-900 flex items-start justify-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            🌐 Análisis y Optimización de Rutas - Red ENTEL
          </h1>
          <p className="text-gray-400 text-sm">Algoritmos de Grafos Aplicados a la Red de Fibra Óptica de Bolivia</p>
        </header>

        <div className="mb-6">
          <FileUploader onFileLoad={handleFileLoad} currentFileName={uploadedFileName ?? undefined} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 h-full flex flex-col">
              <h3 className="text-xl font-semibold text-white mb-4">📊 Visualización del Grafo</h3>
              <div className="flex-1">
                <GraphVisualization
                  data={graphData}
                  backgroundImage={undefined}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg border-2 border-blue-600 shadow-xl h-full flex flex-col">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span>⚙️</span>
                <span>Panel de Control</span>
              </h2>
              
              <div className="space-y-6 flex-1">
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Información del Grafo
                  </h3>
                  <ResultsDisplay results={results} />
                </div>

                <div className="border-t border-gray-700"></div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Configuración de Nodos
                  </h3>
                  <NodeSelector
                    nodes={graphData?.nodes || []}
                    sourceNode={sourceNode}
                    targetNode={targetNode}
                    onSourceChange={setSourceNode}
                    onTargetChange={setTargetNode}
                  />
                </div>

                <div className="border-t border-gray-700"></div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Ejecutar Análisis
                  </h3>
                  <ExecuteButton
                    onExecute={executeAllGraphs}
                    isDisabled={!pyodide || isLoading}
                    isExecuting={isExecutingGraph}
                    label="Ejecutar Todos los Algoritmos"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">📊 Resultados de los Algoritmos</h2>
          
          {graphResults && graphResults.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {graphResults.map((item: AlgorithmResult, index: number) => (
                <AlgorithmResults
                  key={index}
                  algorithm={item.algorithm}
                  result={item.result as AlgorithmResultData}
                  error={graphErrors[index]}
                  sourceNode={sourceNode}
                  targetNode={targetNode}
                />
              ))}
            </div>
          ) : (
            <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-12 text-center max-w-2xl mx-auto">
              <div className="text-gray-500 mb-2">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-gray-300 font-medium text-lg">
                Los resultados aparecerán aquí
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Haz clic en "Ejecutar Todos los Algoritmos" para comenzar
              </p>
            </div>
          )}
        </div>

        <div className="mt-8">
          <PythonDebugPanel
            algorithms={graphAlgorithms}
            output={displayOutput}
            activeAlgorithm={currentAlgorithm}
            onAlgorithmChange={setCurrentAlgorithm}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
