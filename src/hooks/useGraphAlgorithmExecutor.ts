import { useState, useCallback, useEffect } from "react";
import type { PyodideInterface } from "pyodide";
import type { GraphData } from "./useGraphData";

interface Algorithm {
  id: string;
  name: string;
  code: string;
}

interface GraphAlgorithmExecutorProps {
  pyodide: PyodideInterface | null;
  algorithms: Algorithm[];
  graphData: GraphData | null;
  sourceNode?: string | number;
  targetNode?: string | number;
}

export interface AlgorithmResult {
  algorithm: string;
  success: boolean;
  executionTime: number;
  result?: {
    costo_total?: number;
    num_aristas?: number;
    flujo_maximo?: number;
    num_caminos?: number;
    distancias?: Record<string, number>;
    distancia_total?: number;
    aristas?: Array<{ source: number; target: number; weight: number }>;
    caminos?: Array<number[]>;
    [key: string]: unknown;
  };
  error?: string;
}

async function prepareGraphData(
  pyodide: PyodideInterface,
  graphData: GraphData,
  sourceNode?: string | number,
  targetNode?: string | number
) {
  const graphDataJson = JSON.stringify(graphData);
  pyodide.globals.set("grafo_json_str", graphDataJson);
  
  if (sourceNode !== undefined) {
    pyodide.globals.set("origen_id", sourceNode);
  }
  if (targetNode !== undefined) {
    pyodide.globals.set("destino_id", targetNode);
  }
  
  await pyodide.runPythonAsync(`
import json
grafo_data = json.loads(grafo_json_str)
# Convertir a números si es necesario
if 'origen_id' in globals():
    try:
        origen_id = int(origen_id) if str(origen_id).isdigit() else origen_id
    except:
        pass
if 'destino_id' in globals():
    try:
        destino_id = int(destino_id) if str(destino_id).isdigit() else destino_id
    except:
        pass
  `);
}

function getPythonResult(
  pyodide: PyodideInterface,
  algorithmName: string
): AlgorithmResult["result"] | null {
  try {
    const pyResult = pyodide.globals.get("resultado");
    if (pyResult) {
      return pyResult.toJs({
        dict_converter: Object.fromEntries,
      }) as AlgorithmResult["result"];
    }
  } catch {
    console.log(`No hay variable "resultado" para ${algorithmName}`);
  }
  return null;
}

export function useGraphAlgorithmExecutor({
  pyodide,
  algorithms,
  graphData,
  sourceNode,
  targetNode,
}: GraphAlgorithmExecutorProps) {
  const [output, setOutput] = useState<string>("");
  const [results, setResults] = useState<AlgorithmResult[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentAlgorithm, setCurrentAlgorithm] = useState(0);

  useEffect(() => {
    setOutput("");
    setResults([]);
    setErrors([]);
  }, [graphData]);

  const executeAll = useCallback(async () => {
    if (!pyodide || !graphData) {
      setOutput("Error: Pyodide no está cargado o no hay datos de grafo");
      return;
    }

    setIsExecuting(true);
    setResults([]);
    setErrors([]);

    const allResults: AlgorithmResult[] = [];
    const allErrors: string[] = [];
    let combinedOutput = "";

    for (const algorithm of algorithms) {
      const startTime = performance.now();
      
      try {
        await prepareGraphData(pyodide, graphData, sourceNode, targetNode);
        await pyodide.runPythonAsync(algorithm.code);
        const result = getPythonResult(pyodide, algorithm.name);
        const executionTime = performance.now() - startTime;

        const algorithmResult: AlgorithmResult = {
          algorithm: algorithm.name,
          success: true,
          executionTime,
          result: result || undefined,
        };

        allResults.push(algorithmResult);
        combinedOutput += `✅ ${algorithm.name} | ${executionTime.toFixed(2)}ms\n`;
      } catch (error) {
        const executionTime = performance.now() - startTime;
        const errorMessage = error instanceof Error ? error.message : String(error);
        
        const algorithmResult: AlgorithmResult = {
          algorithm: algorithm.name,
          success: false,
          executionTime,
          error: errorMessage,
        };

        allResults.push(algorithmResult);
        allErrors.push(`${algorithm.name}: ${errorMessage}`);
        combinedOutput += `❌ ${algorithm.name} | ${executionTime.toFixed(2)}ms | Error: ${errorMessage}\n`;
      }
    }

    setOutput(combinedOutput);
    setResults(allResults);
    setErrors(allErrors);
    setIsExecuting(false);
  }, [pyodide, algorithms, graphData, sourceNode, targetNode]);

  return {
    output,
    results,
    errors,
    isExecuting,
    executeAll,
    currentAlgorithm,
    setCurrentAlgorithm,
  };
}
