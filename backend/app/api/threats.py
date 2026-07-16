"""Threats API – CRUD, intel feed, and threat analysis endpoints."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.models import Threat
from app.schemas.schemas import ThreatListResponse, ThreatResponse
from app.services.threat_intel import ThreatIntelService

router = APIRouter(prefix="/api/threats", tags=["Threats"])

threat_intel_service = ThreatIntelService()


@router.get("/", response_model=ThreatListResponse)
def list_threats(
    severity: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    query = db.query(Threat)
    if severity:
        query = query.filter(Threat.severity == severity)
    if status:
        query = query.filter(Threat.status == status)
    if category:
        query = query.filter(Threat.category == category)
    total = query.count()
    threats = query.order_by(Threat.created_at.desc()).offset(skip).limit(limit).all()
    return ThreatListResponse(total=total, threats=threats)


@router.get("/intel-feed")
def get_intel_feed():
    return threat_intel_service.get_intel_feed()


@router.get("/threat-actors")
def get_threat_actors():
    return threat_intel_service.get_threat_actors()


@router.get("/ttps")
def get_ttps():
    return threat_intel_service.get_ttps()


@router.post("/analyze")
def analyze_indicator(
    indicator_type: str = Query(..., description="Type: ip, domain, hash, email, phone"),
    value: str = Query(..., description="The indicator value to analyze"),
):
    return threat_intel_service.analyze_indicator(indicator_type, value)


@router.get("/{threat_id}", response_model=ThreatResponse)
def get_threat(threat_id: int, db: Session = Depends(get_db)):
    threat = db.query(Threat).filter(Threat.id == threat_id).first()
    if not threat:
        raise HTTPException(status_code=404, detail="Threat not found")
    return threat
