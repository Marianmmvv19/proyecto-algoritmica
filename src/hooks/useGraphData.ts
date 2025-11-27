import { useState, useEffect } from "react";

export interface GraphNode {
  id: number;
  label: string;
  value: number;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: number;
  target: number;
  weight: number;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export function useGraphData(jsonPath?: string) {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!jsonPath) return;

    const loadGraphData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(jsonPath);
        if (!response.ok) {
          throw new Error(`Error al cargar ${jsonPath}`);
        }
        const data = (await response.json()) as GraphData;
        setGraphData(data);
        setError(null);
      } catch (err) {
        setError(`Error al cargar grafo: ${err}`);
        setGraphData(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadGraphData();
  }, [jsonPath]);

  // Función para cargar datos directamente (desde archivo subido)
  const loadGraphDataDirectly = (data: GraphData) => {
    setGraphData(data);
    setError(null);
  };

  return { graphData, setGraphData, loadGraphDataDirectly, isLoading, error };
}
