"""Simulator API – fraud scenario simulations with step-by-step AI analysis."""

import time
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.models import SimulationResult
from app.schemas.schemas import SimulationResultResponse, SimulationRunRequest

router = APIRouter(prefix="/api/simulator", tags=["Fraud Simulator"])

SCENARIOS = {
    "digital_arrest": {
        "name": "Digital Arrest Scam",
        "description": "Simulates a fraudster impersonating CBI/Police officer claiming the victim is involved in money laundering. Uses fear and urgency to extract money.",
        "difficulty": "High",
        "avg_loss": "₹2-50 Lakh",
        "target_demographic": "Senior citizens, professionals",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "Incoming call from +91 70425 83921 — caller claims to be 'Inspector Rajesh Sharma, CBI Cyber Cell'",
                "attacker_tactic": "Authority impersonation — establishing false credibility",
                "ai_detection": {"risk_score": 35, "alert": "Unknown caller claiming law enforcement identity"},
                "user_prompt": "Caller says: 'This is Inspector Sharma from CBI. Your Aadhaar is linked to a money laundering case.'",
            },
            {
                "step": 2,
                "timestamp": "02:30",
                "action": "Caller requests victim to join a video call for 'verification' and not to tell anyone",
                "attacker_tactic": "Isolation — preventing victim from seeking advice",
                "ai_detection": {"risk_score": 55, "alert": "Secrecy demand detected — classic social engineering"},
                "user_prompt": "Caller says: 'Do not discuss this with anyone. This is a confidential investigation. Join video call for identity verification.'",
            },
            {
                "step": 3,
                "timestamp": "08:00",
                "action": "Shows fake CBI ID and arrest warrant on video call. Threatens arrest within 2 hours",
                "attacker_tactic": "Visual deception + time pressure — forged documents to build fear",
                "ai_detection": {"risk_score": 78, "alert": "CRITICAL: Digital arrest scam pattern detected. Extended call + threat + urgency"},
                "user_prompt": "Caller shows official-looking warrant: 'You must transfer ₹5,00,000 to a secure RBI account to clear your name or face arrest.'",
            },
            {
                "step": 4,
                "timestamp": "14:00",
                "action": "Demands ₹5,00,000 transfer to 'RBI Safe Account' via NEFT",
                "attacker_tactic": "Financial extraction — fake RBI account is a mule account",
                "ai_detection": {"risk_score": 95, "alert": "BLOCKED: Transaction to suspected mule account. Emergency alert triggered."},
                "user_prompt": "System blocks transfer and shows: 'TrustShield has detected a Digital Arrest Scam. No legitimate agency demands money over the phone.'",
            },
        ],
    },
    "fake_refund": {
        "name": "Fake Refund SMS Scam",
        "description": "Fraudster sends SMS claiming excess payment/refund, then sends UPI collect request to steal money.",
        "difficulty": "Medium",
        "avg_loss": "₹5,000-50,000",
        "target_demographic": "Online shoppers, UPI users",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "SMS received: 'Dear Customer, ₹15,000 has been credited to your account by mistake. Please refund to avoid legal action. Call 7042583921'",
                "attacker_tactic": "False claim of overpayment — creating obligation to return money",
                "ai_detection": {"risk_score": 45, "alert": "Suspicious SMS detected — refund scam keywords found"},
                "user_prompt": "You receive an SMS about an accidental credit of ₹15,000 to your account.",
            },
            {
                "step": 2,
                "timestamp": "02:00",
                "action": "Victim calls the number. Caller introduces as 'merchant support' and asks to scan a QR code",
                "attacker_tactic": "Social engineering — QR code is actually a payment request, not refund",
                "ai_detection": {"risk_score": 62, "alert": "Call to reported scam number detected. QR scan warning issued."},
                "user_prompt": "Caller says: 'I'll send a QR code. Please scan it to receive your refund of ₹15,000.'",
            },
            {
                "step": 3,
                "timestamp": "05:00",
                "action": "QR code scanned — it's a UPI collect request for ₹15,000 from helpdesk-refund@ybl",
                "attacker_tactic": "Reverse UPI fraud — collect request disguised as refund",
                "ai_detection": {"risk_score": 88, "alert": "BLOCKED: UPI collect request from flagged ID. This is a COLLECT (debit), not a credit."},
                "user_prompt": "TrustShield blocks the transaction: 'This QR code requests PAYMENT of ₹15,000 FROM your account, not a refund TO your account.'",
            },
        ],
    },
    "qr_scam": {
        "name": "QR Code Payment Scam",
        "description": "Malicious QR code at merchant location redirects payment to fraudster's account instead of the real merchant.",
        "difficulty": "Medium",
        "avg_loss": "₹500-25,000",
        "target_demographic": "Street vendors' customers, retail shoppers",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "Customer scans QR code at tea stall in Chandni Chowk to pay ₹50",
                "attacker_tactic": "QR code overlay — fraudster has pasted their QR over the merchant's",
                "ai_detection": {"risk_score": 20, "alert": "QR code scanned — verifying merchant identity"},
                "user_prompt": "You scan a QR code to pay ₹50 for chai at a street stall.",
            },
            {
                "step": 2,
                "timestamp": "00:15",
                "action": "QR resolves to unknown-merchant@axl instead of chaipoint@paytm — UPI ID mismatch",
                "attacker_tactic": "Identity substitution — payment goes to fraudster's account",
                "ai_detection": {"risk_score": 72, "alert": "UPI ID mismatch detected. QR merchant name doesn't match payee."},
                "user_prompt": "TrustShield warns: 'The QR code points to unknown-merchant@axl, not the expected merchant. Proceed with caution.'",
            },
            {
                "step": 3,
                "timestamp": "00:30",
                "action": "Transaction blocked. Merchant alerted about compromised QR code",
                "attacker_tactic": "Fraud aborted — TrustShield prevents payment to wrong account",
                "ai_detection": {"risk_score": 85, "alert": "QR overlay fraud prevented. Merchant notification sent."},
                "user_prompt": "Transaction blocked. TrustShield: 'This appears to be a QR code overlay fraud. The legitimate merchant has been notified.'",
            },
        ],
    },
    "friend_scam": {
        "name": "Friend Asking Money (WhatsApp Impersonation)",
        "description": "Fraudster compromises a contact's WhatsApp and sends urgent money requests to the victim.",
        "difficulty": "High",
        "avg_loss": "₹10,000-2,00,000",
        "target_demographic": "All age groups, particularly close-knit families",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "WhatsApp message from 'Amit Sharma' (friend's name): 'Hey, I'm stuck in an emergency. Can you send ₹50,000 urgently?'",
                "attacker_tactic": "Identity impersonation using compromised WhatsApp account",
                "ai_detection": {"risk_score": 30, "alert": "Unusual message pattern from known contact — urgency + money request"},
                "user_prompt": "Your friend Amit sends: 'Hey bro, I'm in the hospital. Urgent need of ₹50,000. Will return tomorrow. Please send to this UPI.'",
            },
            {
                "step": 2,
                "timestamp": "01:00",
                "action": "Provides UPI ID: emergency-help@axl — not Amit's known UPI ID",
                "attacker_tactic": "Alternate payment channel — mule UPI ID different from friend's known account",
                "ai_detection": {"risk_score": 65, "alert": "UPI ID does not match contact's registered payment methods. Possible account compromise."},
                "user_prompt": "Amit says: 'My phone is damaged, can't use my usual UPI. Send to emergency-help@axl'",
            },
            {
                "step": 3,
                "timestamp": "02:30",
                "action": "TrustShield prompts voice verification call to Amit's registered number",
                "attacker_tactic": "Fraud detected — TrustShield intervenes before payment",
                "ai_detection": {"risk_score": 82, "alert": "HOLD: Friend-asking-money scam pattern. Voice verification required before proceeding."},
                "user_prompt": "TrustShield: 'This message pattern matches WhatsApp impersonation scams. Please call Amit directly to verify before sending money.'",
            },
        ],
    },
    "kyc_scam": {
        "name": "KYC Update Scam",
        "description": "Fraudster impersonates bank official claiming KYC is expiring and harvests credentials through fake portal or screen sharing.",
        "difficulty": "Medium",
        "avg_loss": "₹25,000-5,00,000",
        "target_demographic": "Bank customers, senior citizens",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "SMS: 'Dear SBI Customer, your KYC is expiring today. Update now at sbi-kyc-update.xyz or your account will be blocked.'",
                "attacker_tactic": "Fear of account closure — time pressure with fake deadline",
                "ai_detection": {"risk_score": 55, "alert": "Suspicious SMS with KYC scam pattern. Domain sbi-kyc-update.xyz flagged."},
                "user_prompt": "You receive an SMS claiming your SBI account will be blocked if you don't update KYC today.",
            },
            {
                "step": 2,
                "timestamp": "01:30",
                "action": "Victim clicks link — lands on realistic SBI clone page asking for net banking credentials",
                "attacker_tactic": "Credential harvesting — fake portal captures login, password, OTP",
                "ai_detection": {"risk_score": 85, "alert": "BLOCKED: URL sbi-kyc-update.xyz identified as phishing site. Page blocked."},
                "user_prompt": "TrustShield blocks the URL: 'This website is impersonating SBI. It was registered 2 days ago and is designed to steal your banking credentials.'",
            },
            {
                "step": 3,
                "timestamp": "02:00",
                "action": "Phishing page blocked. User redirected to actual SBI KYC page",
                "attacker_tactic": "Attack prevented",
                "ai_detection": {"risk_score": 90, "alert": "KYC phishing attack prevented. Credential exposure avoided."},
                "user_prompt": "TrustShield prevents credential theft and redirects to official SBI KYC page at onlinesbi.sbi.",
            },
        ],
    },
    "investment_scam": {
        "name": "Investment / Crypto Scam",
        "description": "Victim lured into fake investment platform promising unrealistic returns. Initial small returns build trust before large theft.",
        "difficulty": "High",
        "avg_loss": "₹1,00,000-50,00,000",
        "target_demographic": "Young professionals, aspiring investors",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "WhatsApp group invite to 'VIP Stock Trading — 300% Returns Guaranteed' with fake testimonials",
                "attacker_tactic": "Social proof — fake testimonials and screenshots of profits",
                "ai_detection": {"risk_score": 40, "alert": "Suspicious group detected — unrealistic return claims"},
                "user_prompt": "You're added to a trading group: 'Join our premium stock tips. Members made ₹5 Lakh last week. Guaranteed returns!'",
            },
            {
                "step": 2,
                "timestamp": "Day 3",
                "action": "Invest ₹10,000 through fake app. Shows ₹13,000 balance within 24 hours",
                "attacker_tactic": "Initial trust building — small fake returns to encourage larger investment",
                "ai_detection": {"risk_score": 55, "alert": "Transaction to unregistered investment platform detected. SEBI registration not found."},
                "user_prompt": "App shows your ₹10,000 has grown to ₹13,000. Group admin says: 'See! Now invest ₹5 Lakh for premium returns.'",
            },
            {
                "step": 3,
                "timestamp": "Day 7",
                "action": "Pressured to invest ₹5,00,000. TrustShield blocks large transfer to unknown crypto exchange",
                "attacker_tactic": "Escalation — extracting larger amounts after building confidence",
                "ai_detection": {"risk_score": 92, "alert": "BLOCKED: ₹5,00,000 transfer to unregistered entity. Investment scam pattern confirmed."},
                "user_prompt": "TrustShield blocks: 'This platform is not SEBI registered. 147 similar complaints filed. This matches a Ponzi scheme pattern.'",
            },
        ],
    },
    "lottery_scam": {
        "name": "Lottery / Prize Scam",
        "description": "Victim told they've won a lottery or prize and must pay processing fees to claim it.",
        "difficulty": "Low",
        "avg_loss": "₹5,000-1,00,000",
        "target_demographic": "All demographics, especially rural users",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "SMS: 'Congratulations! You have won ₹25,00,000 in Jio Lucky Draw! Claim now: Call 7845612309'",
                "attacker_tactic": "Greed exploitation — fake lottery win notification",
                "ai_detection": {"risk_score": 70, "alert": "Lottery scam SMS detected — Jio does not run lucky draws via SMS"},
                "user_prompt": "You receive a prize notification claiming you've won ₹25 Lakh in a Jio Lucky Draw.",
            },
            {
                "step": 2,
                "timestamp": "01:00",
                "action": "Caller demands ₹25,000 'processing fee' and ₹18,000 'GST payment' to release prize money",
                "attacker_tactic": "Advance fee fraud — victim pays to receive non-existent prize",
                "ai_detection": {"risk_score": 88, "alert": "ALERT: Advance fee fraud detected. Legitimate lotteries never charge winners."},
                "user_prompt": "TrustShield warns: 'This is a lottery scam. No legitimate lottery requires winners to pay fees. Jio has confirmed no such draw exists.'",
            },
        ],
    },
    "courier_scam": {
        "name": "Courier Package Scam",
        "description": "Fraudster calls claiming a courier package in victim's name contains illegal items. Demands money to 'resolve' the issue.",
        "difficulty": "High",
        "avg_loss": "₹50,000-10,00,000",
        "target_demographic": "Online shoppers, professionals",
        "steps": [
            {
                "step": 1,
                "timestamp": "00:00",
                "action": "Automated call: 'Your FedEx parcel has been seized by customs. It contains illegal documents. Press 1 to speak to an officer.'",
                "attacker_tactic": "IVR impersonation — automated system adds legitimacy",
                "ai_detection": {"risk_score": 40, "alert": "Suspicious IVR call detected — FedEx/customs impersonation pattern"},
                "user_prompt": "Automated call claims your courier package has been seized for containing illegal items.",
            },
            {
                "step": 2,
                "timestamp": "02:00",
                "action": "'Customs officer' transfers to 'Police officer' who threatens FIR and arrest",
                "attacker_tactic": "Multi-level impersonation — escalating authority to build fear",
                "ai_detection": {"risk_score": 72, "alert": "Call transfer chain detected — courier → customs → police escalation pattern"},
                "user_prompt": "'Officer' says: 'An FIR will be registered. You must cooperate with our investigation and deposit ₹2,00,000 in a secure account.'",
            },
            {
                "step": 3,
                "timestamp": "08:00",
                "action": "Demands ₹2,00,000 transfer. TrustShield detects courier scam and blocks",
                "attacker_tactic": "Financial extraction through fear and authority",
                "ai_detection": {"risk_score": 94, "alert": "BLOCKED: Courier scam confirmed. Multi-level authority impersonation + money demand."},
                "user_prompt": "TrustShield: 'Courier scam detected. Real customs/police never demand money over phone. FedEx confirms no such parcel exists.'",
            },
        ],
    },
}


@router.get("/scenarios")
def list_scenarios():
    result = []
    for key, scenario in SCENARIOS.items():
        result.append({
            "scenario_type": key,
            "name": scenario["name"],
            "description": scenario["description"],
            "difficulty": scenario["difficulty"],
            "avg_loss": scenario["avg_loss"],
            "target_demographic": scenario["target_demographic"],
            "total_steps": len(scenario["steps"]),
        })
    return {"scenarios": result}


@router.post("/run")
def run_simulation(payload: SimulationRunRequest, db: Session = Depends(get_db)):
    scenario_type = payload.scenario_type
    if scenario_type not in SCENARIOS:
        raise HTTPException(status_code=400, detail=f"Unknown scenario: {scenario_type}. Available: {list(SCENARIOS.keys())}")

    scenario = SCENARIOS[scenario_type]
    steps = scenario["steps"]

    detection_point = 0
    risk_scores = {}
    for step in steps:
        risk_scores[f"step_{step['step']}"] = step["ai_detection"]["risk_score"]
        if step["ai_detection"]["risk_score"] >= 75 and detection_point == 0:
            detection_point = step["step"]

    if detection_point == 0:
        detection_point = len(steps)

    duration = len(steps) * 3.5

    outcome = (
        f"TrustShield AI successfully detected the '{scenario['name']}' at step {detection_point} "
        f"with a risk score of {steps[detection_point - 1]['ai_detection']['risk_score']}/100. "
        f"The attack was neutralized before any financial loss occurred. "
        f"The AI engine identified {len(steps)} distinct attack phases and correlated "
        f"multiple risk signals including caller behaviour, linguistic patterns, and transaction anomalies."
    )

    ai_explanation = (
        f"This simulation demonstrated a {scenario['difficulty']}-difficulty {scenario['name']} scenario. "
        f"The attacker employed {len(steps)} tactical phases progressing from initial contact to financial extraction. "
        f"TrustShield's multi-layered detection identified the scam at step {detection_point}, "
        f"where the cumulative risk score crossed the 75/100 threshold. "
        f"Key detection signals: {steps[detection_point - 1]['ai_detection']['alert']}. "
        f"Average loss prevented in real-world scenarios: {scenario['avg_loss']}."
    )

    sim_result = SimulationResult(
        scenario_name=scenario["name"],
        scenario_type=scenario_type,
        steps=steps,
        detection_point=detection_point,
        risk_scores=risk_scores,
        outcome=outcome,
        ai_explanation=ai_explanation,
        duration_seconds=duration,
    )
    db.add(sim_result)
    db.commit()
    db.refresh(sim_result)

    return {
        "id": sim_result.id,
        "scenario_name": scenario["name"],
        "scenario_type": scenario_type,
        "steps": steps,
        "detection_point": detection_point,
        "risk_scores": risk_scores,
        "outcome": outcome,
        "ai_explanation": ai_explanation,
        "duration_seconds": duration,
        "created_at": sim_result.created_at.isoformat() if sim_result.created_at else None,
    }


@router.get("/results/{result_id}", response_model=SimulationResultResponse)
def get_result(result_id: int, db: Session = Depends(get_db)):
    result = db.query(SimulationResult).filter(SimulationResult.id == result_id).first()
    if not result:
        raise HTTPException(status_code=404, detail="Simulation result not found")
    return result


@router.get("/results")
def list_results(db: Session = Depends(get_db)):
    results = db.query(SimulationResult).order_by(SimulationResult.created_at.desc()).all()
    return {
        "total": len(results),
        "results": [
            {
                "id": r.id,
                "scenario_name": r.scenario_name,
                "scenario_type": r.scenario_type,
                "detection_point": r.detection_point,
                "outcome": r.outcome,
                "duration_seconds": r.duration_seconds,
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in results
        ],
    }
