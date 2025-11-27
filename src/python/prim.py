import json

def arbol_expansion_minima(grafo):
    nodes = grafo.get('nodes', [])
    edges = grafo.get('edges', [])
    
    n = len(nodes)
    if n == 0:
        return {'arbol': [], 'costo_total': 0, 'pasos': []}
    
    visitado = [False] * n
    arbol = []
    costo_total = 0
    pasos = []
    
    visitado[0] = True
    pasos.append(f"Iniciando desde nodo {nodes[0].get('label', 0)}")
    
    # Buscar n-1 aristas para formar el árbol
    for i in range(n - 1):
        menor_costo = float('inf')
        u = -1
        v = -1
        
        # Buscar arista de menor costo que conecte visitado con no visitado
        for j in range(n):
            if visitado[j]:
                for edge in edges:
                    source = edge['source']
                    target = edge['target']
                    weight = edge.get('weight', 1)
                    
                    if source == nodes[j]['id'] and not visitado[nodes.index(next(node for node in nodes if node['id'] == target))]:
                        if weight < menor_costo:
                            menor_costo = weight
                            u = j
                            v = nodes.index(next(node for node in nodes if node['id'] == target))
                    elif target == nodes[j]['id'] and not visitado[nodes.index(next(node for node in nodes if node['id'] == source))]:
                        if weight < menor_costo:
                            menor_costo = weight
                            u = j
                            v = nodes.index(next(node for node in nodes if node['id'] == source))
        
        # Agregar arista al árbol
        if u != -1 and v != -1:
            arbol.append({
                'source': nodes[u]['id'],
                'target': nodes[v]['id'],
                'weight': menor_costo
            })
            costo_total += menor_costo
            visitado[v] = True
            pasos.append(f"Paso {i+1}: Agregar arista {nodes[u].get('label')} → {nodes[v].get('label')} (peso: {menor_costo})")
    
    return {
        'arbol': arbol,
        'costo_total': costo_total,
        'pasos': pasos,
        'num_aristas': len(arbol)
    }

if 'grafo_data' in globals():
    resultado = arbol_expansion_minima(grafo_data)
    print(json.dumps(resultado, indent=2))
