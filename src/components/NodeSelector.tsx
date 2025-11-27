interface NodeSelectorProps {
  nodes: Array<{ id: string | number; label: string }>
  sourceNode: string | number
  targetNode: string | number
  onSourceChange: (nodeId: string | number) => void
  onTargetChange: (nodeId: string | number) => void
}

export default function NodeSelector({
  nodes,
  sourceNode,
  targetNode,
  onSourceChange,
  onTargetChange,
}: NodeSelectorProps) {
  if (!nodes || nodes.length === 0) {
    return null
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 space-y-3">
      <h3 className="text-lg font-semibold text-white mb-3">⚙️ Configuración</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          🟢 Nodo Origen
        </label>
        <select
          value={sourceNode}
          onChange={(e) => onSourceChange(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {node.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          🔴 Nodo Destino
        </label>
        <select
          value={targetNode}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {node.label}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs text-gray-400 mt-2 p-2 bg-gray-900/50 rounded">
        <strong>📌 Nota:</strong> Estos nodos se usarán como origen y destino para Dijkstra y Ford-Fulkerson. Prim construye el árbol desde el origen.
      </div>
    </div>
  )
}
