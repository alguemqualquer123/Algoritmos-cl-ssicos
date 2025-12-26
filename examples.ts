import { quickSort } from './sorting/quickSort';
import { mergeSort } from './sorting/mergeSort';
import { heapSort } from './sorting/heapSort';
import { binarySearch, binarySearchRecursive } from './search/binarySearch';
import { dfsRecursive, dfsIterative, dfsSearch } from './search/dfs';
import { bfs, bfsSearch, bfsShortestPath } from './search/bfs';
import { Graph } from './graph/Graph';

console.log('=== ALGORITMOS DE ORDENAÇÃO ===\n');

const unsortedArray = [64, 34, 25, 12, 22, 11, 90, 88, 45, 50];

console.log('Array original:', unsortedArray);
console.log('Quick Sort:', quickSort(unsortedArray));
console.log('Merge Sort:', mergeSort(unsortedArray));
console.log('Heap Sort:', heapSort(unsortedArray));

console.log('\n=== BINARY SEARCH ===\n');

const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

console.log('Array ordenado:', sortedArray);
console.log('Buscar 7 (iterativo):', binarySearch(sortedArray, 7));
console.log('Buscar 7 (recursivo):', binarySearchRecursive(sortedArray, 7));
console.log('Buscar 20 (não existe):', binarySearch(sortedArray, 20));

console.log('\n=== DEPTH-FIRST SEARCH (DFS) ===\n');

const graph1 = new Graph();
graph1.addEdge(1, 2);
graph1.addEdge(1, 3);
graph1.addEdge(2, 4);
graph1.addEdge(2, 5);
graph1.addEdge(3, 6);
graph1.addEdge(3, 7);

console.log('Grafo: 1->{2,3}, 2->{4,5}, 3->{6,7}');
console.log('DFS Recursivo partindo de 1:', dfsRecursive(graph1, 1));
console.log('DFS Iterativo partindo de 1:', dfsIterative(graph1, 1));
console.log('Buscar vértice 7 a partir de 1:', dfsSearch(graph1, 1, 7));
console.log('Buscar vértice 10 a partir de 1:', dfsSearch(graph1, 1, 10));

console.log('\n=== BREADTH-FIRST SEARCH (BFS) ===\n');

const graph2 = new Graph();
graph2.addEdge(1, 2);
graph2.addEdge(1, 3);
graph2.addEdge(2, 4);
graph2.addEdge(2, 5);
graph2.addEdge(3, 6);
graph2.addEdge(3, 7);
graph2.addEdge(4, 8);

console.log('Grafo: 1->{2,3}, 2->{4,5}, 3->{6,7}, 4->{8}');
console.log('BFS partindo de 1:', bfs(graph2, 1));
console.log('Buscar vértice 8 a partir de 1:', bfsSearch(graph2, 1, 8));
console.log('Caminho mais curto de 1 para 8:', bfsShortestPath(graph2, 1, 8));
console.log('Caminho mais curto de 1 para 7:', bfsShortestPath(graph2, 1, 7));
