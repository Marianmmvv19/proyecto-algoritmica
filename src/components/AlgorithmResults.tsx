interface AristaResult {
  source: string | number
  target: string | number
  weight: number
}

export interface PrimResult {
  arbol: AristaResult[]
  costo_total: number
  num_aristas: number
  pasos?: string[]
}

export interface DijkstraResult {
  distancias: Record<string | number, number>
  camino?: (string | number)[]
  camino_labels?: string[]
  distancia_total?: number
  pasos?: string[]
}

interface CaminoFlujo {
  camino: [number, number][]
  capacidad: number
}

export interface FordFulkersonResult {
  flujo_maximo: number
  caminos: CaminoFlujo[]
  num_caminos: number
  pasos?: string[]
  red_residual?: Record<string, Record<string, number>>
}

export type AlgorithmResultData = PrimResult | DijkstraResult | FordFulkersonResult

interface AlgorithmResultProps {
  algorithm: string
  result?: AlgorithmResultData
  error?: string
  sourceNode?: string | number
  targetNode?: string | number
}

function isPrimResult(result: AlgorithmResultData): result is PrimResult {
  return 'arbol' in result
}

function isDijkstraResult(result: AlgorithmResultData): result is DijkstraResult {
  return 'distancias' in result
}

function isFordFulkersonResult(result: AlgorithmResultData): result is FordFulkersonResult {
  return 'flujo_maximo' in result
}

export default function AlgorithmResults({ algorithm, result, error, sourceNode, targetNode }: AlgorithmResultProps) {
  if (error) {
    return (
      <div className="my-4 p-4 bg-red-900/20 border border-red-700 rounded-lg">
        <h3 className="text-lg font-semibold text-red-400 mb-2">❌ Error</h3>
        <pre className="text-sm text-red-300 whitespace-pre-wrap">{error}</pre>
      </div>
    )
  }

  if (!result) {
    return null
  }

  // Renderizar según el tipo de algoritmo
  return (
    <div className="h-full flex flex-col p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
      <h3 className="text-lg font-bold mb-3 text-blue-400">
        📊 {algorithm}
      </h3>

      {(sourceNode !== undefined || targetNode !== undefined) && (
        <div className="mb-3 p-2 bg-gray-900/50 rounded text-xs text-gray-400 flex flex-col gap-1">
          {sourceNode !== undefined && (
            <span>🟢 Origen: <strong className="text-green-400">{sourceNode}</strong></span>
          )}
          {targetNode !== undefined && (
            <span>🔴 Destino: <strong className="text-red-400">{targetNode}</strong></span>
          )}
        </div>
      )}

      {isPrimResult(result) && (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Costo Total</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-green-400">{result.costo_total}</span>
                <span className="text-xs text-gray-500 font-semibold">Gbps</span>
              </div>
            </div>
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Enlaces Seleccionados</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-blue-400">{result.num_aristas}</span>
                <span className="text-xs text-gray-500 font-semibold">Aristas</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900/50 rounded-lg p-3">
            <h5 className="text-sm font-semibold text-gray-300 mb-2">Enlaces del Árbol</h5>
            <div className="text-xs text-gray-400 mb-2">
              Conexiones seleccionadas para minimizar el costo total
            </div>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {result.arbol.map((arista, i) => (
                <div key={i} className="flex items-center justify-between text-xs bg-gray-800 p-2 rounded">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 font-semibold">{i + 1}.</span>
                    <span className="text-blue-300 font-semibold">{arista.source}</span>
                    <span className="text-gray-500">→</span>
                    <span className="text-green-300 font-semibold">{arista.target}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-yellow-400">{arista.weight}</span>
                    <span className="text-xs text-gray-500">Gbps</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isDijkstraResult(result) && (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Distancia Total</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-green-400">
                  {result.distancia_total !== undefined ? result.distancia_total : '∞'}
                </span>
                <span className="text-xs text-gray-500 font-semibold">Gbps</span>
              </div>
            </div>
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Nodos en Ruta</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-blue-400">
                  {result.camino?.length ?? 0}
                </span>
                <span className="text-xs text-gray-500 font-semibold">Ciudades</span>
              </div>
            </div>
          </div>
          
          {result.camino && result.camino.length > 0 && (
            <div className="bg-gray-900/50 rounded-lg p-3">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Ruta Más Corta</h5>
              <div className="text-xs text-gray-400 mb-2">
                Secuencia de nodos desde origen hasta destino
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                {result.camino_labels?.map((label, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <span className="px-2 py-1 bg-blue-600 text-white rounded font-bold text-xs">
                      {label}
                    </span>
                    {i < (result.camino_labels?.length ?? 0) - 1 && (
                      <span className="text-gray-400 font-bold text-xs">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="bg-gray-900/50 rounded-lg p-3">
            <h5 className="text-sm font-semibold text-gray-300 mb-2">Distancias desde Origen</h5>
            <div className="text-xs text-gray-400 mb-2">
              Distancia mínima a cada nodo de la red
            </div>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {Object.entries(result.distancias).map(([nodo, dist]) => (
                <div key={nodo} className="flex items-center justify-between text-xs bg-gray-800 p-2 rounded">
                  <div className="text-xs text-gray-400 font-semibold">Nodo {nodo}</div>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-lg font-bold ${dist === Infinity ? 'text-red-400' : 'text-green-400'}`}>
                      {dist === Infinity ? '∞' : dist}
                    </span>
                    {dist !== Infinity && <span className="text-xs text-gray-500">Gbps</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isFordFulkersonResult(result) && (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Flujo Máximo</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-green-400">{result.flujo_maximo}</span>
                <span className="text-xs text-gray-500 font-semibold">Gbps</span>
              </div>
            </div>
            <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
              <div className="text-sm text-gray-400 font-semibold">Iteraciones</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-blue-400">{result.num_caminos}</span>
                <span className="text-xs text-gray-500 font-semibold">Rutas</span>
              </div>
            </div>
          </div>

          {result.caminos && result.caminos.length > 0 && (
            <div className="bg-gray-900/50 rounded-lg p-3">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Rutas Encontradas</h5>
              <div className="text-xs text-gray-400 mb-2">
                Caminos por los que se envió flujo (iteraciones del algoritmo)
              </div>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {result.caminos.map((camino, i) => (
                  <div key={i} className="flex items-center justify-between bg-gray-800 p-2 rounded">
                    <span className="text-xs text-gray-400 font-semibold">Ruta {i + 1}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-green-400">{camino.capacidad}</span>
                      <span className="text-xs text-gray-500">Gbps</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.red_residual && Object.keys(result.red_residual).length > 0 && (
            <div className="bg-gray-900/50 rounded-lg p-3">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Red Residual</h5>
              <div className="text-xs text-gray-400 mb-2">
                Capacidades restantes después de encontrar el flujo máximo
              </div>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {Object.entries(result.red_residual).map(([source, targets]) => (
                  Object.entries(targets).map(([target, capacity]) => (
                    <div key={`${source}-${target}`} className="flex items-center justify-between bg-gray-800 p-2 rounded text-xs">
                      <div className="flex items-center gap-1">
                        <span className="text-blue-300 font-semibold">{source}</span>
                        <span className="text-gray-500">→</span>
                        <span className="text-green-300 font-semibold">{target}</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-yellow-400">{capacity}</span>
                        <span className="text-xs text-gray-500">Gbps</span>
                      </div>
                    </div>
                  ))
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {result.pasos && result.pasos.length > 0 && (
        <details className="mt-4 bg-gray-900/50 rounded-lg border border-gray-700">
          <summary className="cursor-pointer p-4 text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all">
            📝 Ver pasos detallados del algoritmo ({result.pasos.length} pasos)
          </summary>
          <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
            {result.pasos.map((paso, i) => (
              <div key={i} className="text-sm text-gray-300 bg-gray-800 p-3 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
                <span className="text-blue-400 font-semibold mr-2">[{i + 1}]</span>
                {paso}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
