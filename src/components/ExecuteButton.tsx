interface ExecuteButtonProps {
  onExecute: () => void
  isDisabled: boolean
  isExecuting: boolean
  label?: string
}

export default function ExecuteButton({ 
  onExecute, 
  isDisabled, 
  isExecuting,
  label = 'Ejecutar Algoritmo'
}: ExecuteButtonProps) {
  return (
    <div className="my-4">
      <button
        onClick={onExecute}
        disabled={isDisabled || isExecuting}
        className="w-full px-6 py-3 text-lg font-semibold bg-green-500 text-white rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl"
      >
        {isExecuting ? '⏳ Ejecutando...' : `▶️ ${label}`}
      </button>
    </div>
  )
}
