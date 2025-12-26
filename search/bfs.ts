import { Graph } from '../graph/Graph';

export function bfs(graph: Graph, start: number): number[] {
  const visited = new Set<number>();
  const result: number[] = [];
  const queue: number[] = [start];

  if (!graph.hasVertex(start)) {
    return result;
  }

  visited.add(start);

  while (queue.length > 0) {
    const vertex = queue.shift()!;
    result.push(vertex);

    const neighbors = graph.getNeighbors(vertex);
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

export function bfsSearch(graph: Graph, start: number, target: number): boolean {
  const visited = new Set<number>();
  const queue: number[] = [start];

  if (!graph.hasVertex(start)) {
    return false;
  }

  visited.add(start);

  while (queue.length > 0) {
    const vertex = queue.shift()!;

    if (vertex === target) {
      return true;
    }

    const neighbors = graph.getNeighbors(vertex);
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return false;
}

export function bfsShortestPath(graph: Graph, start: number, target: number): number[] {
  const visited = new Set<number>();
  const queue: Array<{ vertex: number; path: number[] }> = [{ vertex: start, path: [start] }];

  if (!graph.hasVertex(start)) {
    return [];
  }

  visited.add(start);

  while (queue.length > 0) {
    const { vertex, path } = queue.shift()!;

    if (vertex === target) {
      return path;
    }

    const neighbors = graph.getNeighbors(vertex);
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push({ vertex: neighbor, path: [...path, neighbor] });
      }
    }
  }

  return [];
}
