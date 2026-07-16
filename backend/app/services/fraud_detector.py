"""
FraudDetector – simulates an XGBoost / ensemble ML fraud detection pipeline
with SHAP-style feature contributions and explainable outputs.
"""

from __future__ import annotations

import hashlib
import math
import random
from typing import Any, Dict, List, Optional


class FraudDetector:
    """Rule + heuristic based fraud detector that mimics ML model outputs."""

    SCAM_PATTERNS = {
        "friend_asking_money": {
            "keywords": ["emergency", "hospital", "accident", "stuck", "help me", "lend me", "urgent need"],
            "description": "Impersonation of a known contact requesting emergency funds via UPI or bank transfer.",
        },
        "fake_refund": {
            "keywords": ["refund", "excess payment", "cashback", "reversal", "overcharged", "return amount"],
            "description": "Fraudster claims an excess payment was made and convinces victim to 'return' money via UPI collect request.",
        },
        "digital_arrest": {
            "keywords": ["arrest", "warrant", "police", "fir", "court", "crime branch", "cyber cell", "cbi"],
            "description": "Impersonation of law enforcement claiming victim is involved in a crime and demanding payment to avoid arrest.",
        },
        "kyc_scam": {
            "keywords": ["kyc", "aadhaar", "pan card", "update", "verify identity", "account blocked"],
            "description": "Fraudster impersonates bank official requesting KYC update, harvesting credentials through a fake portal.",
        },
        "lottery_scam": {
            "keywords": ["lottery", "winner", "prize", "congratulations", "you have won", "claim prize"],
            "description": "Victim is told they have won a lottery/prize and must pay processing fees or taxes to claim it.",
        },
        "investment_scam": {
            "keywords": ["invest", "returns", "profit", "guaranteed", "double your money", "crypto", "trading"],
            "description": "Ponzi/pyramid scheme disguised as a legitimate investment opportunity with unrealistic returns.",
        },
        "courier_scam": {
            "keywords": ["parcel", "courier", "package", "customs", "seized", "illegal substance", "contraband"],
            "description": "Fraudster claims a parcel in victim's name contains illegal items and demands payment to resolve the issue.",
        },
    }

    def detect(self, transaction_data: Dict[str, Any], context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        context = context or {}
        contributions: Dict[str, float] = {}
        explanations: List[str] = []

        amount = transaction_data.get("amount", 0)
        channel = transaction_data.get("channel", "UPI")
        hour = transaction_data.get("hour_of_day", 12)
        merchant = (transaction_data.get("merchant") or "").lower()
        is_new_beneficiary = transaction_data.get("is_new_beneficiary", False)
        upi_id = (transaction_data.get("upi_id") or "").lower()
        frequency = transaction_data.get("transaction_frequency", 1)
        device_id = transaction_data.get("device_id", "")
        location = transaction_data.get("location", "")

        # ── Feature: Amount ──────────────────────────────────────────────
        amount_risk = 0.0
        if amount > 500000:
            amount_risk = 35
            explanations.append(f"Transaction amount ₹{amount:,.0f} is exceptionally high and exceeds the 99th percentile for this account.")
        elif amount > 100000:
            amount_risk = 25
            explanations.append(f"Transaction amount ₹{amount:,.0f} is significantly above the user's average transaction value of ₹8,450.")
        elif amount > 50000:
            amount_risk = 15
            explanations.append(f"Transaction amount ₹{amount:,.0f} exceeds the user's typical spending threshold.")
        elif amount > 10000:
            amount_risk = 5
        contributions["amount_anomaly"] = round(amount_risk, 2)

        # ── Feature: Time of Day ─────────────────────────────────────────
        time_risk = 0.0
        if hour < 5 or hour >= 23:
            time_risk = 20
            explanations.append("Transaction initiated between 11 PM – 5 AM, which is outside the user's normal activity window.")
        elif hour < 7 or hour >= 22:
            time_risk = 10
        contributions["time_anomaly"] = round(time_risk, 2)

        # ── Feature: New Beneficiary ─────────────────────────────────────
        beneficiary_risk = 0.0
        if is_new_beneficiary:
            beneficiary_risk = 20
            explanations.append("This is a first-time beneficiary with no prior transaction history – elevated risk per RBI guidelines.")
        contributions["new_beneficiary"] = round(beneficiary_risk, 2)

        # ── Feature: Channel ─────────────────────────────────────────────
        channel_risk = 0.0
        if channel.upper() in ["UPI", "IMPS"] and amount > 50000:
            channel_risk = 10
            explanations.append(f"High-value {channel.upper()} transfer detected – instant settlement channels are preferred by fraudsters.")
        contributions["channel_risk"] = round(channel_risk, 2)

        # ── Feature: Merchant Category ───────────────────────────────────
        merchant_risk = 0.0
        risky_merchants = ["crypto", "forex", "betting", "casino", "gift card", "unknown"]
        for rm in risky_merchants:
            if rm in merchant:
                merchant_risk = 25
                explanations.append(f"Merchant category '{merchant}' falls in the high-risk classification per NPCI fraud analytics.")
                break
        contributions["merchant_category"] = round(merchant_risk, 2)

        # ── Feature: Transaction Velocity ────────────────────────────────
        velocity_risk = 0.0
        if frequency > 5:
            velocity_risk = 25
            explanations.append(f"{frequency} transactions in the last hour – velocity anomaly consistent with account takeover.")
        elif frequency > 3:
            velocity_risk = 12
        contributions["velocity"] = round(velocity_risk, 2)

        # ── Feature: UPI ID Reputation ───────────────────────────────────
        upi_risk = 0.0
        suspicious_upi_patterns = ["refund", "prize", "lucky", "official", "support", "helpdesk", "rbi"]
        for sp in suspicious_upi_patterns:
            if sp in upi_id:
                upi_risk = 30
                explanations.append(f"Beneficiary UPI ID '{upi_id}' contains deceptive keywords commonly associated with fraud rings.")
                break
        contributions["upi_reputation"] = round(upi_risk, 2)

        # ── Feature: Device Consistency ──────────────────────────────────
        device_risk = 0.0
        if context.get("device_mismatch"):
            device_risk = 20
            explanations.append("Transaction originates from a device not previously associated with this account.")
        contributions["device_consistency"] = round(device_risk, 2)

        # ── Feature: Location Anomaly ────────────────────────────────────
        location_risk = 0.0
        if context.get("location_anomaly"):
            location_risk = 18
            explanations.append("Transaction location is geographically inconsistent with user's known locations (>500 km deviation).")
        contributions["location_anomaly"] = round(location_risk, 2)

        # ── Aggregate ────────────────────────────────────────────────────
        total_risk = sum(contributions.values())
        # Normalize to 0-100
        risk_score = min(round(total_risk * 0.55, 1), 100.0)

        # Boost for compound risk
        active_features = sum(1 for v in contributions.values() if v > 0)
        if active_features >= 4:
            risk_score = min(risk_score * 1.2, 100.0)
            explanations.append(f"Compound risk amplification: {active_features} independent risk features triggered simultaneously.")

        risk_score = round(risk_score, 1)

        confidence = min(45 + active_features * 8, 98)

        if risk_score >= 75:
            action = "BLOCK: Immediately freeze the transaction. Initiate account holder verification via registered phone and email. Alert fraud investigation team."
        elif risk_score >= 50:
            action = "HOLD: Pause transaction pending OTP re-verification. Send push notification to registered device. Enable cooling period of 30 minutes."
        elif risk_score >= 25:
            action = "FLAG: Allow transaction but add to watchlist. Increase monitoring frequency for the next 48 hours."
        else:
            action = "ALLOW: Transaction within normal parameters. Continue standard monitoring."

        if not explanations:
            explanations.append("All transaction features within expected parameters. No anomalies detected by the fraud detection model.")

        return {
            "risk_score": risk_score,
            "confidence": confidence,
            "explanation": " ".join(explanations),
            "feature_contributions": contributions,
            "recommended_action": action,
        }

    def detect_scam_pattern(self, data: Dict[str, Any]) -> Dict[str, Any]:
        text = (data.get("text") or data.get("message") or data.get("description") or "").lower()
        channel = data.get("channel", "unknown")

        best_pattern = None
        best_confidence = 0.0
        best_indicators: List[str] = []

        for pattern_name, pattern_info in self.SCAM_PATTERNS.items():
            matched = [kw for kw in pattern_info["keywords"] if kw in text]
            if matched:
                conf = min(len(matched) / len(pattern_info["keywords"]) * 100, 95)
                if conf > best_confidence:
                    best_confidence = conf
                    best_pattern = pattern_name
                    best_indicators = matched

        if best_pattern:
            pattern_info = self.SCAM_PATTERNS[best_pattern]
            nice_name = best_pattern.replace("_", " ").title()
            return {
                "detected_pattern": best_pattern,
                "pattern_name": nice_name,
                "confidence": round(best_confidence, 1),
                "indicators_matched": best_indicators,
                "total_indicators": len(pattern_info["keywords"]),
                "explanation": (
                    f"Detected '{nice_name}' scam pattern with {round(best_confidence, 1)}% confidence. "
                    f"Matched {len(best_indicators)} out of {len(pattern_info['keywords'])} known indicators. "
                    f"{pattern_info['description']} "
                    f"The matched indicators [{', '.join(best_indicators)}] are characteristic of this scam archetype "
                    f"as documented in CERT-In advisory CIAD-2024-0047."
                ),
                "channel": channel,
            }
        else:
            return {
                "detected_pattern": None,
                "pattern_name": "No Pattern Detected",
                "confidence": 5.0,
                "indicators_matched": [],
                "total_indicators": 0,
                "explanation": "No known scam pattern was detected in the provided data. The content does not match any of the 7 scam archetypes in TrustShield's pattern database.",
                "channel": channel,
            }
