"""Fraud API – case management, detection, and pattern analysis."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.models import FraudCase
from app.schemas.schemas import (
    ExplainableResult,
    FraudCaseListResponse,
    FraudCaseResponse,
    FraudDetectRequest,
)
from app.services.fraud_detector import FraudDetector

router = APIRouter(prefix="/api/fraud", tags=["Fraud"])

fraud_detector = FraudDetector()


@router.get("/cases", response_model=FraudCaseListResponse)
def list_fraud_cases(
    fraud_type: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    query = db.query(FraudCase)
    if fraud_type:
        query = query.filter(FraudCase.fraud_type == fraud_type)
    if status:
        query = query.filter(FraudCase.status == status)
    total = query.count()
    cases = query.order_by(FraudCase.created_at.desc()).offset(skip).limit(limit).all()
    return FraudCaseListResponse(total=total, cases=cases)


@router.get("/patterns")
def get_fraud_patterns(db: Session = Depends(get_db)):
    """Return detected fraud pattern statistics."""
    fraud_types = [
        "phishing", "vishing", "smishing", "qr_scam", "upi_fraud",
        "investment_scam", "digital_arrest", "kyc_scam", "lottery_scam",
        "fake_refund", "friend_scam",
    ]
    patterns = []
    for ft in fraud_types:
        count = db.query(FraudCase).filter(FraudCase.fraud_type == ft).count()
        avg_risk = 0.0
        cases = db.query(FraudCase).filter(FraudCase.fraud_type == ft).all()
        if cases:
            avg_risk = sum(c.risk_score for c in cases) / len(cases)
        total_amount = sum(c.amount for c in cases)

        nice_name = ft.replace("_", " ").title()
        patterns.append({
            "fraud_type": ft,
            "display_name": nice_name,
            "total_cases": count,
            "average_risk_score": round(avg_risk, 1),
            "total_amount": round(total_amount, 2),
            "total_amount_display": f"₹{total_amount:,.0f}",
            "trend": "increasing" if ft in ["digital_arrest", "investment_scam", "qr_scam"] else "stable",
        })

    patterns.sort(key=lambda x: x["total_cases"], reverse=True)
    return {"patterns": patterns, "total_fraud_types": len(patterns)}


@router.post("/detect", response_model=ExplainableResult)
def detect_fraud(payload: FraudDetectRequest):
    result = fraud_detector.detect(payload.transaction_data, payload.context)
    return ExplainableResult(**result)


@router.post("/detect-pattern")
def detect_scam_pattern(data: dict):
    return fraud_detector.detect_scam_pattern(data)


@router.get("/cases/{case_id}", response_model=FraudCaseResponse)
def get_fraud_case(case_id: int, db: Session = Depends(get_db)):
    case = db.query(FraudCase).filter(FraudCase.id == case_id).first()
    if not case:
        raise HTTPException(status_code=404, detail="Fraud case not found")
    return case
