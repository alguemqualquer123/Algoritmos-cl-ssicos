# Algoritmos Clássicos

Implementação de algoritmos fundamentais de ordenação e busca em TypeScript, com foco em clareza, performance e uso educacional/profissional.

## 📋 Índice

- [Algoritmos de Ordenação](#algoritmos-de-ordenação)
  - [Quick Sort](#quick-sort)
  - [Merge Sort](#merge-sort)
  - [Heap Sort](#heap-sort)
- [Algoritmos de Busca](#algoritmos-de-busca)
  - [Binary Search](#binary-search)
  - [Depth-First Search (DFS)](#depth-first-search-dfs)
  - [Breadth-First Search (BFS)](#breadth-first-search-bfs)
- [Tabela Comparativa de Complexidade](#tabela-comparativa-de-complexidade)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Usar](#como-usar)

---

## Algoritmos de Ordenação

### Quick Sort

**O que é:**  
Quick Sort é um algoritmo de ordenação eficiente baseado no paradigma dividir e conquistar. Seleciona um elemento como pivô e particiona o array em torno dele, colocando elementos menores à esquerda e maiores à direita.

**Quando utilizar:**
- Quando se busca performance média excelente (O(n log n))
- Para grandes volumes de dados em memória
- Quando o espaço adicional é limitado (in-place)
- Em cenários onde o pior caso (O(n²)) é improvável ou pode ser mitigado com escolha aleatória de pivô

**Quando evitar:**
- Dados já ordenados ou quase ordenados (sem otimizações)
- Quando o pior caso O(n²) é inaceitável
- Estruturas de dados instáveis (não preserva ordem relativa)

**Complexidade:**
- **Tempo (médio):** O(n log n)
- **Tempo (pior caso):** O(n²)
- **Espaço:** O(log n) - pilha de recursão

---

### Merge Sort

**O que é:**  
Merge Sort é um algoritmo estável de ordenação que divide recursivamente o array em metades até obter subarrays de um elemento, depois os combina (merge) de forma ordenada.

**Quando utilizar:**
- Quando se necessita de algoritmo estável (preserva ordem relativa)
- Para ordenar dados em armazenamento externo (ordenação externa)
- Quando a complexidade O(n log n) no pior caso é obrigatória
- Em listas ligadas (mais eficiente que Quick Sort)

**Quando evitar:**
- Quando o espaço adicional O(n) é uma restrição crítica
- Para arrays pequenos (overhead de recursão)

**Complexidade:**
- **Tempo (todos os casos):** O(n log n)
- **Espaço:** O(n) - arrays temporários

---

### Heap Sort

**O que é:**  
Heap Sort utiliza uma estrutura de heap (árvore binária especial) para ordenar elementos. Primeiro constrói um max-heap, depois extrai repetidamente o maior elemento para o final do array.

**Quando utilizar:**
- Quando o espaço adicional é limitado (in-place)
- Quando se precisa de complexidade garantida O(n log n)
- Para implementar filas de prioridade
- Quando a estabilidade não é requisito

**Quando evitar:**
- Quando se necessita de algoritmo estável
- Para arrays pequenos (overhead da estrutura heap)
- Quando cache performance é crítica (acesso não-sequencial)

**Complexidade:**
- **Tempo (todos os casos):** O(n log n)
- **Espaço:** O(1) - in-place

---

## Algoritmos de Busca

### Binary Search

**O que é:**  
Binary Search (Busca Binária) é um algoritmo eficiente para encontrar um elemento em um array **ordenado**. Divide repetidamente o espaço de busca pela metade, comparando o elemento do meio com o alvo.

**Quando utilizar:**
- Array está ordenado
- Busca frequente em dados estáticos
- Quando a complexidade O(log n) é necessária
- Listas grandes onde busca linear seria ineficiente

**Quando evitar:**
- Array não está ordenado (custo de ordenação pode não compensar)
- Arrays muito pequenos (busca linear é suficiente)
- Inserções e remoções frequentes (dificulta manter ordenação)

**Complexidade:**
- **Tempo (médio e pior caso):** O(log n)
- **Espaço (iterativo):** O(1)
- **Espaço (recursivo):** O(log n) - pilha de recursão

**Retorno:**  
Retorna o índice do elemento encontrado ou -1 se não existir.

---

### Depth-First Search (DFS)

**O que é:**  
DFS (Busca em Profundidade) é um algoritmo de travessia de grafos que explora o máximo possível em profundidade antes de retroceder. Utiliza uma pilha (implícita com recursão ou explícita).

**Quando utilizar:**
- Encontrar componentes conexos
- Detecção de ciclos em grafos
- Ordenação topológica
- Resolver problemas de caminho (labirintos, puzzles)
- Quando a solução está longe da raiz

**Quando evitar:**
- Busca do caminho mais curto (usar BFS)
- Grafos muito profundos com pilha de recursão limitada
- Quando todas as soluções em um nível precisam ser exploradas primeiro

**Complexidade:**
- **Tempo:** O(V + E) - V vértices, E arestas
- **Espaço (recursivo):** O(V) - pilha de recursão
- **Espaço (iterativo):** O(V) - pilha explícita

**Implementações disponíveis:**
- `dfsRecursive`: Versão recursiva para travessia completa
- `dfsIterative`: Versão iterativa usando pilha explícita
- `dfsSearch`: Busca por vértice específico

---

### Breadth-First Search (BFS)

**O que é:**  
BFS (Busca em Largura) é um algoritmo de travessia de grafos que explora todos os vizinhos de um nível antes de avançar para o próximo. Utiliza uma fila (queue).

**Quando utilizar:**
- Encontrar o caminho mais curto em grafos não-ponderados
- Busca de nível por nível (árvores)
- Encontrar todos os nós a uma determinada distância
- Quando a solução está próxima da raiz

**Quando evitar:**
- Grafos muito amplos (consumo excessivo de memória)
- Quando não importa a distância mínima
- Grafos com muitos ramos (DFS pode ser mais eficiente)

**Complexidade:**
- **Tempo:** O(V + E) - V vértices, E arestas
- **Espaço:** O(V) - fila e conjunto de visitados

**Implementações disponíveis:**
- `bfs`: Travessia completa retornando ordem de visita
- `bfsSearch`: Verifica se um vértice é alcançável
- `bfsShortestPath`: Encontra o caminho mais curto entre dois vértices

---

## Tabela Comparativa de Complexidade

### Algoritmos de Ordenação

| Algoritmo   | Melhor Caso | Caso Médio | Pior Caso | Espaço  | Estável | In-Place |
|-------------|-------------|------------|-----------|---------|---------|----------|
| Quick Sort  | O(n log n)  | O(n log n) | O(n²)     | O(log n)| Não     | Sim      |
| Merge Sort  | O(n log n)  | O(n log n) | O(n log n)| O(n)    | Sim     | Não      |
| Heap Sort   | O(n log n)  | O(n log n) | O(n log n)| O(1)    | Não     | Sim      |

### Algoritmos de Busca

| Algoritmo      | Tempo       | Espaço  | Requisito           | Uso Principal              |
|----------------|-------------|---------|---------------------|----------------------------|
| Binary Search  | O(log n)    | O(1)*   | Array ordenado      | Busca em arrays ordenados  |
| DFS            | O(V + E)    | O(V)    | Grafo               | Exploração profunda        |
| BFS            | O(V + E)    | O(V)    | Grafo               | Caminho mais curto         |

*O(log n) para versão recursiva devido à pilha de recursão.

---

## Estrutura do Projeto

```
.
├── sorting/
│   ├── quickSort.ts
│   ├── mergeSort.ts
│   └── heapSort.ts
├── search/
│   ├── binarySearch.ts
│   ├── dfs.ts
│   └── bfs.ts
├── graph/
│   └── Graph.ts
└── README.md
```

**Organização:**
- `sorting/`: Algoritmos de ordenação
- `search/`: Algoritmos de busca em arrays e grafos
- `graph/`: Estrutura de dados para representação de grafos

---

## Como Usar

### Ordenação

```typescript
import { quickSort } from './sorting/quickSort';
import { mergeSort } from './sorting/mergeSort';
import { heapSort } from './sorting/heapSort';

const arr = [64, 34, 25, 12, 22, 11, 90];

const sorted1 = quickSort(arr);
const sorted2 = mergeSort(arr);
const sorted3 = heapSort(arr);

console.log(sorted1); // [11, 12, 22, 25, 34, 64, 90]
```

### Binary Search

```typescript
import { binarySearch, binarySearchRecursive } from './search/binarySearch';

const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15];

const index1 = binarySearch(sortedArr, 7);
const index2 = binarySearchRecursive(sortedArr, 7);

console.log(index1); // 3
console.log(index2); // 3
```

### DFS e BFS

```typescript
import { Graph } from './graph/Graph';
import { dfsRecursive, dfsIterative, dfsSearch } from './search/dfs';
import { bfs, bfsSearch, bfsShortestPath } from './search/bfs';

const graph = new Graph();

graph.addEdge(1, 2);
graph.addEdge(1, 3);
graph.addEdge(2, 4);
graph.addEdge(2, 5);
graph.addEdge(3, 6);

const dfsResult = dfsRecursive(graph, 1);
console.log(dfsResult); // [1, 2, 4, 5, 3, 6]

const bfsResult = bfs(graph, 1);
console.log(bfsResult); // [1, 2, 3, 4, 5, 6]

const path = bfsShortestPath(graph, 1, 6);
console.log(path); // [1, 3, 6]

const exists = dfsSearch(graph, 1, 5);
console.log(exists); // true
```

---

## Características Técnicas

- **Linguagem:** TypeScript com tipagem estrita
- **Paradigma:** Funcional e procedural
- **Dependências:** Nenhuma (implementações puras)
- **Código:** Limpo, sem comentários, focado em legibilidade
- **Modularidade:** Cada algoritmo em arquivo separado
- **Reutilização:** Funções exportáveis e compostas

---

## Casos de Uso

**Entrevistas Técnicas:**
- Demonstração de conhecimento de algoritmos fundamentais
- Análise de complexidade
- Trade-offs entre tempo e espaço

**Projetos Profissionais:**
- Ordenação customizada de dados
- Implementação de sistemas de busca
- Algoritmos de grafos para redes, rotas e dependências

**Estudo:**
- Compreensão de paradigmas algorítmicos
- Comparação de performance
- Base para algoritmos mais avançados
