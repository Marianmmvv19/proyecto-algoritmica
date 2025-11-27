import { useState } from 'react'

interface Algorithm {
  id: string
  name: string
  code: string
}

interface TabbedPythonEditorProps {
  algorithms: Algorithm[]
  activeAlgorithm?: number
  onAlgorithmChange?: (index: number) => void
}

export default function TabbedPythonEditor({ 
  algorithms,
  activeAlgorithm = 0,
  onAlgorithmChange
}: TabbedPythonEditorProps) {
  const [activeTab, setActiveTab] = useState(activeAlgorithm)

  const handleTabChange = (index: number) => {
    setActiveTab(index)
    onAlgorithmChange?.(index)
  }

  if (algorithms.length === 0) {
    return (
      <div className="text-gray-500 text-center py-4">
        No hay algoritmos disponibles
      </div>
    )
  }

  return (
    <div className="mt-5">
      {/* Pestañas */}
      <div className="flex border-b border-gray-700 overflow-x-auto">
        {algorithms.map((algo, index) => (
          <button
            key={algo.id}
            onClick={() => handleTabChange(index)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === index
                ? 'border-b-2 border-blue-500 text-blue-400 bg-gray-800'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800'
            }`}
          >
            {algo.name}
          </button>
        ))}
      </div>

      {/* Contenido del algoritmo activo */}
      <div className="mt-3">
        <h3 className="text-lg font-semibold mb-2">
          📄 {algorithms[activeTab].name} (Solo lectura)
        </h3>
        <textarea
          value={algorithms[activeTab].code}
          readOnly
          className="w-full h-64 font-mono p-2.5 text-xs border border-gray-700 rounded bg-gray-850 text-gray-400 cursor-default"
          spellCheck="false"
        />
      </div>
    </div>
  )
}
