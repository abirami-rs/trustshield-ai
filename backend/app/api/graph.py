"""Graph API – fraud network visualization, node details, and path finding."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.graph_analyzer import GraphAnalyzer

router = APIRouter(prefix="/api/graph", tags=["Fraud Network Graph"])

graph_analyzer = GraphAnalyzer()


@router.get("/network")
def get_network(db: Session = Depends(get_db)):
    """Return full graph data formatted for react-force-graph-2d."""
    graph_analyzer.build_graph_from_db(db)
    return graph_analyzer.get_graph_data()


@router.get("/node/{node_id}")
def get_node(node_id: str, db: Session = Depends(get_db)):
    """Return node details, connections, and risk analysis."""
    if graph_analyzer._graph is None:
        graph_analyzer.build_graph_from_db(db)
    details = graph_analyzer.get_node_details(node_id)
    if "error" in details:
        raise HTTPException(status_code=404, detail=details["error"])
    return details


@router.get("/paths")
def find_paths(
    source: str = Query(..., description="Source node ID"),
    target: str = Query(..., description="Target node ID"),
    db: Session = Depends(get_db),
):
    """Find shortest fraud path between two nodes."""
    if graph_analyzer._graph is None:
        graph_analyzer.build_graph_from_db(db)
    path = graph_analyzer.find_shortest_fraud_path(source, target)
    if not path:
        return {
            "path": [],
            "length": 0,
            "found": False,
            "analysis": f"No connection path found between '{source}' and '{target}' in the fraud network.",
        }

    path_details = []
    for nid in path:
        if nid in graph_analyzer._graph:
            data = graph_analyzer._graph.nodes[nid]
            path_details.append({
                "node_id": nid,
                "label": data.get("label", nid),
                "node_type": data.get("node_type", "unknown"),
                "risk_score": data.get("risk_score", 0),
            })

    return {
        "path": path_details,
        "length": len(path) - 1,
        "found": True,
        "analysis": (
            f"Found a {len(path) - 1}-hop connection between '{source}' and '{target}'. "
            f"This path traverses {len(path)} nodes in the fraud network, suggesting a "
            f"{'direct' if len(path) == 2 else 'multi-layered'} relationship between these entities."
        ),
    }


@router.get("/communities")
def get_communities(db: Session = Depends(get_db)):
    """Return detected fraud communities."""
    if graph_analyzer._graph is None:
        graph_analyzer.build_graph_from_db(db)
    communities = graph_analyzer.detect_communities()
    result = []
    for idx, comm in enumerate(communities):
        nodes = []
        total_risk = 0
        for nid in comm:
            if nid in graph_analyzer._graph:
                data = graph_analyzer._graph.nodes[nid]
                total_risk += data.get("risk_score", 0)
                nodes.append({
                    "node_id": nid,
                    "label": data.get("label", nid),
                    "node_type": data.get("node_type", "unknown"),
                    "risk_score": data.get("risk_score", 0),
                })
        avg_risk = total_risk / max(len(comm), 1)
        result.append({
            "community_id": idx,
            "size": len(comm),
            "average_risk": round(avg_risk, 1),
            "risk_level": "critical" if avg_risk > 70 else "high" if avg_risk > 50 else "medium" if avg_risk > 30 else "low",
            "nodes": nodes,
        })
    result.sort(key=lambda x: x["average_risk"], reverse=True)
    return {"communities": result, "total_communities": len(result)}


@router.get("/stats")
def get_graph_stats(db: Session = Depends(get_db)):
    """Return graph statistics."""
    if graph_analyzer._graph is None:
        graph_analyzer.build_graph_from_db(db)
    G = graph_analyzer._graph
    if G is None:
        return {"error": "Graph not initialized"}

    pagerank = graph_analyzer.get_pagerank()
    top_nodes = sorted(pagerank.items(), key=lambda x: x[1], reverse=True)[:10]

    return {
        "total_nodes": G.number_of_nodes(),
        "total_edges": G.number_of_edges(),
        "density": round(float(G.number_of_edges()) / max(G.number_of_nodes() * (G.number_of_nodes() - 1) / 2, 1), 4),
        "connected_components": sum(1 for _ in __import__("networkx").connected_components(G)),
        "average_degree": round(sum(d for _, d in G.degree()) / max(G.number_of_nodes(), 1), 2),
        "top_nodes_by_pagerank": [
            {"node_id": nid, "pagerank": round(pr, 6), "label": G.nodes[nid].get("label", nid)}
            for nid, pr in top_nodes
        ],
    }
