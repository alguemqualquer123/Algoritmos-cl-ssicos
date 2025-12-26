export class Graph {
  private adjacencyList: Map<number, number[]>;

  constructor() {
    this.adjacencyList = new Map();
  }

  addVertex(vertex: number): void {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  addEdge(vertex1: number, vertex2: number, directed: boolean = false): void {
    this.addVertex(vertex1);
    this.addVertex(vertex2);

    this.adjacencyList.get(vertex1)!.push(vertex2);

    if (!directed) {
      this.adjacencyList.get(vertex2)!.push(vertex1);
    }
  }

  getNeighbors(vertex: number): number[] {
    return this.adjacencyList.get(vertex) || [];
  }

  getVertices(): number[] {
    return Array.from(this.adjacencyList.keys());
  }

  hasVertex(vertex: number): boolean {
    return this.adjacencyList.has(vertex);
  }
}
