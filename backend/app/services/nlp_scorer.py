"""
NLPRiskScorer – keyword-density and linguistic-pattern based scam detection
for conversation / message text.  Mimics a fine-tuned NLP classifier.
"""

from __future__ import annotations

import re
from typing import Any, Dict, List, Optional


class NLPRiskScorer:
    """Analyse free-form text for scam indicators using pattern matching."""

    URGENCY_WORDS = [
        "immediately", "urgent", "now", "hurry", "deadline", "expire",
        "last chance", "within 24 hours", "within 1 hour", "right now",
        "don't delay", "act fast", "time is running out", "quickly",
        "asap", "without delay", "today only", "limited time",
    ]

    THREAT_WORDS = [
        "arrest", "warrant", "police", "legal action", "court",
        "jail", "imprisonment", "fir", "complaint filed", "crime branch",
        "cyber cell", "cbi", "enforcement directorate", "narcotics",
        "customs", "aadhaar linked", "suspended", "blocked",
        "freeze your account", "terminate", "blacklisted",
    ]

    MONEY_WORDS = [
        "transfer", "send money", "payment", "account number", "otp",
        "upi", "neft", "imps", "rtgs", "cvv", "pin", "bank details",
        "account details", "credit card", "debit card", "wallet",
        "gpay", "phonepe", "paytm", "google pay", "pay now",
        "refund", "cashback", "reward",
    ]

    AUTHORITY_WORDS = [
        "rbi", "reserve bank", "government", "ministry", "sbi",
        "income tax", "customs department", "trai", "telecom",
        "department", "officer", "inspector", "commissioner",
        "magistrate", "central bureau", "federal",
    ]

    MANIPULATION_WORDS = [
        "trust me", "believe me", "i promise", "don't tell anyone",
        "secret", "confidential", "between us", "help me",
        "only you can", "special", "chosen", "selected",
        "guaranteed", "100% safe", "no risk", "verified",
    ]

    SCAM_TYPE_KEYWORDS = {
        "digital_arrest": ["arrest", "warrant", "police", "fir", "court", "crime branch", "cyber cell"],
        "phishing": ["click here", "verify your account", "update kyc", "login", "password", "credentials"],
        "vishing": ["call back", "customer care", "toll free", "executive", "manager"],
        "investment_scam": ["invest", "returns", "profit", "guaranteed returns", "double your money", "crypto", "trading"],
        "lottery_scam": ["lottery", "winner", "prize", "congratulations", "you have won", "claim"],
        "kyc_scam": ["kyc", "aadhaar", "pan card", "update", "verify identity", "account will be blocked"],
        "fake_refund": ["refund", "excess payment", "cashback", "reversal", "overcharged"],
        "friend_scam": ["emergency", "hospital", "accident", "stuck", "help me", "lend me"],
        "courier_scam": ["parcel", "courier", "package", "customs", "seized", "illegal substance"],
        "upi_fraud": ["upi pin", "collect request", "scan and pay", "qr code"],
    }

    def score_conversation(self, text: str, context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        text_lower = text.lower()
        words = text_lower.split()
        total_words = max(len(words), 1)

        flagged_phrases: List[Dict[str, Any]] = []

        # ── Sub-scores ───────────────────────────────────────────────────
        urgency_hits = self._match_keywords(text_lower, self.URGENCY_WORDS, "Urgency / time pressure tactic", flagged_phrases)
        threat_hits = self._match_keywords(text_lower, self.THREAT_WORDS, "Threat / intimidation tactic", flagged_phrases)
        money_hits = self._match_keywords(text_lower, self.MONEY_WORDS, "Financial information solicitation", flagged_phrases)
        authority_hits = self._match_keywords(text_lower, self.AUTHORITY_WORDS, "Authority impersonation", flagged_phrases)
        manipulation_hits = self._match_keywords(text_lower, self.MANIPULATION_WORDS, "Psychological manipulation", flagged_phrases)

        urgency_score = min(urgency_hits * 15, 100)
        threat_score = min(threat_hits * 18, 100)
        money_score = min(money_hits * 14, 100)
        authority_score = min(authority_hits * 16, 100)
        manipulation_score_raw = min(manipulation_hits * 12, 100)

        financial_pressure_score = min(
            (money_hits * 12 + urgency_hits * 8 + threat_hits * 10), 100
        )

        # ── Detect scam type ─────────────────────────────────────────────
        scam_type = None
        best_match_count = 0
        for stype, keywords in self.SCAM_TYPE_KEYWORDS.items():
            matches = sum(1 for kw in keywords if kw in text_lower)
            if matches > best_match_count:
                best_match_count = matches
                scam_type = stype

        # ── Overall risk ─────────────────────────────────────────────────
        overall_risk = (
            urgency_score * 0.20
            + threat_score * 0.25
            + money_score * 0.25
            + authority_score * 0.15
            + manipulation_score_raw * 0.15
        )

        # Boost if multiple categories triggered
        active_categories = sum(1 for s in [urgency_score, threat_score, money_score, authority_score, manipulation_score_raw] if s > 0)
        if active_categories >= 3:
            overall_risk = min(overall_risk * 1.25, 100)
        if active_categories >= 4:
            overall_risk = min(overall_risk * 1.15, 100)

        overall_risk = round(min(overall_risk, 100), 1)
        scam_probability = round(min(overall_risk * 1.05, 100), 1)

        # ── Explanation ──────────────────────────────────────────────────
        explanation_parts: List[str] = []
        if urgency_score > 20:
            explanation_parts.append(
                f"High urgency language detected ({urgency_hits} markers) – the sender is applying time pressure to prevent rational decision-making."
            )
        if threat_score > 20:
            explanation_parts.append(
                f"Threat/intimidation patterns found ({threat_hits} markers) – impersonating law enforcement or regulatory authority to instil fear."
            )
        if money_score > 20:
            explanation_parts.append(
                f"Financial solicitation detected ({money_hits} markers) – the conversation is steering toward extracting payment credentials or initiating a fund transfer."
            )
        if authority_score > 20:
            explanation_parts.append(
                f"Authority impersonation detected ({authority_hits} markers) – the sender claims affiliation with government or banking institutions to establish false credibility."
            )
        if manipulation_score_raw > 20:
            explanation_parts.append(
                f"Psychological manipulation tactics identified ({manipulation_hits} markers) – using trust-building language and secrecy to isolate the victim."
            )
        if scam_type:
            nice = scam_type.replace("_", " ").title()
            explanation_parts.append(
                f"Pattern classification: this conversation most closely matches the '{nice}' scam archetype based on {best_match_count} keyword alignments."
            )
        if not explanation_parts:
            explanation_parts.append(
                "No significant scam indicators were detected in the provided text. The conversation appears benign based on current linguistic models."
            )

        return {
            "overall_risk": overall_risk,
            "scam_probability": scam_probability,
            "scam_type": scam_type,
            "flagged_phrases": flagged_phrases,
            "ai_explanation": " ".join(explanation_parts),
            "urgency_score": round(urgency_score, 1),
            "manipulation_score": round(manipulation_score_raw, 1),
            "financial_pressure_score": round(financial_pressure_score, 1),
        }

    # ── helpers ───────────────────────────────────────────────────────────

    @staticmethod
    def _match_keywords(
        text: str,
        keywords: List[str],
        reason: str,
        flagged: List[Dict[str, Any]],
    ) -> int:
        hits = 0
        for kw in keywords:
            if kw in text:
                hits += 1
                flagged.append({
                    "phrase": kw,
                    "reason": reason,
                    "risk": min(30 + hits * 10, 90),
                })
        return hits
