from sqlalchemy.orm import Session
from app.models.models import (
    User, Threat, FraudCase, Transaction, ScanResult,
    GraphNode, GraphEdge, Alert, QuantumMetric, ThreatIntel, SimulationResult
)
from app.core.security import get_password_hash
from datetime import datetime, timedelta, timezone

def utcnow():
    return datetime.now(timezone.utc)

def seed_db(db: Session):
    # Check if database is already seeded
    if db.query(User).filter(User.email == "admin@trustshield.ai").first():
        print("Database already seeded.")
        return

    print("Seeding database...")

    # 1. Create Default User
    admin = User(
        email="admin@trustshield.ai",
        full_name="Arjun Sharma",
        hashed_password=get_password_hash("admin123"),
        is_active=True
    )
    db.add(admin)
    db.commit()

    # 2. Seed Threats (10 categories, realistic Indian bank names/targets)
    threats = [
        Threat(
            title="APT-29 Infrastructure Targeting Indian Banking SWIFT Systems",
            description="Advanced persistent threat group APT-29 has been observed scanning Indian banking infrastructure for vulnerabilities in SWIFT gateways and net banking interfaces.",
            severity="critical",
            category="APT",
            source_ip="185.234.72.14",
            target="SWIFT Gateway Hub",
            status="active",
            ai_confidence=94.5,
            ai_explanation="This threat is classified as critical because APT-29 has a proven track record of successful cyber-heists. Scanning activity correlates with known C2 indicators.",
            indicators=["185.234.72.14", "c2-server-apt29.com", "SHA256: e3b0c442..."]
        ),
        Threat(
            title="Phishing Campaign targeting SBI Card Customers",
            description="Large-scale phishing campaign using fake domains resembling SBI Card portals to harvest internet banking credentials and OTPs.",
            severity="high",
            category="Phishing",
            source_ip="103.45.67.89",
            target="Customer Portal",
            status="investigating",
            ai_confidence=88.2,
            ai_explanation="The phishing kit uses high-fidelity logo replication and real-time credential relay mechanisms to bypass basic two-factor authentication.",
            indicators=["sbicard-secure-login.com", "sbi-kyc-verify.in"]
        ),
        Threat(
            title="Lazarus Ransomware targeting Payment Gateways",
            description="Lazarus Group variant ransomware targeting Windows-based database servers backing major UPI payment processing terminals.",
            severity="critical",
            category="Ransomware",
            source_ip="192.168.42.110",
            target="UPI DB Clusters",
            status="active",
            ai_confidence=91.0,
            ai_explanation="Observed payload signatures match Lazarus's HermeticWiper variant. Attack vector is suspected to be phishing email containing macro-enabled Excel document.",
            indicators=["malicious-excel.xls", "lazarus-payload.bin", "185.99.12.3"]
        ),
        Threat(
            title="SQL Injection Vulnerability in Mobile Banking Transfer API",
            description="Vulnerability in mobile banking endpoint /api/v2/transfer that could allow unauthorized beneficiary insertion and fund execution.",
            severity="high",
            category="Vulnerability",
            source_ip="Internal Scanner",
            target="Mobile Banking API",
            status="mitigated",
            ai_confidence=97.0,
            ai_explanation="Static and dynamic analysis confirmed blind SQL injection through the 'beneficiary_id' parameter. Remediation involves deploying parametrized queries.",
            indicators=["/api/v2/transfer", "beneficiary_id injection point"]
        ),
        Threat(
            title="Credential Stuffing Attack on Net Banking Endpoint",
            description="Automated credential stuffing targeting net banking customer login page, testing approximately 25,000 username/password combinations per hour.",
            severity="medium",
            category="Credential Stuffing",
            source_ip="14.98.34.55",
            target="Login Portal",
            status="mitigated",
            ai_confidence=85.0,
            ai_explanation="Correlated login failures from a single IP subnet. Bypassed by triggering automated CAPTCHA and IP-rate limiting controls.",
            indicators=["IP Block: 14.98.34.0/24", "Failed rate: 98.4%"]
        )
    ]
    for t in threats:
        db.add(t)

    # 3. Seed Fraud Cases (Indian names, INR values, diverse types)
    fraud_cases = [
        FraudCase(
            case_number="FR-2026-4521",
            victim_name="Rajesh Kumar",
            fraud_type="Digital Arrest Scam",
            amount=1200000.0,
            status="open",
            risk_score=96.0,
            channel="Phone Call",
            phone_number="+91 98765 43210",
            ai_explanation="Victim received a vishing call impersonating CBI officers demanding ₹12,00,000 to clear his Aadhaar identity. AI correlated the threat words 'cbi', 'arrest', and 'laundering' with the rapid transfer request.",
            ai_analysis={"flagged_words": ["cbi", "arrest", "court", "transfer immediately"], "caller_reputation": "dangerous", "urgency": "high"}
        ),
        FraudCase(
            case_number="FR-2026-4522",
            victim_name="Priya Sharma",
            fraud_type="UPI Scam",
            amount=485000.0,
            status="investigating",
            risk_score=89.0,
            channel="UPI",
            phone_number="+91 88765 43210",
            ai_explanation="Multiple rapid UPI transaction anomalies detected on new merchant accounts. Velocity analysis indicates social engineering push-payment scam.",
            ai_analysis={"velocity_minutes": 10, "transaction_count": 5, "merchant_status": "unverified"}
        ),
        FraudCase(
            case_number="FR-2026-4523",
            victim_name="Amit Patel",
            fraud_type="Fake Refund Scam",
            amount=250000.0,
            status="prevented",
            risk_score=92.0,
            channel="SMS + UPI",
            phone_number="+91 77654 32100",
            ai_explanation="SMS claim for tax refund matched suspicious template. Blocked at transaction initiation when customer scanned malicious refund QR code.",
            ai_analysis={"sms_sender": "TX-ITDEPT", "url_risk": 98.0, "qr_content": "upi://pay?pa=refund-claim@ybl"}
        ),
        FraudCase(
            case_number="FR-2026-4524",
            victim_name="Sneha Reddy",
            fraud_type="SIM Swap",
            amount=890000.0,
            status="confirmed",
            risk_score=95.0,
            channel="Mobile Banking",
            phone_number="+91 99887 76655",
            ai_explanation="Attacker hijacked the cellular connection via fraudulent SIM swap, then immediately reset the mobile banking password to withdraw ₹8,90,000.",
            ai_analysis={"network_carrier_event": "sim_swapped", "password_reset_minutes_after_sim": 4}
        )
    ]
    for fc in fraud_cases:
        db.add(fc)

    # 4. Seed Transactions (Mix of clean and flagged, INR amounts)
    transactions = [
        Transaction(
            transaction_id="TXN100001",
            account_holder="Rajesh Kumar",
            amount=1200000.0,
            type="debit",
            channel="RTGS",
            merchant="Escrow Safe CBI",
            upi_id=None,
            status="blocked",
            risk_score=96.0,
            is_fraudulent=True,
            timestamp=utcnow() - timedelta(minutes=15)
        ),
        Transaction(
            transaction_id="TXN100002",
            account_holder="Priya Sharma",
            amount=99000.0,
            type="debit",
            channel="UPI",
            merchant="Unverified Shop Owner",
            upi_id="merchant@ybl",
            status="completed",
            risk_score=89.0,
            is_fraudulent=True,
            timestamp=utcnow() - timedelta(hours=2)
        ),
        Transaction(
            transaction_id="TXN100003",
            account_holder="Amit Patel",
            amount=250000.0,
            type="debit",
            channel="UPI",
            merchant="Income Tax Refund",
            upi_id="refund-claim@ybl",
            status="blocked",
            risk_score=92.0,
            is_fraudulent=True,
            timestamp=utcnow() - timedelta(hours=4)
        ),
        Transaction(
            transaction_id="TXN100004",
            account_holder="Vikram Malhotra",
            amount=15000.0,
            type="debit",
            channel="UPI",
            merchant="Amazon Seller",
            upi_id="amazon@paytm",
            status="completed",
            risk_score=5.0,
            is_fraudulent=False,
            timestamp=utcnow() - timedelta(days=1)
        ),
        Transaction(
            transaction_id="TXN100005",
            account_holder="Sneha Reddy",
            amount=5000.0,
            type="credit",
            channel="IMPS",
            merchant="Salary Transfer",
            upi_id=None,
            status="completed",
            risk_score=2.0,
            is_fraudulent=False,
            timestamp=utcnow() - timedelta(days=2)
        )
    ]
    for tx in transactions:
        db.add(tx)

    # 5. Seed Graph Nodes
    nodes = [
        GraphNode(node_id="p1", node_type="phone", label="+91 98765 43210", risk_score=85.0, metadata_json={"owner": "Rajesh Kumar", "reported": 2}),
        GraphNode(node_id="p2", node_type="phone", label="+91 88765 43210", risk_score=92.0, metadata_json={"owner": "Mule Operator", "reported": 15}),
        GraphNode(node_id="u1", node_type="upi", label="scammer@ybl", risk_score=95.0, metadata_json={"bank": "Yes Bank", "status": "flagged"}),
        GraphNode(node_id="u2", node_type="upi", label="mule.acct@paytm", risk_score=88.0, metadata_json={"bank": "Paytm Bank", "status": "flagged"}),
        GraphNode(node_id="d1", node_type="device", label="Samsung SM-G998B", risk_score=80.0, metadata_json={"os": "Android 14", "imei": "35xxxxxxxx"}),
        GraphNode(node_id="b1", node_type="bank_account", label="HDFC xxxx1234", risk_score=65.0, metadata_json={"branch": "Andheri"}),
        GraphNode(node_id="v1", node_type="victim", label="Rajesh Kumar", risk_score=10.0, metadata_json={"city": "Mumbai"}),
        GraphNode(node_id="s1", node_type="suspect", label="Cyber Fraud Hub Jamtara", risk_score=98.0, metadata_json={"aliases": ["Cobra", "Boss"]})
    ]
    for n in nodes:
        db.add(n)

    # 6. Seed Graph Edges
    edges = [
        GraphEdge(source_node_id="s1", target_node_id="p1", edge_type="linked_to", weight=0.9),
        GraphEdge(source_node_id="p2", target_node_id="u1", edge_type="controls", weight=0.95),
        GraphEdge(source_node_id="p2", target_node_id="u2", edge_type="controls", weight=0.88),
        GraphEdge(source_node_id="p1", target_node_id="d1", edge_type="linked_device", weight=0.8),
        GraphEdge(source_node_id="u1", target_node_id="b1", edge_type="linked_account", weight=0.85),
        GraphEdge(source_node_id="v1", target_node_id="p1", edge_type="called_by", weight=0.7),
        GraphEdge(source_node_id="v1", target_node_id="u1", edge_type="transacted_to", weight=0.95)
    ]
    for e in edges:
        db.add(e)

    # 7. Seed Alerts
    alerts = [
        Alert(title="APT-29 SWIFT Probe Blocked", message="Malicious scanning from IP 185.234.72.14 blocked on SWIFT gateway.", severity="critical", alert_type="threat", is_read=False),
        Alert(title="UPI Velocity Flagged", message="Customer Priya Sharma flagged for 5 rapid transaction attempts.", severity="high", alert_type="fraud", is_read=False),
        Alert(title="SSL Certificate Expiring", message="Net Banking SSL certificate expires in 14 days.", severity="medium", alert_type="system", is_read=True),
        Alert(title="Emergency Block Activated", message="Account block triggered by user Arjun Sharma shake event.", severity="critical", alert_type="emergency", is_read=False)
    ]
    for a in alerts:
        db.add(a)

    # 8. Seed Quantum Metrics (System vulnerability assessment)
    quantum_metrics = [
        QuantumMetric(system_name="SWIFT Gateway Hub", algorithm="RSA-2048", key_size=2048, quantum_vulnerability_score=92.0, migration_status="in_progress", estimated_threat_date="2028", recommendation="Upgrade SWIFT transport channels to CRYSTALS-Dilithium signatures.", category="Payments"),
        QuantumMetric(system_name="Core Settlement DB", algorithm="RSA-4096", key_size=4096, quantum_vulnerability_score=78.0, migration_status="planning", estimated_threat_date="2030", recommendation="Upgrade data-at-rest keys to ML-KEM post-quantum exchange.", category="Database"),
        QuantumMetric(system_name="UPI Gateway", algorithm="ECC-P256", key_size=256, quantum_vulnerability_score=88.0, migration_status="in_progress", estimated_threat_date="2028", recommendation="Replace ECDSA UPI signatures with post-quantum CRYSTALS-Dilithium keys.", category="Mobile Banking")
    ]
    for qm in quantum_metrics:
        db.add(qm)

    # 9. Seed Threat Intelligence
    threat_intels = [
        ThreatIntel(indicator_type="ip", indicator_value="185.234.72.14", threat_type="APT C2 Server", confidence=95.0, source="CERT-In", first_seen=utcnow() - timedelta(days=30), last_seen=utcnow(), description="Confirmed command & control server for APT-29 banking campaign.", tags=["APT", "C2"]),
        ThreatIntel(indicator_type="domain", indicator_value="sbicard-secure-login.com", threat_type="Phishing Site", confidence=92.0, source="PhishTank", first_seen=utcnow() - timedelta(days=5), last_seen=utcnow(), description="Impersonates SBI credit card rewards login page.", tags=["phishing", "sbi"]),
        ThreatIntel(indicator_type="phone", indicator_value="+91 88765 43210", threat_type="Vishing Caller", confidence=96.0, source="Jamtara Police Taskforce", first_seen=utcnow() - timedelta(days=15), last_seen=utcnow(), description="High frequency scam number reported for digital arrest scams.", tags=["vishing", "digital arrest"])
    ]
    for ti in threat_intels:
        db.add(ti)

    # 10. Seed Simulation Results (Preloaded dashboard simulations)
    sim_result = SimulationResult(
        scenario_name="Digital Arrest Scam",
        scenario_type="Social Engineering",
        steps=[
            {"step": 1, "action": "Incoming call from +91 88765 43210", "risk": 15},
            {"step": 2, "action": "Caller claims to be Police Inspector Verma", "risk": 45},
            {"step": 3, "action": "Claims drug package linked to Aadhaar found", "risk": 72},
            {"step": 4, "action": "Demands transfer to safe escrow account", "risk": 96}
        ],
        detection_point=3,
        risk_scores={"initial": 15.0, "final": 96.0},
        outcome="blocked",
        ai_explanation="Scam call detected by voice transcription correlation engine. Authority impersonation coupled with financial demand matched digital arrest signature with 96% confidence.",
        duration_seconds=12.4
    )
    db.add(sim_result)

    db.commit()
    print("Database seeding completed.")
