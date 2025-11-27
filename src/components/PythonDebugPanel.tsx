import TabbedPythonEditor from './TabbedPythonEditor'
import OutputDisplay from './OutputDisplay'

interface Algorithm {
  id: string
  name: string
  code: string
}

interface PythonDebugPanelProps {
  algorithms: Algorithm[]
  output: string
  activeAlgorithm: number
  onAlgorithmChange: (index: number) => void
}

export default function PythonDebugPanel({
  algorithms,
  output,
  activeAlgorithm,
  onAlgorithmChange
}: PythonDebugPanelProps) {
  return (
    <div className="sticky top-4 border border-gray-700 rounded-lg overflow-hidden bg-gray-800">
      <div className="px-4 py-3 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐍</span>
          <h3 className="text-lg font-semibold">Debug Panel</h3>
        </div>
        <span className="text-xs text-gray-500">Python</span>
      </div>

      <div className="p-4 bg-gray-850 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <TabbedPythonEditor 
          algorithms={algorithms}
          activeAlgorithm={activeAlgorithm}
          onAlgorithmChange={onAlgorithmChange}
        />

        <OutputDisplay output={output} />
      </div>
    </div>
  )
}
