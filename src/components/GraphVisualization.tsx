import { useEffect, useRef } from "react";
import * as d3 from "d3";

interface GraphNode {
  id: number;
  label?: string;
  value?: number;
  valor?: number;
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

interface GraphLink {
  source: number | GraphNode;
  target: number | GraphNode;
  weight: number;
}

interface GraphData {
  nodes?: GraphNode[];
  nodos?: GraphNode[];
  edges?: GraphLink[];
  enlaces?: GraphLink[];
}

interface GraphVisualizationProps {
  data: GraphData | null;
  width?: number;
  height?: number;
  backgroundImage?: string;
}

export default function GraphVisualization({
  data,
  width = 900,
  height = 600,
  backgroundImage,
}: GraphVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data) return;

    const nodes = data.nodes || data.nodos || [];
    const links = data.edges || data.enlaces || [];

    if (nodes.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    if (backgroundImage) {
      const bgWidth = width * 1.5;
      const bgHeight = height * 1.5;
      const offsetX = (width - bgWidth) / 2;
      const offsetY = (height - bgHeight) / 2;
      
      svg
        .append("image")
        .attr("href", backgroundImage)
        .attr("x", offsetX)
        .attr("y", offsetY)
        .attr("width", bgWidth)
        .attr("height", bgHeight)
        .attr("opacity", 0.2)
        .attr("preserveAspectRatio", "xMidYMid meet");
    }

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 60;

    const nodesWithPositions = nodes.map((node, index) => {
      if (typeof node.x === "number" && typeof node.y === "number") {
        return { ...node };
      }
      return {
        ...node,
        x:
          centerX +
          radius * Math.cos((2 * Math.PI * index) / nodes.length - Math.PI / 2),
        y:
          centerY +
          radius * Math.sin((2 * Math.PI * index) / nodes.length - Math.PI / 2),
      };
    });

    const nodeById = new Map(nodesWithPositions.map((n) => [n.id, n]));

    const linksWithNodes = links.map((link) => ({
      ...link,
      source: nodeById.get(
        typeof link.source === "object"
          ? (link.source as GraphNode).id
          : link.source
      ),
      target: nodeById.get(
        typeof link.target === "object"
          ? (link.target as GraphNode).id
          : link.target
      ),
    }));

    const linkElements = svg
      .append("g")
      .selectAll("line")
      .data(linksWithNodes)
      .join("line")
      .attr("x1", (d: any) => d.source.x)
      .attr("y1", (d: any) => d.source.y)
      .attr("x2", (d: any) => d.target.x)
      .attr("y2", (d: any) => d.target.y)
      .attr("stroke", "#999")
      .attr("stroke-width", (d: any) => Math.max(1, 5 - d.weight / 5))
      .attr("stroke-opacity", 0.6);

    const linkLabels = svg
      .append("g")
      .selectAll("text")
      .data(linksWithNodes)
      .join("text")
      .attr("x", (d: any) => (d.source.x + d.target.x) / 2)
      .attr("y", (d: any) => (d.source.y + d.target.y) / 2)
      .attr("text-anchor", "middle")
      .attr("dy", -5)
      .attr("font-size", "10px")
      .attr("fill", "#fbbf24")
      .attr("font-weight", "bold")
      .text((d: any) => d.weight)
      .style("pointer-events", "none");

    const nodeElements = svg
      .append("g")
      .selectAll("circle")
      .data(nodesWithPositions)
      .join("circle")
      .attr("cx", (d: any) => d.x)
      .attr("cy", (d: any) => d.y)
      .attr("r", (d: any) => {
        const val = d.value || d.valor || 20;
        return 15 + val / 3;
      })
      .attr("fill", "#4CAF50")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .style("cursor", "default");

    const labelElements = svg
      .append("g")
      .selectAll("text")
      .data(nodesWithPositions)
      .join("text")
      .attr("x", (d: any) => d.x)
      .attr("y", (d: any) => d.y)
      .text((d: any) => d.label || d.valor || d.value || d.id)
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .attr("fill", "#fff")
      .attr("text-anchor", "middle")
      .attr("dy", 5)
      .style("pointer-events", "none");
  }, [data, width, height, backgroundImage]);

  return (
    <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
      <svg
        ref={svgRef}
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
      ></svg>
    </div>
  );
}
