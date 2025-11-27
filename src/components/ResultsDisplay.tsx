interface ResultsDisplayProps {
  results: {
    nodes: number
    edges: number
    graphSource: string
  }
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-3 text-white">� Información del Grafo</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-400">{results.nodes}</div>
          <div className="text-sm text-gray-400">Nodos</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-400">{results.edges}</div>
          <div className="text-sm text-gray-400">Aristas</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-mono text-purple-400 mt-2">
            {results.graphSource.split('/').pop()}
          </div>
          <div className="text-sm text-gray-400">Archivo</div>
        </div>
      </div>
    </div>
  )
}
