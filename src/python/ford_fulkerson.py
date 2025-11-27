import json
from collections import deque

def flujo_maximo(grafo, fuente_id=0, destino_id=None):
    nodes = grafo.get('nodes', [])
    edges = grafo.get('edges', [])
    
    n = len(nodes)
    if n < 2:
        return {'flujo_maximo': 0, 'caminos': [], 'pasos': []}
    
    if destino_id is None:
        destino_id = nodes[-1]['id']
    
    # Construir grafo residual
    residual = {}
    for node in nodes:
        residual[node['id']] = {}
        for node2 in nodes:
            residual[node['id']][node2['id']] = 0
    
    for edge in edges:
        source = edge['source']
        target = edge['target']
        capacity = edge.get('weight', 1)
        residual[source][target] += capacity
    
    # DFS para encontrar camino aumentante
    def dfs(source, sink, visitado, camino):
        if source == sink:
            return camino
        
        visitado.add(source)
        
        for vecino in residual[source]:
            if vecino not in visitado and residual[source][vecino] > 0:
                resultado = dfs(vecino, sink, visitado, camino + [(source, vecino)])
                if resultado is not None:
                    return resultado
        
        return None
    
    flujo = 0
    caminos = []
    pasos = []
    iteracion = 0
    
    # Buscar caminos aumentantes mientras existan
    while True:
        visitado = set()
        camino = dfs(fuente_id, destino_id, visitado, [])
        
        if camino is None:
            break
        
        iteracion += 1
        
        # Encontrar capacidad mínima del camino
        capacidad_camino = float('inf')
        for u, v in camino:
            capacidad_camino = min(capacidad_camino, residual[u][v])
        
        # Actualizar grafo residual
        for u, v in camino:
            residual[u][v] -= capacidad_camino
            residual[v][u] += capacidad_camino
        
        flujo += capacidad_camino
        
        camino_str = ' → '.join([next(n.get('label') for n in nodes if n['id'] == u) for u, _ in camino] + 
                                 [next(n.get('label') for n in nodes if n['id'] == destino_id)])
        caminos.append({
            'camino': camino,
            'capacidad': capacidad_camino
        })
        pasos.append(f"Iteración {iteracion}: Camino {camino_str} con capacidad {capacidad_camino}")
    
    pasos.append(f"Flujo máximo: {flujo}")
    
    # Convertir la red residual a formato serializable
    red_residual = {}
    for source in residual:
        red_residual[str(source)] = {}
        for target in residual[source]:
            if residual[source][target] > 0:
                red_residual[str(source)][str(target)] = residual[source][target]
    
    return {
        'flujo_maximo': flujo,
        'caminos': caminos,
        'pasos': pasos,
        'num_caminos': len(caminos),
        'red_residual': red_residual
    }

if 'grafo_data' in globals():
    fuente = origen_id if 'origen_id' in globals() else 0
    destino = destino_id if 'destino_id' in globals() else None
    resultado = flujo_maximo(grafo_data, fuente, destino)
    print(json.dumps(resultado, indent=2))
