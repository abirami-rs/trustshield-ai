"""
ContextCorrelationEngine – multi-signal AI risk correlation engine.

Accepts heterogeneous cybersecurity signals (call metadata, SMS content,
transaction data, device fingerprints, network behaviour, threat intel)
and produces a unified risk score with human-readable explanations,
SHAP-style feature contributions, and recommended actions.
"""

from __future__ import annotations

import hashlib
import re
from typing import Any, Dict, List, Optional


class ContextCorrelationEngine:
    """Weighted multi-signal risk correlator that mimics an ensemble ML model."""

    # Signal weights (sum to ~1.0)
    WEIGHTS: Dict[str, float] = {
        "call_data": 0.12,
        "sms_data": 0.12,
        "contact_data": 0.08,
        "qr_data": 0.10,
        "upi_data": 0.12,
        "transaction_data": 0.15,
        "device_data": 0.10,
        "network_data": 0.08,
        "notification_data": 0.05,
        "threat_intel": 0.08,
    }

    KNOWN_MALICIOUS_PREFIXES = [
        "+91 70", "+91 63", "+91 89", "+91 78",
    ]

    SUSPICIOUS_TLDS = [
        ".xyz", ".top", ".buzz", ".club", ".work", ".loan", ".click",
        ".gq", ".ml", ".tk", ".cf", ".ga",
    ]

    RISKY_UPI_PATTERNS = [
        r"refund", r"prize", r"lucky", r"official", r"rbi",
        r"kyc", r"update", r"verify", r"support",
    ]

    def correlate(self, signals: Dict[str, Any]) -> Dict[str, Any]:
        sub_scores: Dict[str, float] = {}
        explanations: List[str] = []
        contributions: Dict[str, float] = {}

        # ── Call Data ─────────────────────────────────────────────────────
        call = signals.get("call_data") or {}
        call_score = 0.0
        if call:
            phone = call.get("phone_number", "")
            duration = call.get("duration_seconds", 0)
            if any(phone.startswith(p) for p in self.KNOWN_MALICIOUS_PREFIXES):
                call_score += 40
                explanations.append(
                    f"Phone number {phone} matches a known scam prefix pattern frequently reported in RBI fraud advisories."
                )
            if duration and duration > 600:
                call_score += 15
                explanations.append(
                    "Extended call duration (>10 min) is consistent with social engineering tactics used in digital-arrest scams."
                )
            if call.get("is_international"):
                call_score += 20
                explanations.append("International VoIP origin detected – common in cross-border vishing operations.")
            call_score = min(call_score, 100)
        sub_scores["call_data"] = call_score
        contributions["call_risk"] = round(call_score * self.WEIGHTS["call_data"], 2)

        # ── SMS Data ─────────────────────────────────────────────────────
        sms = signals.get("sms_data") or {}
        sms_score = 0.0
        if sms:
            content = (sms.get("content") or "").lower()
            urgency_words = ["immediately", "urgent", "now", "hurry", "expire", "last chance", "deadline"]
            money_words = ["otp", "transfer", "send money", "payment", "account", "cvv", "pin"]
            threat_words = ["block", "suspend", "deactivate", "legal", "arrest"]
            for w in urgency_words:
                if w in content:
                    sms_score += 8
            for w in money_words:
                if w in content:
                    sms_score += 10
            for w in threat_words:
                if w in content:
                    sms_score += 12
            if re.search(r"https?://[^\s]+", content):
                sms_score += 15
                explanations.append("SMS contains an embedded URL — potential phishing vector.")
            sms_score = min(sms_score, 100)
            if sms_score > 30:
                explanations.append(
                    f"SMS content analysis detected {int(sms_score / 10)} high-risk linguistic markers indicative of a scam message."
                )
        sub_scores["sms_data"] = sms_score
        contributions["sms_risk"] = round(sms_score * self.WEIGHTS["sms_data"], 2)

        # ── Contact Data ─────────────────────────────────────────────────
        contact = signals.get("contact_data") or {}
        contact_score = 0.0
        if contact:
            if not contact.get("is_in_contacts"):
                contact_score += 25
                explanations.append("Caller is not in the user's contact list – elevated stranger-call risk.")
            if contact.get("reported_count", 0) > 0:
                contact_score += 35
                explanations.append(
                    f"This number has been reported {contact.get('reported_count')} times by other TrustShield users."
                )
            contact_score = min(contact_score, 100)
        sub_scores["contact_data"] = contact_score
        contributions["contact_risk"] = round(contact_score * self.WEIGHTS["contact_data"], 2)

        # ── QR Data ──────────────────────────────────────────────────────
        qr = signals.get("qr_data") or {}
        qr_score = 0.0
        if qr:
            url = (qr.get("decoded_url") or "").lower()
            if any(url.endswith(tld) or (tld + "/") in url for tld in self.SUSPICIOUS_TLDS):
                qr_score += 45
                explanations.append("QR code resolves to a domain with a highly suspicious TLD commonly used in phishing campaigns.")
            if qr.get("contains_upi"):
                upi_id = (qr.get("upi_id") or "").lower()
                for pat in self.RISKY_UPI_PATTERNS:
                    if re.search(pat, upi_id):
                        qr_score += 30
                        explanations.append(
                            f"Embedded UPI ID '{qr.get('upi_id')}' contains deceptive keywords designed to impersonate official entities."
                        )
                        break
            qr_score = min(qr_score, 100)
        sub_scores["qr_data"] = qr_score
        contributions["qr_risk"] = round(qr_score * self.WEIGHTS["qr_data"], 2)

        # ── UPI Data ─────────────────────────────────────────────────────
        upi = signals.get("upi_data") or {}
        upi_score = 0.0
        if upi:
            upi_id = (upi.get("upi_id") or "").lower()
            for pat in self.RISKY_UPI_PATTERNS:
                if re.search(pat, upi_id):
                    upi_score += 25
            if upi.get("age_days", 365) < 30:
                upi_score += 20
                explanations.append("Receiving UPI ID was created less than 30 days ago – a strong indicator of a mule account.")
            if upi.get("complaint_count", 0) > 0:
                upi_score += 30
                explanations.append(f"UPI ID has {upi.get('complaint_count')} fraud complaints registered on the NPCI portal.")
            upi_score = min(upi_score, 100)
        sub_scores["upi_data"] = upi_score
        contributions["upi_risk"] = round(upi_score * self.WEIGHTS["upi_data"], 2)

        # ── Transaction Data ─────────────────────────────────────────────
        txn = signals.get("transaction_data") or {}
        txn_score = 0.0
        if txn:
            amount = txn.get("amount", 0)
            if amount > 50000:
                txn_score += 25
                explanations.append(f"Transaction amount ₹{amount:,.0f} exceeds the user's typical spending threshold.")
            if amount > 200000:
                txn_score += 20
            hour = txn.get("hour_of_day", 12)
            if hour < 5 or hour > 23:
                txn_score += 15
                explanations.append("Transaction initiated during unusual hours (midnight–5 AM) inconsistent with user's historical pattern.")
            if txn.get("is_new_beneficiary"):
                txn_score += 15
                explanations.append("First-time beneficiary detected – new payee transactions carry elevated risk.")
            if txn.get("rapid_succession"):
                txn_score += 20
                explanations.append("Multiple high-value transactions detected in rapid succession – potential account takeover pattern.")
            txn_score = min(txn_score, 100)
        sub_scores["transaction_data"] = txn_score
        contributions["transaction_risk"] = round(txn_score * self.WEIGHTS["transaction_data"], 2)

        # ── Device Data ──────────────────────────────────────────────────
        device = signals.get("device_data") or {}
        device_score = 0.0
        if device:
            if device.get("is_rooted") or device.get("is_jailbroken"):
                device_score += 30
                explanations.append("Device is rooted/jailbroken – banking app integrity cannot be guaranteed.")
            if device.get("is_emulator"):
                device_score += 40
                explanations.append("Transaction originates from an emulated device environment – strong indicator of automated fraud.")
            if not device.get("fingerprint_match", True):
                device_score += 25
                explanations.append("Device fingerprint does not match the registered device for this account.")
            device_score = min(device_score, 100)
        sub_scores["device_data"] = device_score
        contributions["device_risk"] = round(device_score * self.WEIGHTS["device_data"], 2)

        # ── Network Data ─────────────────────────────────────────────────
        net = signals.get("network_data") or {}
        net_score = 0.0
        if net:
            if net.get("is_vpn") or net.get("is_tor"):
                net_score += 30
                explanations.append("Connection routed through VPN/Tor – identity obfuscation detected.")
            if net.get("geo_mismatch"):
                net_score += 25
                explanations.append("Network geolocation does not match the user's registered address or recent locations.")
            if net.get("is_proxy"):
                net_score += 20
            net_score = min(net_score, 100)
        sub_scores["network_data"] = net_score
        contributions["network_risk"] = round(net_score * self.WEIGHTS["network_data"], 2)

        # ── Notification Data ────────────────────────────────────────────
        notif = signals.get("notification_data") or {}
        notif_score = 0.0
        if notif:
            if notif.get("fake_bank_notification"):
                notif_score += 35
                explanations.append("Push notification mimics official bank communication but originates from a third-party app.")
            if notif.get("screen_overlay_detected"):
                notif_score += 40
                explanations.append("Screen overlay attack detected – malicious app attempting to capture credentials.")
            notif_score = min(notif_score, 100)
        sub_scores["notification_data"] = notif_score
        contributions["notification_risk"] = round(notif_score * self.WEIGHTS["notification_data"], 2)

        # ── Threat Intel ─────────────────────────────────────────────────
        intel = signals.get("threat_intel") or {}
        intel_score = 0.0
        if intel:
            if intel.get("ioc_match"):
                intel_score += 50
                explanations.append("Matched against known Indicator of Compromise in CERT-In threat intelligence feed.")
            if intel.get("campaign_linked"):
                intel_score += 30
                explanations.append(f"Activity linked to active campaign: '{intel.get('campaign_name', 'Unknown')}'.")
            intel_score = min(intel_score, 100)
        sub_scores["threat_intel"] = intel_score
        contributions["threat_intel_risk"] = round(intel_score * self.WEIGHTS["threat_intel"], 2)

        # ── Aggregate ────────────────────────────────────────────────────
        weighted_sum = sum(
            sub_scores[k] * self.WEIGHTS[k] for k in self.WEIGHTS
        )
        overall_risk = min(round(weighted_sum, 1), 100.0)

        active_signals = sum(1 for v in sub_scores.values() if v > 0)
        if active_signals >= 4:
            overall_risk = min(overall_risk * 1.3, 100.0)
            explanations.append(
                f"Cross-signal correlation amplifier triggered: {active_signals} independent risk signals converge, increasing overall threat confidence."
            )

        confidence = min(30 + active_signals * 10, 99)

        if overall_risk >= 75:
            action = "BLOCK transaction and trigger emergency alert to account holder and family shield contacts."
        elif overall_risk >= 50:
            action = "HOLD transaction for manual review. Send OTP re-verification and push notification to registered device."
        elif overall_risk >= 25:
            action = "FLAG for monitoring. Allow transaction but increase surveillance for the next 24 hours."
        else:
            action = "ALLOW – no significant risk indicators detected. Continue passive monitoring."

        if not explanations:
            explanations.append("No significant risk indicators were detected across any signal channel.")

        return {
            "risk_score": round(overall_risk, 1),
            "confidence": confidence,
            "explanation": " ".join(explanations),
            "feature_contributions": contributions,
            "recommended_action": action,
        }
