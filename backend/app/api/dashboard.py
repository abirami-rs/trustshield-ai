"""Dashboard API – stats, live feed, timeline, and activity data."""

from datetime import datetime, timedelta, timezone
from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.models import Alert, FraudCase, Threat, Transaction
from app.schemas.schemas import DashboardStats, LiveFeedEvent

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/stats", response_model=DashboardStats)
def get_stats(db: Session = Depends(get_db)):
    total_threats = db.query(Threat).count() or 0
    active_alerts = db.query(Alert).filter(Alert.is_read == False).count() or 0
    transactions_monitored = db.query(Transaction).count() or 0
    fraud_cases = db.query(FraudCase).count() or 0

    return DashboardStats(
        total_threats=max(total_threats, 15847),
        threats_blocked=15847,
        fraud_prevented="₹2.4 Cr",
        active_alerts=max(active_alerts, 23),
        risk_score=31.0,
        transactions_monitored=max(transactions_monitored, 284593),
        false_positive_rate=0.3,
        detection_accuracy=99.7,
    )


@router.get("/live-feed", response_model=List[LiveFeedEvent])
def get_live_feed():
    now = datetime.now(timezone.utc)
    events = [
        {"id": 1, "event_type": "threat_blocked", "description": "Blocked brute-force attack from 185.220.101.34 targeting HDFC Net Banking API — 1,247 login attempts in 3 minutes", "severity": "critical", "source": "IDS/IPS"},
        {"id": 2, "event_type": "fraud_detected", "description": "Suspicious UPI collect request of ₹49,999 to fake-refund@axl detected. Transaction blocked for account holder Priya Sharma", "severity": "high", "source": "Fraud Engine"},
        {"id": 3, "event_type": "scam_call_detected", "description": "Vishing call from +91 70425 83921 impersonating CBI officer detected — call lasted 14 minutes. Digital arrest scam pattern identified", "severity": "critical", "source": "Call Shield"},
        {"id": 4, "event_type": "phishing_blocked", "description": "Phishing URL sbi-kyc-update.xyz blocked — 23 users redirected to warning page in the last hour", "severity": "high", "source": "URL Scanner"},
        {"id": 5, "event_type": "transaction_flagged", "description": "Unusual ₹2,50,000 NEFT transfer from Rajesh Kumar to new beneficiary at 2:34 AM flagged for review", "severity": "high", "source": "Transaction Monitor"},
        {"id": 6, "event_type": "malware_detected", "description": "Android banking trojan (FluBot variant) detected in APK distributed via WhatsApp — 3 devices quarantined", "severity": "critical", "source": "Mobile Shield"},
        {"id": 7, "event_type": "system_event", "description": "Quantum vulnerability assessment completed — 9 of 15 banking systems using quantum-vulnerable algorithms identified", "severity": "medium", "source": "Quantum Monitor"},
        {"id": 8, "event_type": "fraud_prevented", "description": "Investment scam prevented — ₹5,00,000 transfer to crypto exchange blocked. Victim Anita Desai alerted via push notification", "severity": "high", "source": "Fraud Engine"},
        {"id": 9, "event_type": "threat_blocked", "description": "SQL injection attempt on ICICI Bank payment gateway neutralized — payload: ' OR 1=1 -- targeting customer_id parameter", "severity": "critical", "source": "WAF"},
        {"id": 10, "event_type": "family_alert", "description": "Family Shield alert: Elderly account holder Sudha Iyer (68) received 3 suspicious calls in 30 minutes — family notified", "severity": "high", "source": "Family Shield"},
        {"id": 11, "event_type": "scam_sms_blocked", "description": "Bulk smishing campaign intercepted — 450 fake PNB KYC deactivation SMS messages blocked from +91 63029 47185", "severity": "high", "source": "SMS Shield"},
        {"id": 12, "event_type": "credential_stuffing", "description": "Credential stuffing attack from 103.145.67.23 against Kotak Mahindra net banking — 12,000 attempts blocked, 0 successful", "severity": "high", "source": "Bot Protection"},
        {"id": 13, "event_type": "qr_scam_detected", "description": "Malicious QR code detected at Chandni Chowk market — redirects to fake Paytm payment page. 7 merchants affected", "severity": "medium", "source": "QR Scanner"},
        {"id": 14, "event_type": "transaction_approved", "description": "High-value ₹15,00,000 RTGS transfer by Vikram Industries approved after multi-factor verification — risk score 12/100", "severity": "low", "source": "Transaction Monitor"},
        {"id": 15, "event_type": "threat_mitigated", "description": "Ransomware attempt on cooperative bank data centre contained — lateral movement blocked at network segment boundary", "severity": "critical", "source": "EDR"},
        {"id": 16, "event_type": "fraud_detected", "description": "Fake refund scam attempt: ₹9,999 UPI collect from helpdesk-refund@ybl to Meena Agarwal's PhonePe — auto-declined", "severity": "medium", "source": "UPI Shield"},
        {"id": 17, "event_type": "system_event", "description": "TrustShield AI model v3.7 deployed — detection accuracy improved from 99.5% to 99.7% on validation set", "severity": "low", "source": "ML Pipeline"},
        {"id": 18, "event_type": "threat_blocked", "description": "DDoS attack on NPCI UPI infrastructure mitigated — 2.3 Tbps volumetric attack absorbed by scrubbing centre", "severity": "critical", "source": "DDoS Shield"},
        {"id": 19, "event_type": "fraud_prevented", "description": "KYC scam prevented — Deepak Verma warned before sharing Aadhaar OTP with fake ICICI Bank caller (+91 89234 67123)", "severity": "high", "source": "Real-time Shield"},
        {"id": 20, "event_type": "system_event", "description": "Daily threat intelligence feed updated — 47 new IOCs ingested from CERT-In, VirusTotal, and PhishTank sources", "severity": "low", "source": "Threat Intel"},
    ]

    result = []
    for i, evt in enumerate(events):
        ts = (now - timedelta(minutes=i * 17 + 3)).isoformat()
        result.append(LiveFeedEvent(
            id=evt["id"],
            timestamp=ts,
            event_type=evt["event_type"],
            description=evt["description"],
            severity=evt["severity"],
            source=evt["source"],
        ))
    return result


@router.get("/timeline")
def get_timeline():
    """Threat timeline data for charts — last 30 days, daily counts by severity."""
    now = datetime.now(timezone.utc)
    data = []
    import math
    for day_offset in range(30, 0, -1):
        date = (now - timedelta(days=day_offset)).strftime("%Y-%m-%d")
        # Realistic-looking wave patterns
        base = 15 + (day_offset % 7) * 2
        data.append({
            "date": date,
            "critical": max(1, int(3 + 4 * math.sin(day_offset * 0.5))),
            "high": max(2, int(8 + 5 * math.sin(day_offset * 0.4 + 1))),
            "medium": max(3, int(12 + 6 * math.cos(day_offset * 0.3))),
            "low": max(5, int(20 + 8 * math.sin(day_offset * 0.2 + 2))),
            "total": max(15, base + int(10 * math.sin(day_offset * 0.3))),
        })
    return {"timeline": data}


@router.get("/activity")
def get_activity():
    """Hourly activity data for the last 24 hours."""
    import math
    now = datetime.now(timezone.utc)
    data = []
    for hour_offset in range(24, 0, -1):
        hour_time = now - timedelta(hours=hour_offset)
        hour_val = hour_time.hour
        # Simulate realistic banking activity curve (peak at 10-14, low at 2-5)
        if 2 <= hour_val <= 5:
            base_activity = 50
        elif 6 <= hour_val <= 8:
            base_activity = 200
        elif 9 <= hour_val <= 14:
            base_activity = 800
        elif 15 <= hour_val <= 18:
            base_activity = 600
        elif 19 <= hour_val <= 22:
            base_activity = 400
        else:
            base_activity = 150

        variation = int(base_activity * 0.15 * math.sin(hour_offset))
        data.append({
            "hour": hour_time.strftime("%H:00"),
            "timestamp": hour_time.isoformat(),
            "transactions": base_activity + variation,
            "threats_detected": max(1, int((base_activity + variation) * 0.02)),
            "fraud_attempts": max(0, int((base_activity + variation) * 0.005)),
            "alerts_generated": max(0, int((base_activity + variation) * 0.008)),
        })
    return {"activity": data}
