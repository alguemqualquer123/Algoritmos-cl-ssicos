import { Graph } from '../graph/Graph';

export function dfsRecursive(graph: Graph, start: number): number[] {
  const visited = new Set<number>();
  const result: number[] = [];

  function dfsHelper(vertex: number): void {
    if (visited.has(vertex)) {
      return;
    }

    visited.add(vertex);
    result.push(vertex);

    const neighbors = graph.getNeighbors(vertex);
    for (const neighbor of neighbors) {
      dfsHelper(neighbor);
    }
  }

  if (graph.hasVertex(start)) {
    dfsHelper(start);
  }

  return result;
}

export function dfsIterative(graph: Graph, start: number): number[] {
  const visited = new Set<number>();
  const result: number[] = [];
  const stack: number[] = [start];

  if (!graph.hasVertex(start)) {
    return result;
  }

  while (stack.length > 0) {
    const vertex = stack.pop()!;

    if (visited.has(vertex)) {
      continue;
    }

    visited.add(vertex);
    result.push(vertex);

    const neighbors = graph.getNeighbors(vertex);
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) {
        stack.push(neighbors[i]);
      }
    }
  }

  return result;
}

export function dfsSearch(graph: Graph, start: number, target: number): boolean {
  const visited = new Set<number>();

  function dfsHelper(vertex: number): boolean {
    if (vertex === target) {
      return true;
    }

    if (visited.has(vertex)) {
      return false;
    }

    visited.add(vertex);

    const neighbors = graph.getNeighbors(vertex);
    for (const neighbor of neighbors) {
      if (dfsHelper(neighbor)) {
        return true;
      }
    }

    return false;
  }

  if (!graph.hasVertex(start)) {
    return false;
  }

  return dfsHelper(start);
}
