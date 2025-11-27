interface OutputDisplayProps {
  output: string
}

export default function OutputDisplay({ output }: OutputDisplayProps) {
  return (
    <div className="mt-5">
      <h3 className="text-xl font-semibold mb-2">Salida:</h3>
      <pre className="bg-gray-800 text-gray-300 p-4 rounded border border-gray-700 whitespace-pre font-mono text-sm min-h-[150px] overflow-x-auto text-left">
        {output}
      </pre>
    </div>
  )
}
