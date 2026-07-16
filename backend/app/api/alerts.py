from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import Alert
from app.schemas.schemas import AlertResponse, AlertListResponse
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/api/alerts", tags=["Alerts"])

class FamilyAlertRequest(BaseModel):
    memberId: str
    message: str

@router.get("", response_model=AlertListResponse)
def get_alerts(db: Session = Depends(get_db)):
    alerts = db.query(Alert).order_by(Alert.created_at.desc()).all()
    return AlertListResponse(total=len(alerts), alerts=alerts)

@router.post("/family", response_model=AlertResponse)
def create_family_alert(req: FamilyAlertRequest, db: Session = Depends(get_db)):
    alert = Alert(
        title=f"Family Shield Alert sent to {req.memberId}",
        message=req.message,
        severity="high",
        alert_type="family",
        is_read=False
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert

@router.post("/emergency", response_model=AlertResponse)
def trigger_emergency(db: Session = Depends(get_db)):
    alert = Alert(
        title="EMERGENCY SHAKE MODE ACTIVE",
        message="Emergency mode triggered. All outward banking transactions on +91 98765 43210 have been auto-blocked. Emergency contacts notified.",
        severity="critical",
        alert_type="emergency",
        is_read=False
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert

@router.put("/{alert_id}/read", response_model=AlertResponse)
def mark_read(alert_id: int, db: Session = Depends(get_db)):
    alert = db.query(Alert).filter(Alert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert.is_read = True
    db.commit()
    db.refresh(alert)
    return alert
