import json
from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Boolean,
    DateTime,
    Text,
    JSON,
)
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=utcnow)


class Threat(Base):
    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    description = Column(Text, nullable=False)
    severity = Column(String(20), nullable=False)  # critical, high, medium, low
    category = Column(String(100), nullable=False)
    source_ip = Column(String(50))
    target = Column(String(255))
    status = Column(String(20), default="active")  # active, mitigated, investigating
    ai_confidence = Column(Float, default=0.0)
    ai_explanation = Column(Text)
    indicators = Column(JSON, default=list)
    created_at = Column(DateTime, default=utcnow)


class FraudCase(Base):
    __tablename__ = "fraud_cases"

    id = Column(Integer, primary_key=True, index=True)
    case_number = Column(String(50), unique=True, nullable=False)
    victim_name = Column(String(255), nullable=False)
    fraud_type = Column(String(50), nullable=False)
    amount = Column(Float, default=0.0)
    status = Column(String(20), default="detected")  # detected, investigating, confirmed, prevented
    risk_score = Column(Float, default=0.0)
    ai_analysis = Column(JSON, default=dict)
    ai_explanation = Column(Text)
    channel = Column(String(50))
    phone_number = Column(String(20))
    created_at = Column(DateTime, default=utcnow)


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String(50), unique=True, nullable=False)
    account_holder = Column(String(255), nullable=False)
    amount = Column(Float, nullable=False)
    type = Column(String(10), nullable=False)  # credit, debit
    channel = Column(String(20), nullable=False)  # UPI, NEFT, IMPS, card, ATM
    merchant = Column(String(255))
    upi_id = Column(String(100))
    status = Column(String(20), default="completed")  # completed, pending, flagged, blocked
    risk_score = Column(Float, default=0.0)
    is_fraudulent = Column(Boolean, default=False)
    timestamp = Column(DateTime, default=utcnow)


class ScanResult(Base):
    __tablename__ = "scan_results"

    id = Column(Integer, primary_key=True, index=True)
    scan_type = Column(String(10), nullable=False)  # qr, url, upi
    input_value = Column(Text, nullable=False)
    risk_score = Column(Float, default=0.0)
    is_malicious = Column(Boolean, default=False)
    threats_found = Column(JSON, default=list)
    details = Column(JSON, default=dict)
    scanned_at = Column(DateTime, default=utcnow)


class GraphNode(Base):
    __tablename__ = "graph_nodes"

    id = Column(Integer, primary_key=True, index=True)
    node_id = Column(String(100), unique=True, nullable=False, index=True)
    node_type = Column(String(20), nullable=False)  # phone, upi, device, bank_account, victim, suspect
    label = Column(String(255), nullable=False)
    risk_score = Column(Float, default=0.0)
    metadata_json = Column(JSON, default=dict)


class GraphEdge(Base):
    __tablename__ = "graph_edges"

    id = Column(Integer, primary_key=True, index=True)
    source_node_id = Column(String(100), nullable=False, index=True)
    target_node_id = Column(String(100), nullable=False, index=True)
    edge_type = Column(String(30), nullable=False)  # called, transacted, shared_device, linked_account, reported_by
    weight = Column(Float, default=1.0)
    metadata_json = Column(JSON, default=dict)


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False)
    message = Column(Text, nullable=False)
    severity = Column(String(20), nullable=False)
    alert_type = Column(String(20), nullable=False)  # threat, fraud, family, emergency, system
    is_read = Column(Boolean, default=False)
    target_user = Column(String(255))
    created_at = Column(DateTime, default=utcnow)


class QuantumMetric(Base):
    __tablename__ = "quantum_metrics"

    id = Column(Integer, primary_key=True, index=True)
    system_name = Column(String(255), nullable=False)
    algorithm = Column(String(50), nullable=False)
    key_size = Column(Integer, nullable=False)
    quantum_vulnerability_score = Column(Float, default=0.0)
    migration_status = Column(String(20), default="not_started")  # not_started, planned, in_progress, completed
    estimated_threat_date = Column(String(10))  # year like "2030"
    recommendation = Column(Text)
    category = Column(String(50))


class ThreatIntel(Base):
    __tablename__ = "threat_intel"

    id = Column(Integer, primary_key=True, index=True)
    indicator_type = Column(String(20), nullable=False)  # ip, domain, hash, email, phone
    indicator_value = Column(String(500), nullable=False, index=True)
    threat_type = Column(String(50), nullable=False)
    confidence = Column(Float, default=0.0)
    source = Column(String(100))
    first_seen = Column(DateTime)
    last_seen = Column(DateTime)
    description = Column(Text)
    tags = Column(JSON, default=list)


class SimulationResult(Base):
    __tablename__ = "simulation_results"

    id = Column(Integer, primary_key=True, index=True)
    scenario_name = Column(String(255), nullable=False)
    scenario_type = Column(String(50), nullable=False)
    steps = Column(JSON, default=list)
    detection_point = Column(Integer, default=0)
    risk_scores = Column(JSON, default=dict)
    outcome = Column(Text)
    ai_explanation = Column(Text)
    duration_seconds = Column(Float, default=0.0)
    created_at = Column(DateTime, default=utcnow)
