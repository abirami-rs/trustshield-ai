"""
QuantumMonitor – post-quantum cryptography readiness assessment engine
for Indian banking infrastructure.
"""

from __future__ import annotations

from typing import Any, Dict, List


class QuantumMonitor:
    """Monitors and reports on quantum computing threats to banking cryptography."""

    def get_dashboard_metrics(self) -> Dict[str, Any]:
        return {
            "overall_risk_score": 42.5,
            "vulnerable_systems_count": 9,
            "total_systems_monitored": 15,
            "migration_progress_pct": 23.0,
            "quantum_threat_level": "Moderate",
            "estimated_q_day": "2030-2035",
            "algorithm_breakdown": {
                "RSA-2048": {
                    "usage_count": 6,
                    "vulnerability": "Critical",
                    "status": "Migration planned for 3 systems",
                },
                "ECC-256": {
                    "usage_count": 4,
                    "vulnerability": "High",
                    "status": "Evaluation of PQC alternatives underway",
                },
                "AES-256": {
                    "usage_count": 3,
                    "vulnerability": "Low",
                    "status": "Grover's algorithm halves effective key length; still considered safe",
                },
                "3DES": {
                    "usage_count": 1,
                    "vulnerability": "Critical",
                    "status": "Deprecated – migration to AES-256 in progress",
                },
                "SHA-256": {
                    "usage_count": 1,
                    "vulnerability": "Low",
                    "status": "Resistant to known quantum attacks",
                },
            },
            "summary": (
                "9 of 15 monitored banking systems use quantum-vulnerable cryptographic algorithms. "
                "Immediate migration planning is recommended for systems relying on RSA-2048 and 3DES. "
                "Current NIST PQC standards (CRYSTALS-Kyber, CRYSTALS-Dilithium) should be adopted as drop-in replacements."
            ),
        }

    def get_vulnerabilities(self) -> List[Dict[str, Any]]:
        return [
            {
                "system": "Core Banking (Finacle)",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 85.0,
                "impact": "Critical – all inter-branch communication encrypted with RSA-2048",
                "recommendation": "Migrate to CRYSTALS-Kyber (ML-KEM) for key exchange and CRYSTALS-Dilithium for digital signatures",
                "migration_status": "planned",
                "estimated_effort": "12-18 months",
            },
            {
                "system": "UPI Gateway (NPCI Interface)",
                "algorithm": "ECC-256",
                "key_size": 256,
                "vulnerability_score": 72.0,
                "impact": "High – UPI transaction signing vulnerable to Shor's algorithm on future quantum hardware",
                "recommendation": "Adopt SPHINCS+ for transaction signing with hybrid ECC+PQC during transition",
                "migration_status": "in_progress",
                "estimated_effort": "8-12 months",
            },
            {
                "system": "NEFT/RTGS Settlement",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 80.0,
                "impact": "Critical – settlement messages authenticated with RSA signatures",
                "recommendation": "Implement CRYSTALS-Dilithium for message authentication codes",
                "migration_status": "planned",
                "estimated_effort": "10-14 months",
            },
            {
                "system": "Mobile Banking App",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 68.0,
                "impact": "High – TLS session keys and API authentication use RSA key exchange",
                "recommendation": "Upgrade TLS stack to support ML-KEM key encapsulation",
                "migration_status": "not_started",
                "estimated_effort": "6-10 months",
            },
            {
                "system": "Net Banking Portal",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 65.0,
                "impact": "High – customer authentication and session management rely on RSA",
                "recommendation": "Deploy hybrid certificate infrastructure (RSA + Dilithium)",
                "migration_status": "not_started",
                "estimated_effort": "8-12 months",
            },
            {
                "system": "ATM Network (NCR/Diebold)",
                "algorithm": "3DES",
                "key_size": 112,
                "vulnerability_score": 90.0,
                "impact": "Critical – PIN block encryption uses 3DES which is already deprecated",
                "recommendation": "Immediate migration to AES-256 (quantum-safe) for PIN block encryption",
                "migration_status": "in_progress",
                "estimated_effort": "18-24 months (hardware dependent)",
            },
            {
                "system": "Card Processing (Visa/Mastercard)",
                "algorithm": "ECC-256",
                "key_size": 256,
                "vulnerability_score": 60.0,
                "impact": "Medium – EMV chip authentication uses ECC",
                "recommendation": "Coordinate with card networks on PQC migration timeline",
                "migration_status": "not_started",
                "estimated_effort": "24-36 months (industry-wide)",
            },
            {
                "system": "Payment Gateway (Razorpay/CCAvenue)",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 62.0,
                "impact": "Medium – API authentication and webhook verification use RSA",
                "recommendation": "Adopt Ed25519 (short-term) and CRYSTALS-Dilithium (long-term) for API auth",
                "migration_status": "not_started",
                "estimated_effort": "4-8 months",
            },
            {
                "system": "SWIFT Interface",
                "algorithm": "RSA-2048",
                "key_size": 2048,
                "vulnerability_score": 78.0,
                "impact": "Critical – international fund transfer messages authenticated with RSA",
                "recommendation": "Align with SWIFT's own PQC migration roadmap (Alliance Lite2 PQC pilot)",
                "migration_status": "planned",
                "estimated_effort": "12-24 months",
            },
        ]

    def get_threat_timeline(self) -> List[Dict[str, Any]]:
        return [
            {
                "year": "2024",
                "event": "NIST finalizes first PQC standards",
                "risk_level": "Informational",
                "description": "CRYSTALS-Kyber (ML-KEM) and CRYSTALS-Dilithium (ML-DSA) standardized. Banks should begin evaluation.",
                "status": "completed",
            },
            {
                "year": "2025",
                "event": "Harvest-now-decrypt-later attacks intensify",
                "risk_level": "Medium",
                "description": "Nation-state actors collecting encrypted banking traffic for future quantum decryption. Long-lived secrets at risk.",
                "status": "current",
            },
            {
                "year": "2026",
                "event": "RBI mandates PQC migration assessment",
                "risk_level": "Medium",
                "description": "Reserve Bank of India requires all scheduled banks to submit quantum readiness assessment reports.",
                "status": "current",
            },
            {
                "year": "2027",
                "event": "First quantum-safe banking pilots in India",
                "risk_level": "Medium",
                "description": "SBI and HDFC Bank expected to pilot hybrid PQC/classical cryptography for inter-bank communication.",
                "status": "upcoming",
            },
            {
                "year": "2028",
                "event": "1000+ logical qubit milestone",
                "risk_level": "High",
                "description": "IBM and Google expected to reach 1000+ logical qubits. RSA-1024 theoretically breakable.",
                "status": "upcoming",
            },
            {
                "year": "2030",
                "event": "RSA-2048 at risk",
                "risk_level": "Critical",
                "description": "Quantum computers may approach capability to factor RSA-2048 keys. All RSA-dependent systems must have migrated.",
                "status": "upcoming",
            },
            {
                "year": "2032",
                "event": "ECC vulnerable",
                "risk_level": "Critical",
                "description": "Elliptic Curve Cryptography (P-256, secp256k1) breakable by quantum Shor's algorithm implementations.",
                "status": "upcoming",
            },
            {
                "year": "2035",
                "event": "Full quantum advantage",
                "risk_level": "Critical",
                "description": "Mature fault-tolerant quantum computers widely available. All classical public-key cryptography deprecated.",
                "status": "upcoming",
            },
        ]

    def get_recommendations(self) -> List[Dict[str, Any]]:
        return [
            {
                "priority": "Critical",
                "title": "Migrate ATM PIN encryption from 3DES to AES-256",
                "description": "3DES is already deprecated by NIST and provides only 112-bit effective key length. AES-256 is resistant to Grover's algorithm.",
                "estimated_effort": "18-24 months",
                "systems_affected": ["ATM Network"],
                "cost_estimate": "₹15-25 Crore",
            },
            {
                "priority": "Critical",
                "title": "Implement PQC for Core Banking inter-branch encryption",
                "description": "Replace RSA-2048 key exchange with CRYSTALS-Kyber (ML-KEM-768) for all Finacle inter-branch communication channels.",
                "estimated_effort": "12-18 months",
                "systems_affected": ["Core Banking (Finacle)", "NEFT/RTGS Settlement"],
                "cost_estimate": "₹30-50 Crore",
            },
            {
                "priority": "High",
                "title": "Deploy hybrid TLS certificates",
                "description": "Implement dual RSA + Dilithium X.509 certificates for all customer-facing web properties during the transition period.",
                "estimated_effort": "6-10 months",
                "systems_affected": ["Net Banking Portal", "Mobile Banking App", "Payment Gateway"],
                "cost_estimate": "₹8-15 Crore",
            },
            {
                "priority": "High",
                "title": "Establish quantum key distribution (QKD) pilot",
                "description": "Partner with C-DOT/DRDO for QKD pilot between data centres in Mumbai and Delhi for high-value RTGS settlements.",
                "estimated_effort": "24-36 months",
                "systems_affected": ["SWIFT Interface", "NEFT/RTGS Settlement"],
                "cost_estimate": "₹50-100 Crore",
            },
            {
                "priority": "Medium",
                "title": "Crypto-agility framework implementation",
                "description": "Build abstraction layer across all systems to enable hot-swapping of cryptographic algorithms without service disruption.",
                "estimated_effort": "12-18 months",
                "systems_affected": ["All systems"],
                "cost_estimate": "₹20-35 Crore",
            },
            {
                "priority": "Medium",
                "title": "Staff training and PQC competency building",
                "description": "Train 200+ engineers across IT and cybersecurity teams on post-quantum cryptography standards, implementation, and testing.",
                "estimated_effort": "6-12 months",
                "systems_affected": ["Organization-wide"],
                "cost_estimate": "₹2-5 Crore",
            },
        ]
