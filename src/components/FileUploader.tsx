import { useRef, useState } from "react";
import type { GraphData } from "../hooks/useGraphData";

interface FileUploaderProps {
  onFileLoad: (data: GraphData, fileName: string) => void;
  currentFileName?: string;
}

export default function FileUploader({ onFileLoad, currentFileName }: FileUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      setError('Por favor selecciona un archivo JSON válido');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const text = await file.text();
      const data = JSON.parse(text) as GraphData;

      if (!data.nodes || !Array.isArray(data.nodes)) {
        throw new Error('El archivo JSON debe contener un array de "nodes"');
      }
      if (!data.edges || !Array.isArray(data.edges)) {
        throw new Error('El archivo JSON debe contener un array de "edges"');
      }

      const invalidNode = data.nodes.find(
        node => typeof node.id === 'undefined' || typeof node.x === 'undefined' || typeof node.y === 'undefined'
      );
      if (invalidNode) {
        throw new Error('Cada nodo debe tener al menos: id, x, y');
      }

      const invalidEdge = data.edges.find(
        edge => typeof edge.source === 'undefined' || typeof edge.target === 'undefined' || typeof edge.weight === 'undefined'
      );
      if (invalidEdge) {
        throw new Error('Cada arista debe tener: source, target, weight');
      }

      onFileLoad(data, file.name);
      setError(null);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('Error al leer el archivo: JSON inválido');
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error desconocido al cargar el archivo');
      }
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">📁 Subir Grafo (JSON)</h3>
          {currentFileName && (
            <p className="text-sm text-green-400">
              ✓ Archivo cargado: <span className="font-mono">{currentFileName}</span>
            </p>
          )}
          {error && (
            <p className="text-sm text-red-400 mt-2">
              ⚠️ {error}
            </p>
          )}
        </div>
        
        <button
          onClick={handleButtonClick}
          disabled={isLoading}
          className={`px-6 py-3 rounded-lg font-medium transition-all ${
            isLoading
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 shadow-lg'
          }`}
        >
          {isLoading ? '⏳ Cargando...' : '📤 Subir Archivo'}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Información sobre el formato esperado */}
      <details className="mt-4">
        <summary className="text-sm text-gray-400 cursor-pointer hover:text-gray-300">
          ℹ️ Ver formato esperado del JSON
        </summary>
        <div className="mt-2 p-3 bg-gray-900 rounded text-xs font-mono text-gray-300 overflow-x-auto">
          <pre>{`{
  "nodes": [
    { "id": 0, "label": "A", "x": 100, "y": 100 },
    { "id": 1, "label": "B", "x": 200, "y": 100 }
  ],
  "edges": [
    { "source": 0, "target": 1, "weight": 10 }
  ]
}`}</pre>
        </div>
      </details>
    </div>
  );
}
