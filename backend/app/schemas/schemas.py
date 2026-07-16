from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# ── Token & Auth ──────────────────────────────────────────────────────────────

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class LoginRequest(BaseModel):
    email: str
    password: str


# ── User ──────────────────────────────────────────────────────────────────────

class UserCreate(BaseModel):
    email: str
    full_name: str
    password: str


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    email: str
    full_name: str
    is_active: bool
    created_at: Optional[datetime] = None


# ── Threat ────────────────────────────────────────────────────────────────────

class ThreatCreate(BaseModel):
    title: str
    description: str
    severity: str
    category: str
    source_ip: Optional[str] = None
    target: Optional[str] = None
    status: str = "active"
    ai_confidence: float = 0.0
    ai_explanation: Optional[str] = None
    indicators: Optional[List[Any]] = []


class ThreatResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    description: str
    severity: str
    category: str
    source_ip: Optional[str] = None
    target: Optional[str] = None
    status: str
    ai_confidence: float
    ai_explanation: Optional[str] = None
    indicators: Optional[List[Any]] = []
    created_at: Optional[datetime] = None


class ThreatListResponse(BaseModel):
    total: int
    threats: List[ThreatResponse]


# ── Fraud Case ────────────────────────────────────────────────────────────────

class FraudCaseCreate(BaseModel):
    case_number: str
    victim_name: str
    fraud_type: str
    amount: float = 0.0
    status: str = "detected"
    risk_score: float = 0.0
    ai_analysis: Optional[Dict[str, Any]] = {}
    ai_explanation: Optional[str] = None
    channel: Optional[str] = None
    phone_number: Optional[str] = None


class FraudCaseResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    case_number: str
    victim_name: str
    fraud_type: str
    amount: float
    status: str
    risk_score: float
    ai_analysis: Optional[Dict[str, Any]] = {}
    ai_explanation: Optional[str] = None
    channel: Optional[str] = None
    phone_number: Optional[str] = None
    created_at: Optional[datetime] = None


class FraudCaseListResponse(BaseModel):
    total: int
    cases: List[FraudCaseResponse]


# ── Transaction ───────────────────────────────────────────────────────────────

class TransactionCreate(BaseModel):
    transaction_id: str
    account_holder: str
    amount: float
    type: str
    channel: str
    merchant: Optional[str] = None
    upi_id: Optional[str] = None
    status: str = "completed"
    risk_score: float = 0.0
    is_fraudulent: bool = False


class TransactionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    transaction_id: str
    account_holder: str
    amount: float
    type: str
    channel: str
    merchant: Optional[str] = None
    upi_id: Optional[str] = None
    status: str
    risk_score: float
    is_fraudulent: bool
    timestamp: Optional[datetime] = None


class TransactionListResponse(BaseModel):
    total: int
    transactions: List[TransactionResponse]


# ── Scan Result ───────────────────────────────────────────────────────────────

class ScanRequest(BaseModel):
    input_value: str
    scan_type: str  # qr, url, upi


class ScanResultResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: Optional[int] = None
    scan_type: str
    input_value: str
    risk_score: float
    is_malicious: bool
    threats_found: Optional[List[Any]] = []
    details: Optional[Dict[str, Any]] = {}
    scanned_at: Optional[datetime] = None


# ── Caller / SMS Verify ──────────────────────────────────────────────────────

class CallerVerifyRequest(BaseModel):
    phone_number: str
    call_duration: Optional[int] = 0
    caller_name: Optional[str] = None


class SMSVerifyRequest(BaseModel):
    sms_content: str
    sender: Optional[str] = None


# ── Conversation Score ────────────────────────────────────────────────────────

class FlaggedPhrase(BaseModel):
    phrase: str
    reason: str
    risk: float


class ConversationScoreRequest(BaseModel):
    text: str
    context: Optional[Dict[str, Any]] = None


class ConversationScoreResponse(BaseModel):
    overall_risk: float
    scam_probability: float
    scam_type: Optional[str] = None
    flagged_phrases: List[FlaggedPhrase] = []
    ai_explanation: str
    urgency_score: float
    manipulation_score: float
    financial_pressure_score: float


# ── Graph ─────────────────────────────────────────────────────────────────────

class GraphNodeSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: Optional[int] = None
    node_id: str
    node_type: str
    label: str
    risk_score: float = 0.0
    metadata_json: Optional[Dict[str, Any]] = {}


class GraphEdgeSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: Optional[int] = None
    source_node_id: str
    target_node_id: str
    edge_type: str
    weight: float = 1.0
    metadata_json: Optional[Dict[str, Any]] = {}


class GraphData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]
    communities: List[List[str]]


# ── Alert ─────────────────────────────────────────────────────────────────────

class AlertCreate(BaseModel):
    title: str
    message: str
    severity: str
    alert_type: str
    target_user: Optional[str] = None


class AlertResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    message: str
    severity: str
    alert_type: str
    is_read: bool
    target_user: Optional[str] = None
    created_at: Optional[datetime] = None


class AlertListResponse(BaseModel):
    total: int
    alerts: List[AlertResponse]


# ── Quantum Metric ────────────────────────────────────────────────────────────

class QuantumMetricResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    system_name: str
    algorithm: str
    key_size: int
    quantum_vulnerability_score: float
    migration_status: str
    estimated_threat_date: Optional[str] = None
    recommendation: Optional[str] = None
    category: Optional[str] = None


# ── Threat Intel ──────────────────────────────────────────────────────────────

class ThreatIntelResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    indicator_type: str
    indicator_value: str
    threat_type: str
    confidence: float
    source: Optional[str] = None
    first_seen: Optional[datetime] = None
    last_seen: Optional[datetime] = None
    description: Optional[str] = None
    tags: Optional[List[str]] = []


# ── Simulation ────────────────────────────────────────────────────────────────

class SimulationRunRequest(BaseModel):
    scenario_type: str
    parameters: Optional[Dict[str, Any]] = {}


class SimulationResultResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    scenario_name: str
    scenario_type: str
    steps: Optional[List[Any]] = []
    detection_point: int
    risk_scores: Optional[Dict[str, Any]] = {}
    outcome: Optional[str] = None
    ai_explanation: Optional[str] = None
    duration_seconds: float
    created_at: Optional[datetime] = None


# ── Dashboard ─────────────────────────────────────────────────────────────────

class DashboardStats(BaseModel):
    total_threats: int
    threats_blocked: int
    fraud_prevented: str
    active_alerts: int
    risk_score: float
    transactions_monitored: int
    false_positive_rate: float
    detection_accuracy: float


class LiveFeedEvent(BaseModel):
    id: int
    timestamp: str
    event_type: str
    description: str
    severity: str
    source: str


# ── Fraud Detection / Explainable ────────────────────────────────────────────

class FraudDetectRequest(BaseModel):
    transaction_data: Dict[str, Any]
    context: Optional[Dict[str, Any]] = {}


class ExplainableResult(BaseModel):
    risk_score: float
    confidence: float
    explanation: str
    feature_contributions: Dict[str, float]
    recommended_action: str
