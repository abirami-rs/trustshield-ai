"""Quantum API – quantum risk dashboard, vulnerabilities, and timeline."""

from fastapi import APIRouter

from app.services.quantum_monitor import QuantumMonitor

router = APIRouter(prefix="/api/quantum", tags=["Quantum Security"])

quantum_monitor = QuantumMonitor()


@router.get("/dashboard")
def get_quantum_dashboard():
    return quantum_monitor.get_dashboard_metrics()


@router.get("/vulnerabilities")
def get_vulnerabilities():
    return quantum_monitor.get_vulnerabilities()


@router.get("/timeline")
def get_timeline():
    return quantum_monitor.get_threat_timeline()


@router.get("/recommendations")
def get_recommendations():
    return quantum_monitor.get_recommendations()
