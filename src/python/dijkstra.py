import json

def dijkstra(grafo, origen_id=0, destino_id=None):
    nodes = grafo.get('nodes', [])
    edges = grafo.get('edges', [])
    
    n = len(nodes)
    if n == 0:
        return {'distancias': {}, 'camino': [], 'pasos': []}
    
    distancia = {node['id']: float('inf') for node in nodes}
    visitado = {node['id']: False for node in nodes}
    predecesor = {node['id']: None for node in nodes}
    distancia[origen_id] = 0
    pasos = []
    
    pasos.append(f"Iniciando desde nodo {next(n.get('label') for n in nodes if n['id'] == origen_id)}")
    
    for _ in range(n):
        # Seleccionar nodo no visitado con menor distancia
        u = None
        menor_dist = float('inf')
        for node in nodes:
            if not visitado[node['id']] and distancia[node['id']] < menor_dist:
                menor_dist = distancia[node['id']]
                u = node['id']
        
        if u is None:
            break
            
        visitado[u] = True
        
        # Actualizar distancias de vecinos
        for edge in edges:
            if edge['source'] == u:
                v = edge['target']
                peso = edge.get('weight', 1)
                
                if not visitado[v] and distancia[u] + peso < distancia[v]:
                    distancia[v] = distancia[u] + peso
                    predecesor[v] = u
                    pasos.append(f"Actualizar {next(n.get('label') for n in nodes if n['id'] == v)}: distancia = {distancia[v]} (desde {next(n.get('label') for n in nodes if n['id'] == u)})")
    
    resultado = {
        'distancias': distancia,
        'pasos': pasos
    }
    
    # Reconstruir camino si se especificó destino
    if destino_id is not None:
        camino = []
        actual = destino_id
        
        while actual is not None:
            camino.insert(0, actual)
            actual = predecesor[actual]
        
        if len(camino) > 0 and camino[0] == origen_id:
            camino_labels = [next(n.get('label') for n in nodes if n['id'] == nodo_id) for nodo_id in camino]
            resultado['camino'] = camino
            resultado['camino_labels'] = camino_labels
            resultado['distancia_total'] = distancia[destino_id]
            pasos.append(f"Camino más corto: {' → '.join(camino_labels)} (distancia: {distancia[destino_id]})")
        else:
            resultado['camino'] = []
    
    return resultado

if 'grafo_data' in globals():
    origen = origen_id if 'origen_id' in globals() else 0
    destino = destino_id if 'destino_id' in globals() else None
    resultado = dijkstra(grafo_data, origen, destino)
    print(json.dumps(resultado, indent=2))
