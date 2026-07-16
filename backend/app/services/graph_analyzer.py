"""
GraphAnalyzer – NetworkX-powered fraud network analysis engine.

Builds a directed graph from stored nodes/edges, computes PageRank,
detects communities (greedy modularity), finds shortest fraud paths,
and formats data for react-force-graph-2d visualisation.
"""

from __future__ import annotations

import math
import random
from typing import Any, Dict, List, Optional, Tuple

import networkx as nx
from networkx.algorithms.community import greedy_modularity_communities
from sqlalchemy.orm import Session

from app.models.models import GraphNode, GraphEdge


class GraphAnalyzer:
    """Fraud network graph analysis powered by NetworkX."""

    def __init__(self):
        self._graph: Optional[nx.Graph] = None
        self._pagerank: Optional[Dict[str, float]] = None

    # ── Graph construction ────────────────────────────────────────────────

    def build_graph_from_db(self, db: Session) -> nx.Graph:
        nodes = db.query(GraphNode).all()
        edges = db.query(GraphEdge).all()
        return self.build_graph(nodes, edges)

    def build_graph(self, nodes, edges) -> nx.Graph:
        G = nx.Graph()
        for n in nodes:
            node_id = n.node_id if hasattr(n, "node_id") else n.get("node_id", "")
            node_type = n.node_type if hasattr(n, "node_type") else n.get("node_type", "")
            label = n.label if hasattr(n, "label") else n.get("label", "")
            risk_score = n.risk_score if hasattr(n, "risk_score") else n.get("risk_score", 0)
            meta = n.metadata_json if hasattr(n, "metadata_json") else n.get("metadata_json", {})
            G.add_node(
                node_id,
                node_type=node_type,
                label=label,
                risk_score=risk_score,
                metadata=meta or {},
            )
        for e in edges:
            src = e.source_node_id if hasattr(e, "source_node_id") else e.get("source_node_id", "")
            tgt = e.target_node_id if hasattr(e, "target_node_id") else e.get("target_node_id", "")
            etype = e.edge_type if hasattr(e, "edge_type") else e.get("edge_type", "")
            weight = e.weight if hasattr(e, "weight") else e.get("weight", 1.0)
            meta = e.metadata_json if hasattr(e, "metadata_json") else e.get("metadata_json", {})
            G.add_edge(src, tgt, edge_type=etype, weight=weight, metadata=meta or {})
        self._graph = G
        self._pagerank = None
        return G

    # ── PageRank ──────────────────────────────────────────────────────────

    def get_pagerank(self) -> Dict[str, float]:
        if self._graph is None:
            return {}
        if self._pagerank is None:
            try:
                self._pagerank = nx.pagerank(self._graph, weight="weight")
            except Exception:
                self._pagerank = {n: 1.0 / max(len(self._graph), 1) for n in self._graph.nodes}
        return {k: round(v, 6) for k, v in self._pagerank.items()}

    # ── Community Detection ──────────────────────────────────────────────

    def detect_communities(self) -> List[List[str]]:
        if self._graph is None or len(self._graph) == 0:
            return []
        try:
            communities = greedy_modularity_communities(self._graph)
            return [sorted(list(c)) for c in communities]
        except Exception:
            return [list(self._graph.nodes)]

    # ── Shortest Fraud Path ──────────────────────────────────────────────

    def find_shortest_fraud_path(self, source: str, target: str) -> List[str]:
        if self._graph is None:
            return []
        try:
            return nx.shortest_path(self._graph, source, target)
        except (nx.NetworkXNoPath, nx.NodeNotFound):
            return []

    # ── Node Risk Score ──────────────────────────────────────────────────

    def get_node_risk_score(self, node_id: str) -> float:
        if self._graph is None or node_id not in self._graph:
            return 0.0
        neighbors = list(self._graph.neighbors(node_id))
        if not neighbors:
            return self._graph.nodes[node_id].get("risk_score", 0.0)

        own_risk = self._graph.nodes[node_id].get("risk_score", 0.0)
        neighbor_risks = [
            self._graph.nodes[n].get("risk_score", 0.0) for n in neighbors
        ]
        avg_neighbor = sum(neighbor_risks) / len(neighbor_risks) if neighbor_risks else 0
        degree_factor = min(len(neighbors) * 3, 30)

        combined = own_risk * 0.5 + avg_neighbor * 0.3 + degree_factor
        return round(min(combined, 100.0), 1)

    # ── Full Graph Data (for frontend) ───────────────────────────────────

    def get_graph_data(self) -> Dict[str, Any]:
        if self._graph is None:
            return {"nodes": [], "edges": [], "communities": []}

        pagerank = self.get_pagerank()
        communities = self.detect_communities()

        # Build community lookup
        node_community: Dict[str, int] = {}
        for idx, comm in enumerate(communities):
            for nid in comm:
                node_community[nid] = idx

        # Color palette for communities
        colors = [
            "#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6",
            "#ec4899", "#06b6d4", "#84cc16", "#f97316", "#6366f1",
            "#14b8a6", "#e11d48", "#0ea5e9", "#a3e635", "#d946ef",
        ]

        # Node type -> shape / size mapping
        type_config = {
            "phone": {"shape": "circle", "size": 8},
            "upi": {"shape": "diamond", "size": 10},
            "device": {"shape": "square", "size": 7},
            "bank_account": {"shape": "triangle", "size": 9},
            "victim": {"shape": "circle", "size": 12},
            "suspect": {"shape": "star", "size": 14},
        }

        nodes_out = []
        for nid, data in self._graph.nodes(data=True):
            ntype = data.get("node_type", "unknown")
            cfg = type_config.get(ntype, {"shape": "circle", "size": 8})
            comm_idx = node_community.get(nid, 0)
            nodes_out.append({
                "id": nid,
                "label": data.get("label", nid),
                "node_type": ntype,
                "risk_score": data.get("risk_score", 0),
                "pagerank": pagerank.get(nid, 0),
                "community": comm_idx,
                "color": colors[comm_idx % len(colors)],
                "size": cfg["size"] + pagerank.get(nid, 0) * 500,
                "shape": cfg["shape"],
                "metadata": data.get("metadata", {}),
            })

        edges_out = []
        for u, v, data in self._graph.edges(data=True):
            edges_out.append({
                "source": u,
                "target": v,
                "edge_type": data.get("edge_type", "unknown"),
                "weight": data.get("weight", 1.0),
                "metadata": data.get("metadata", {}),
            })

        return {
            "nodes": nodes_out,
            "edges": edges_out,
            "communities": communities,
        }

    # ── Node Details ─────────────────────────────────────────────────────

    def get_node_details(self, node_id: str) -> Dict[str, Any]:
        if self._graph is None or node_id not in self._graph:
            return {"error": "Node not found"}

        data = self._graph.nodes[node_id]
        neighbors = list(self._graph.neighbors(node_id))
        risk = self.get_node_risk_score(node_id)
        pagerank = self.get_pagerank()

        connections = []
        for n in neighbors:
            edge_data = self._graph.edges[node_id, n]
            connections.append({
                "node_id": n,
                "label": self._graph.nodes[n].get("label", n),
                "node_type": self._graph.nodes[n].get("node_type", "unknown"),
                "edge_type": edge_data.get("edge_type", "unknown"),
                "weight": edge_data.get("weight", 1.0),
                "risk_score": self._graph.nodes[n].get("risk_score", 0),
            })

        connections.sort(key=lambda x: x["risk_score"], reverse=True)

        high_risk_connections = sum(1 for c in connections if c["risk_score"] > 60)

        analysis = (
            f"Node '{data.get('label', node_id)}' (type: {data.get('node_type', 'unknown')}) "
            f"has a computed risk score of {risk}/100 based on its own risk profile and network proximity to "
            f"known fraud entities. It has {len(connections)} direct connections, of which {high_risk_connections} "
            f"are flagged as high-risk. PageRank centrality is {pagerank.get(node_id, 0):.4f}, "
            f"{'indicating significant importance in the fraud network.' if pagerank.get(node_id, 0) > 0.02 else 'indicating moderate network presence.'}"
        )

        return {
            "node_id": node_id,
            "label": data.get("label", node_id),
            "node_type": data.get("node_type", "unknown"),
            "risk_score": risk,
            "pagerank": pagerank.get(node_id, 0),
            "connections": connections,
            "total_connections": len(connections),
            "high_risk_connections": high_risk_connections,
            "metadata": data.get("metadata", {}),
            "analysis": analysis,
        }
