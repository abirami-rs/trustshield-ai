import type {
  DashboardStats, LiveFeedEvent, Threat, FraudCase, Transaction,
  GraphData, QuantumMetric, ThreatIntel, SimulationScenario, SimulationStep,
  Alert, TimelinePoint, FamilyMember, ScamType, CallerVerifyResult, SMSVerifyResult,
  ConversationScoreResponse,
} from '../types';

// ============ DASHBOARD ============
export const demoDashboardStats: DashboardStats = {
  threats_blocked: 15847,
  fraud_prevented_amount: 24200000,
  active_alerts: 23,
  system_risk_score: 31,
  threats_trend: 12.5,
  fraud_trend: -8.3,
  alerts_trend: 5.2,
  risk_trend: -3.1,
};

export const demoTimeline: TimelinePoint[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return {
    date: d.toISOString().split('T')[0],
    critical: Math.floor(Math.random() * 5) + 1,
    high: Math.floor(Math.random() * 12) + 3,
    medium: Math.floor(Math.random() * 25) + 8,
    low: Math.floor(Math.random() * 40) + 15,
  };
});

export const demoLiveFeed: LiveFeedEvent[] = [
  { id: 'lf1', type: 'threat', severity: 'critical', title: 'APT-29 C2 Communication Detected', description: 'Outbound traffic to known C2 server 185.234.xx.xx blocked on SWIFT gateway', timestamp: new Date(Date.now() - 30000).toISOString(), source: 'Network IDS' },
  { id: 'lf2', type: 'fraud', severity: 'high', title: 'Suspicious UPI Transaction Blocked', description: 'Transaction of ₹4,85,000 to unverified merchant flagged — velocity anomaly detected', timestamp: new Date(Date.now() - 120000).toISOString(), source: 'Fraud Engine' },
  { id: 'lf3', type: 'scan', severity: 'medium', title: 'Phishing URL Detected in SMS', description: 'URL hxxps://sbi-secure-update[.]com detected in customer SMS — domain age 2 days', timestamp: new Date(Date.now() - 180000).toISOString(), source: 'SMS Scanner' },
  { id: 'lf4', type: 'alert', severity: 'high', title: 'Brute Force Attack on Admin Portal', description: '847 failed login attempts from IP 103.xx.xx.42 in last 5 minutes', timestamp: new Date(Date.now() - 300000).toISOString(), source: 'WAF' },
  { id: 'lf5', type: 'fraud', severity: 'critical', title: 'Digital Arrest Scam Detected', description: 'Live call intercepted — caller impersonating CBI officer demanding ₹12,00,000', timestamp: new Date(Date.now() - 420000).toISOString(), source: 'Voice AI' },
  { id: 'lf6', type: 'system', severity: 'info', title: 'AI Model Updated', description: 'Fraud detection model v3.7.2 deployed — 2.3% improvement in precision', timestamp: new Date(Date.now() - 600000).toISOString(), source: 'ML Pipeline' },
  { id: 'lf7', type: 'threat', severity: 'high', title: 'Credential Stuffing Attack', description: '12,000+ unique credential pairs tested against mobile banking API', timestamp: new Date(Date.now() - 900000).toISOString(), source: 'API Gateway' },
  { id: 'lf8', type: 'scan', severity: 'high', title: 'Malicious QR Code Blocked', description: 'QR code redirecting to fake SBI login page detected at Mumbai ATM cluster', timestamp: new Date(Date.now() - 1200000).toISOString(), source: 'QR Scanner' },
  { id: 'lf9', type: 'fraud', severity: 'medium', title: 'KYC Update Scam Attempt', description: 'SMS from +91-88xxx-xxxxx requesting KYC update via malicious link', timestamp: new Date(Date.now() - 1500000).toISOString(), source: 'SMS Analyzer' },
  { id: 'lf10', type: 'threat', severity: 'medium', title: 'Suspicious API Enumeration', description: 'Sequential endpoint probing detected from cloud provider IP range', timestamp: new Date(Date.now() - 1800000).toISOString(), source: 'API Monitor' },
  { id: 'lf11', type: 'alert', severity: 'critical', title: 'Insider Threat Detected', description: 'Employee account accessed 4,200 customer records outside business hours', timestamp: new Date(Date.now() - 2100000).toISOString(), source: 'UEBA' },
  { id: 'lf12', type: 'fraud', severity: 'high', title: 'Account Takeover Attempt', description: 'SIM swap detected for customer Priya Patel — account freeze initiated', timestamp: new Date(Date.now() - 2400000).toISOString(), source: 'SIM Monitor' },
  { id: 'lf13', type: 'system', severity: 'low', title: 'Certificate Expiry Warning', description: 'SSL certificate for payments.trustshield.ai expires in 14 days', timestamp: new Date(Date.now() - 3000000).toISOString(), source: 'Cert Monitor' },
  { id: 'lf14', type: 'threat', severity: 'high', title: 'Supply Chain Attack Vector', description: 'Compromised npm package detected in dependency tree — immediate patch required', timestamp: new Date(Date.now() - 3600000).toISOString(), source: 'SCA Scanner' },
  { id: 'lf15', type: 'fraud', severity: 'medium', title: 'Mule Account Activity', description: 'Account 4XXX-XXXX-1234 identified as money mule — ₹8,50,000 layered through 12 accounts', timestamp: new Date(Date.now() - 4200000).toISOString(), source: 'Graph Analytics' },
  { id: 'lf16', type: 'scan', severity: 'low', title: 'Clean URL Scan', description: 'Batch scan of 150 customer-reported URLs complete — 3 flagged for review', timestamp: new Date(Date.now() - 4800000).toISOString(), source: 'URL Scanner' },
  { id: 'lf17', type: 'threat', severity: 'critical', title: 'Zero-Day Exploit Attempt', description: 'CVE-2026-XXXX exploitation attempt on Oracle DB — WAF rule deployed', timestamp: new Date(Date.now() - 5400000).toISOString(), source: 'IPS' },
  { id: 'lf18', type: 'alert', severity: 'medium', title: 'Unusual Geolocation', description: 'Customer login from Lagos, Nigeria — 3 hours after Mumbai session', timestamp: new Date(Date.now() - 6000000).toISOString(), source: 'GeoIP Engine' },
  { id: 'lf19', type: 'fraud', severity: 'high', title: 'Courier Scam Pattern', description: 'Coordinated courier scam campaign detected — 45 customers targeted in Pune', timestamp: new Date(Date.now() - 7200000).toISOString(), source: 'Pattern Engine' },
  { id: 'lf20', type: 'system', severity: 'info', title: 'Threat Intel Feed Updated', description: '1,247 new IOCs ingested from CERT-In advisory', timestamp: new Date(Date.now() - 7800000).toISOString(), source: 'Threat Intel' },
];

// ============ THREATS ============
export const demoThreats: Threat[] = [
  { id: 't1', title: 'APT-29 Infrastructure Targeting Indian Banking', severity: 'critical', category: 'APT', status: 'active', source: 'CERT-In', confidence: 94, description: 'Advanced persistent threat group APT-29 has been observed scanning Indian banking infrastructure for vulnerabilities in SWIFT messaging systems.', indicators: ['185.234.72.xx', 'c2-server-apt29[.]com', 'SHA256: a1b2c3d4...'], recommendations: ['Block identified IPs at perimeter', 'Update SWIFT gateway signatures', 'Enable enhanced monitoring on transaction systems'], ai_explanation: 'This threat is classified as critical because APT-29 has a proven track record of successful attacks on financial institutions. The observed scanning patterns match known TTPs associated with their banking campaigns.', created_at: new Date(Date.now() - 3600000).toISOString(), updated_at: new Date(Date.now() - 1800000).toISOString() },
  { id: 't2', title: 'Phishing Campaign Targeting HDFC Customers', severity: 'high', category: 'Phishing', status: 'investigating', source: 'Internal Detection', confidence: 88, description: 'Large-scale phishing campaign using fake HDFC Bank domains to harvest credentials. Over 2,000 customers potentially targeted.', indicators: ['hdfc-secure-update[.]com', 'hdfc-banking-verify[.]in', 'IP: 103.45.xx.xx'], recommendations: ['Add domains to blocklist', 'Send customer advisory', 'Monitor for credential abuse'], ai_explanation: 'The phishing kit uses advanced techniques including real-time session hijacking and OTP interception. Similar infrastructure was used in attacks against other Indian banks in Q1 2026.', created_at: new Date(Date.now() - 7200000).toISOString(), updated_at: new Date(Date.now() - 3600000).toISOString() },
  { id: 't3', title: 'Ransomware Group Lazarus Targets Payment Processors', severity: 'critical', category: 'Ransomware', status: 'active', source: 'Threat Intel Feed', confidence: 91, description: 'Lazarus Group has shifted targeting to Indian payment processors and UPI infrastructure with custom ransomware variant.', indicators: ['ransom-payment[.]onion', 'lazarus-c2[.]xyz', 'Hash: ef5a6b7c...'], recommendations: ['Ensure offline backups verified', 'Patch all known Lazarus exploit vectors', 'Implement network segmentation review'], ai_explanation: 'Lazarus Group is a North Korean state-sponsored APT known for attacking financial systems. Their new variant specifically targets UPI settlement databases.', created_at: new Date(Date.now() - 14400000).toISOString(), updated_at: new Date(Date.now() - 7200000).toISOString() },
  { id: 't4', title: 'SQL Injection Vulnerability in Mobile Banking API', severity: 'high', category: 'Vulnerability', status: 'mitigated', source: 'Pen Test', confidence: 97, description: 'Critical SQL injection vulnerability discovered in mobile banking API endpoint /api/v2/transfer that could allow unauthorized fund transfers.', indicators: ['Endpoint: /api/v2/transfer', 'Parameter: beneficiary_id'], recommendations: ['Deploy WAF rule immediately', 'Patch API code', 'Review all similar endpoints'], ai_explanation: 'The vulnerability allows blind SQL injection through the beneficiary_id parameter. An attacker could potentially bypass authorization controls and initiate unauthorized transfers.', created_at: new Date(Date.now() - 86400000).toISOString(), updated_at: new Date(Date.now() - 43200000).toISOString() },
  { id: 't5', title: 'DDoS Attack on UPI Gateway', severity: 'medium', category: 'DDoS', status: 'resolved', source: 'NOC', confidence: 99, description: 'Volumetric DDoS attack reaching 45 Gbps targeting UPI settlement gateway. Mitigated by cloud scrubbing.', indicators: ['Attack vectors: UDP flood, DNS amplification', 'Peak: 45 Gbps', 'Source: Botnet (IoT devices)'], recommendations: ['Review DDoS protection thresholds', 'Update rate limiting', 'Document incident'], ai_explanation: 'The attack used a combination of UDP flood and DNS amplification techniques. Traffic analysis shows it originated from a botnet of compromised IoT devices primarily in Southeast Asia.', created_at: new Date(Date.now() - 172800000).toISOString(), updated_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 't6', title: 'Insider Data Exfiltration Alert', severity: 'critical', category: 'Insider Threat', status: 'investigating', source: 'UEBA', confidence: 82, description: 'Employee in Treasury department downloaded 4,200 customer records including PAN and Aadhaar details outside business hours.', indicators: ['User: emp_id_4521', 'Time: 02:30 IST', 'Volume: 4,200 records'], recommendations: ['Suspend user access immediately', 'Conduct forensic investigation', 'Notify compliance team'], ai_explanation: 'The UEBA system detected anomalous behavior: this employee typically accesses 50-100 records during business hours. The 4,200 record download at 2:30 AM represents a 40x deviation from baseline.', created_at: new Date(Date.now() - 10800000).toISOString(), updated_at: new Date(Date.now() - 5400000).toISOString() },
  { id: 't7', title: 'Man-in-the-Middle Attack on IMPS Channel', severity: 'high', category: 'Network Attack', status: 'active', source: 'Network Monitor', confidence: 76, description: 'Potential MITM attack detected on IMPS transaction channel. Suspicious certificate presented during TLS handshake.', indicators: ['Rogue cert CN: imps-gateway.bank', 'IP: 14.98.xx.xx', 'Affected sessions: ~340'], recommendations: ['Force certificate re-validation', 'Alert affected customers', 'Implement certificate pinning'], ai_explanation: 'A rogue certificate was detected during TLS handshake analysis. The certificate appears to be issued by a non-standard CA and was observed interceding in approximately 340 IMPS sessions.', created_at: new Date(Date.now() - 21600000).toISOString(), updated_at: new Date(Date.now() - 10800000).toISOString() },
  { id: 't8', title: 'Cryptojacking on Server Farm', severity: 'medium', category: 'Malware', status: 'resolved', source: 'Endpoint Protection', confidence: 95, description: 'Cryptocurrency mining malware detected on 3 servers in the Mumbai data center. Resource utilization spiked to 98%.', indicators: ['Mining pool: xmr-pool.minexxx.com', 'Affected servers: SRV-MUM-045, 046, 047'], recommendations: ['Reimage affected servers', 'Review access controls', 'Deploy EDR update'], ai_explanation: 'XMRig cryptocurrency miner was deployed via a compromised admin credential. The malware was configured to mine Monero and connect to an external mining pool, consuming significant CPU resources.', created_at: new Date(Date.now() - 259200000).toISOString(), updated_at: new Date(Date.now() - 172800000).toISOString() },
];

// ============ THREAT INTEL ============
export const demoThreatIntel: ThreatIntel[] = [
  { id: 'ti1', type: 'ip', value: '185.234.72.14', risk_score: 95, source: 'CERT-In', first_seen: '2026-06-15', last_seen: '2026-07-16', tags: ['APT-29', 'C2', 'banking'], description: 'Known C2 server for APT-29 banking campaign' },
  { id: 'ti2', type: 'domain', value: 'sbi-secure-update.com', risk_score: 92, source: 'Internal', first_seen: '2026-07-14', last_seen: '2026-07-16', tags: ['phishing', 'SBI', 'credential-harvest'], description: 'Phishing domain impersonating SBI' },
  { id: 'ti3', type: 'hash', value: 'a1b2c3d4e5f67890abcdef1234567890abcdef12', risk_score: 88, source: 'VirusTotal', first_seen: '2026-07-10', last_seen: '2026-07-15', tags: ['ransomware', 'lazarus'], description: 'Lazarus Group custom ransomware payload' },
  { id: 'ti4', type: 'domain', value: 'hdfc-banking-verify.in', risk_score: 90, source: 'PhishTank', first_seen: '2026-07-12', last_seen: '2026-07-16', tags: ['phishing', 'HDFC', 'OTP-intercept'], description: 'HDFC credential harvesting with real-time OTP relay' },
  { id: 'ti5', type: 'ip', value: '103.45.67.89', risk_score: 78, source: 'AbuseIPDB', first_seen: '2026-06-01', last_seen: '2026-07-16', tags: ['brute-force', 'scanner'], description: 'Prolific brute-force attacker targeting Indian banks' },
  { id: 'ti6', type: 'phone', value: '+91-88765-43210', risk_score: 96, source: 'Community Reports', first_seen: '2026-07-01', last_seen: '2026-07-16', tags: ['digital-arrest', 'scam', 'CBI-impersonation'], description: 'Phone number used in digital arrest scam impersonating CBI' },
  { id: 'ti7', type: 'email', value: 'support@kyc-update-rbi.com', risk_score: 85, source: 'Spam Trap', first_seen: '2026-07-08', last_seen: '2026-07-15', tags: ['phishing', 'KYC', 'RBI-impersonation'], description: 'Fake RBI email used in KYC update scam' },
  { id: 'ti8', type: 'domain', value: 'paytm-refund-claim.xyz', risk_score: 91, source: 'Internal', first_seen: '2026-07-13', last_seen: '2026-07-16', tags: ['phishing', 'refund-scam', 'Paytm'], description: 'Fake Paytm refund portal stealing payment credentials' },
  { id: 'ti9', type: 'ip', value: '14.98.34.55', risk_score: 72, source: 'Shodan', first_seen: '2026-07-11', last_seen: '2026-07-16', tags: ['MITM', 'rogue-cert'], description: 'IP associated with MITM attacks using rogue certificates' },
  { id: 'ti10', type: 'hash', value: 'deadbeef1234567890abcdef0987654321fedcba', risk_score: 80, source: 'MalwareBazaar', first_seen: '2026-07-09', last_seen: '2026-07-14', tags: ['trojan', 'banking', 'android'], description: 'Android banking trojan targeting Indian banking apps' },
];

// ============ FRAUD CASES ============
export const demoFraudCases: FraudCase[] = [
  { id: 'fc1', case_number: 'FR-2026-4521', type: 'Digital Arrest Scam', status: 'open', victim_name: 'Rajesh Kumar', victim_phone: '+91 97834 56789', amount: 1200000, currency: 'INR', risk_score: 96, channel: 'Phone Call', ai_explanation: 'The caller impersonated a CBI officer and threatened the victim with arrest for alleged money laundering. The victim was coerced into transferring ₹12,00,000 to a "safe account". AI detected urgency manipulation patterns, authority impersonation, and financial coercion in the call transcript.', features: [{ feature: 'Authority Impersonation', contribution: 0.35, direction: 'positive' }, { feature: 'Urgency Language', contribution: 0.28, direction: 'positive' }, { feature: 'Threat of Arrest', contribution: 0.22, direction: 'positive' }, { feature: 'Large Transaction', contribution: 0.15, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 7200000).toISOString(), event: 'Call Received', details: 'Victim received call from +91-88xxx claiming to be CBI' }, { timestamp: new Date(Date.now() - 5400000).toISOString(), event: 'Threat Issued', details: 'Caller threatened arrest for money laundering' }, { timestamp: new Date(Date.now() - 3600000).toISOString(), event: 'Transfer Initiated', details: 'Victim initiated ₹12,00,000 transfer to provided account' }, { timestamp: new Date(Date.now() - 3300000).toISOString(), event: 'AI Alert Triggered', details: 'TrustShield AI flagged transaction with 96% fraud probability' }], created_at: new Date(Date.now() - 7200000).toISOString(), updated_at: new Date(Date.now() - 1800000).toISOString() },
  { id: 'fc2', case_number: 'FR-2026-4522', type: 'UPI Fraud', status: 'investigating', victim_name: 'Priya Sharma', victim_phone: '+91 98234 11234', amount: 485000, currency: 'INR', risk_score: 89, channel: 'UPI', ai_explanation: 'Multiple rapid UPI transactions detected from the victim\'s account to an unverified merchant. The pattern suggests authorized push payment fraud where the victim was socially engineered into making payments.', features: [{ feature: 'Transaction Velocity', contribution: 0.32, direction: 'positive' }, { feature: 'New Beneficiary', contribution: 0.25, direction: 'positive' }, { feature: 'Amount Pattern', contribution: 0.23, direction: 'positive' }, { feature: 'Time of Day', contribution: 0.10, direction: 'positive' }, { feature: 'Account History', contribution: -0.10, direction: 'negative' }], timeline: [{ timestamp: new Date(Date.now() - 14400000).toISOString(), event: 'First Transaction', details: '₹99,000 UPI payment to merchant@ybl' }, { timestamp: new Date(Date.now() - 13800000).toISOString(), event: 'Second Transaction', details: '₹99,000 UPI payment to merchant@ybl' }, { timestamp: new Date(Date.now() - 13200000).toISOString(), event: 'Alert Generated', details: 'Velocity anomaly detected — 2 large transactions in 10 minutes' }], created_at: new Date(Date.now() - 14400000).toISOString(), updated_at: new Date(Date.now() - 7200000).toISOString() },
  { id: 'fc3', case_number: 'FR-2026-4523', type: 'Phishing', status: 'resolved', victim_name: 'Amit Patel', victim_phone: '+91 87654 32100', amount: 250000, currency: 'INR', risk_score: 78, channel: 'SMS + Web', ai_explanation: 'Victim clicked on a phishing link in an SMS that mimicked SBI\'s KYC update page. Credentials were harvested and used within 3 minutes to initiate an NEFT transfer.', features: [{ feature: 'Phishing URL Match', contribution: 0.40, direction: 'positive' }, { feature: 'Rapid Credential Use', contribution: 0.30, direction: 'positive' }, { feature: 'New Device Login', contribution: 0.20, direction: 'positive' }, { feature: 'Transfer to New Account', contribution: 0.10, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 86400000).toISOString(), event: 'SMS Received', details: 'Phishing SMS claiming KYC expiry' }, { timestamp: new Date(Date.now() - 85800000).toISOString(), event: 'Link Clicked', details: 'Victim visited hxxps://sbi-kyc-update.com' }, { timestamp: new Date(Date.now() - 85200000).toISOString(), event: 'Credentials Stolen', details: 'Login credentials and OTP captured' }, { timestamp: new Date(Date.now() - 84600000).toISOString(), event: 'Transfer Blocked', details: 'AI blocked ₹2,50,000 NEFT transfer attempt' }], created_at: new Date(Date.now() - 86400000).toISOString(), updated_at: new Date(Date.now() - 43200000).toISOString() },
  { id: 'fc4', case_number: 'FR-2026-4524', type: 'SIM Swap', status: 'escalated', victim_name: 'Sneha Reddy', victim_phone: '+91 99887 76655', amount: 890000, currency: 'INR', risk_score: 92, channel: 'Mobile Banking', ai_explanation: 'SIM swap was detected when the victim\'s phone suddenly lost network connectivity. Within 15 minutes, the attacker used the new SIM to reset banking password and initiate transfers totaling ₹8,90,000.', features: [{ feature: 'SIM Change Event', contribution: 0.38, direction: 'positive' }, { feature: 'Password Reset', contribution: 0.28, direction: 'positive' }, { feature: 'Rapid Withdrawals', contribution: 0.24, direction: 'positive' }, { feature: 'New Location', contribution: 0.10, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 172800000).toISOString(), event: 'SIM Swap Detected', details: 'Carrier reported SIM change for +91 99887 76655' }, { timestamp: new Date(Date.now() - 172200000).toISOString(), event: 'Password Reset', details: 'Banking password reset via SMS OTP' }, { timestamp: new Date(Date.now() - 171600000).toISOString(), event: 'Transfer Attempt', details: '₹8,90,000 IMPS transfer initiated' }], created_at: new Date(Date.now() - 172800000).toISOString(), updated_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 'fc5', case_number: 'FR-2026-4525', type: 'Investment Scam', status: 'open', victim_name: 'Vikram Singh', victim_phone: '+91 77665 54433', amount: 3500000, currency: 'INR', risk_score: 85, channel: 'WhatsApp + UPI', ai_explanation: 'Victim was lured through a WhatsApp group promising 40% monthly returns on crypto investment. Initial small returns were paid to build trust before the victim invested ₹35,00,000.', features: [{ feature: 'Unrealistic Returns', contribution: 0.35, direction: 'positive' }, { feature: 'Social Engineering Pattern', contribution: 0.30, direction: 'positive' }, { feature: 'Escalating Amounts', contribution: 0.25, direction: 'positive' }, { feature: 'Crypto Context', contribution: 0.10, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 604800000).toISOString(), event: 'Added to Group', details: 'Victim added to "Premium Crypto Traders" WhatsApp group' }, { timestamp: new Date(Date.now() - 518400000).toISOString(), event: 'Small Investment', details: '₹50,000 initial investment, ₹20,000 "return" received' }, { timestamp: new Date(Date.now() - 259200000).toISOString(), event: 'Large Investment', details: '₹35,00,000 transferred via multiple UPI payments' }], created_at: new Date(Date.now() - 604800000).toISOString(), updated_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 'fc6', case_number: 'FR-2026-4526', type: 'KYC Scam', status: 'resolved', victim_name: 'Meera Nair', victim_phone: '+91 88776 65544', amount: 175000, currency: 'INR', risk_score: 74, channel: 'SMS + Phone', ai_explanation: 'Victim received an SMS claiming their bank KYC was expiring, followed by a phone call from someone impersonating a bank official who guided them through a fake KYC update process that captured their credentials.', features: [{ feature: 'KYC Urgency Pattern', contribution: 0.32, direction: 'positive' }, { feature: 'Call Following SMS', contribution: 0.28, direction: 'positive' }, { feature: 'Credential Capture', contribution: 0.25, direction: 'positive' }, { feature: 'Amount Pattern', contribution: 0.15, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 345600000).toISOString(), event: 'SMS Received', details: 'Fake KYC expiry SMS from HDFC-KYC' }, { timestamp: new Date(Date.now() - 345000000).toISOString(), event: 'Call Received', details: 'Follow-up call from +91-70xxx-xxxxx' }], created_at: new Date(Date.now() - 345600000).toISOString(), updated_at: new Date(Date.now() - 172800000).toISOString() },
  { id: 'fc7', case_number: 'FR-2026-4527', type: 'Courier Scam', status: 'investigating', victim_name: 'Arjun Deshmukh', victim_phone: '+91 99001 12233', amount: 650000, currency: 'INR', risk_score: 81, channel: 'Phone Call', ai_explanation: 'Victim was told a courier package in their name was seized with illegal contents. Caller impersonated customs officer and demanded payment to avoid legal action.', features: [{ feature: 'Authority Impersonation', contribution: 0.33, direction: 'positive' }, { feature: 'Fear Tactics', contribution: 0.30, direction: 'positive' }, { feature: 'Urgency', contribution: 0.22, direction: 'positive' }, { feature: 'Payment Demand', contribution: 0.15, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 432000000).toISOString(), event: 'Scam Call', details: 'Call claiming seized courier package' }], created_at: new Date(Date.now() - 432000000).toISOString(), updated_at: new Date(Date.now() - 259200000).toISOString() },
  { id: 'fc8', case_number: 'FR-2026-4528', type: 'Account Takeover', status: 'open', victim_name: 'Kavita Joshi', victim_phone: '+91 88665 44332', amount: 720000, currency: 'INR', risk_score: 90, channel: 'Net Banking', ai_explanation: 'Credential compromise through malware on victim\'s device led to full account takeover. Attacker changed registered mobile number and email before initiating transfers.', features: [{ feature: 'Malware Detected', contribution: 0.35, direction: 'positive' }, { feature: 'Profile Changes', contribution: 0.30, direction: 'positive' }, { feature: 'Multiple Transfers', contribution: 0.25, direction: 'positive' }, { feature: 'New Device', contribution: 0.10, direction: 'positive' }], timeline: [{ timestamp: new Date(Date.now() - 518400000).toISOString(), event: 'Malware Installed', details: 'Banking trojan installed via fake app' }], created_at: new Date(Date.now() - 518400000).toISOString(), updated_at: new Date(Date.now() - 172800000).toISOString() },
];

// ============ TRANSACTIONS (for charts) ============
export const demoTransactions: Transaction[] = Array.from({ length: 100 }, (_, i) => {
  const names = ['Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Reddy', 'Vikram Singh', 'Meera Nair', 'Arjun Deshmukh', 'Kavita Joshi', 'Ravi Gupta', 'Pooja Mehta'];
  const merchants = ['merchant@ybl', 'shop.owner@paytm', 'grocery@sbi', 'fuel@icici', 'electric@hdfc', 'rent@axis', 'food@kotak', 'travel@bob', 'medical@pnb', 'insurance@lic'];
  const types = ['UPI', 'NEFT', 'IMPS', 'RTGS', 'Card'];
  const isAnomaly = Math.random() < 0.15;
  return {
    id: `tx${i + 1}`,
    sender: names[i % 10],
    receiver: merchants[i % 10],
    amount: isAnomaly ? Math.floor(Math.random() * 900000) + 100000 : Math.floor(Math.random() * 50000) + 500,
    currency: 'INR',
    type: types[i % 5],
    channel: types[i % 5],
    status: isAnomaly ? (Math.random() < 0.5 ? 'flagged' : 'blocked') : 'completed',
    risk_score: isAnomaly ? Math.floor(Math.random() * 40) + 60 : Math.floor(Math.random() * 30),
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    location: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad', 'Jaipur', 'Lucknow'][i % 10],
  };
});

// ============ GRAPH DATA ============
export const demoGraphData: GraphData = {
  nodes: [
    { id: 'p1', label: '+91 98765 43210', type: 'phone', risk_score: 85, metadata: { owner: 'Suspect A', location: 'Mumbai' } },
    { id: 'p2', label: '+91 88765 43210', type: 'phone', risk_score: 92, metadata: { owner: 'Suspect B', location: 'Delhi' } },
    { id: 'p3', label: '+91 77654 32100', type: 'phone', risk_score: 45, metadata: { owner: 'Unknown', location: 'Pune' } },
    { id: 'u1', label: 'scammer@ybl', type: 'upi', risk_score: 95, metadata: { bank: 'Yes Bank', status: 'flagged' } },
    { id: 'u2', label: 'mule.acct@paytm', type: 'upi', risk_score: 88, metadata: { bank: 'Paytm Payments Bank', status: 'flagged' } },
    { id: 'u3', label: 'layering@icici', type: 'upi', risk_score: 78, metadata: { bank: 'ICICI Bank', status: 'active' } },
    { id: 'u4', label: 'final.dest@hdfc', type: 'upi', risk_score: 70, metadata: { bank: 'HDFC Bank', status: 'active' } },
    { id: 'd1', label: 'Samsung SM-G998B', type: 'device', risk_score: 80, metadata: { os: 'Android 14', imei: '35xxxxxxxx' } },
    { id: 'd2', label: 'iPhone 15 Pro', type: 'device', risk_score: 30, metadata: { os: 'iOS 18', imei: '35xxxxxxxx' } },
    { id: 'b1', label: 'HDFC xxxx1234', type: 'bank_account', risk_score: 65, metadata: { bank: 'HDFC Bank', branch: 'Andheri' } },
    { id: 'b2', label: 'SBI xxxx5678', type: 'bank_account', risk_score: 55, metadata: { bank: 'SBI', branch: 'Connaught Place' } },
    { id: 'b3', label: 'AXIS xxxx9012', type: 'bank_account', risk_score: 72, metadata: { bank: 'Axis Bank', branch: 'MG Road' } },
    { id: 'v1', label: 'Rajesh Kumar', type: 'victim', risk_score: 10, metadata: { age: 45, city: 'Mumbai' } },
    { id: 'v2', label: 'Priya Sharma', type: 'victim', risk_score: 15, metadata: { age: 32, city: 'Delhi' } },
    { id: 'v3', label: 'Amit Patel', type: 'victim', risk_score: 12, metadata: { age: 55, city: 'Ahmedabad' } },
    { id: 's1', label: 'Suspect Ring Leader', type: 'suspect', risk_score: 98, metadata: { alias: 'Cobra', wanted: true } },
    { id: 's2', label: 'Suspect Operator', type: 'suspect', risk_score: 90, metadata: { alias: 'Handler', wanted: true } },
    { id: 'p4', label: '+91 66543 21000', type: 'phone', risk_score: 35, metadata: { owner: 'Courier service', location: 'Bangalore' } },
    { id: 'u5', label: 'legit.shop@sbi', type: 'upi', risk_score: 15, metadata: { bank: 'SBI', status: 'verified' } },
    { id: 'b4', label: 'PNB xxxx3456', type: 'bank_account', risk_score: 82, metadata: { bank: 'PNB', branch: 'Nehru Place' } },
  ],
  edges: [
    { source: 's1', target: 'p1', type: 'uses_phone', weight: 0.95 },
    { source: 's1', target: 'u1', type: 'controls_upi', weight: 0.92 },
    { source: 's2', target: 'p2', type: 'uses_phone', weight: 0.88 },
    { source: 's2', target: 'u2', type: 'controls_upi', weight: 0.85 },
    { source: 'p1', target: 'd1', type: 'linked_device', weight: 0.90 },
    { source: 'u1', target: 'b1', type: 'linked_account', weight: 0.88 },
    { source: 'u2', target: 'b2', type: 'linked_account', weight: 0.82 },
    { source: 'u3', target: 'b3', type: 'linked_account', weight: 0.75 },
    { source: 'v1', target: 'u1', type: 'sent_money', weight: 0.95, label: '₹12,00,000' },
    { source: 'v2', target: 'u2', type: 'sent_money', weight: 0.88, label: '₹4,85,000' },
    { source: 'v3', target: 'u1', type: 'sent_money', weight: 0.80, label: '₹2,50,000' },
    { source: 'u1', target: 'u3', type: 'money_flow', weight: 0.90, label: '₹8,50,000' },
    { source: 'u3', target: 'u4', type: 'money_flow', weight: 0.85, label: '₹7,20,000' },
    { source: 'u2', target: 'u3', type: 'money_flow', weight: 0.78, label: '₹3,50,000' },
    { source: 's1', target: 's2', type: 'associated', weight: 0.95 },
    { source: 'p1', target: 'v1', type: 'called', weight: 0.70, label: '3 calls' },
    { source: 'p2', target: 'v2', type: 'called', weight: 0.65, label: '5 calls' },
    { source: 'p1', target: 'v3', type: 'called', weight: 0.60, label: '2 calls' },
    { source: 'b1', target: 'b4', type: 'transfer', weight: 0.72, label: '₹5,00,000' },
    { source: 'd1', target: 'p2', type: 'shared_device', weight: 0.55 },
    { source: 'u4', target: 'b4', type: 'linked_account', weight: 0.68 },
    { source: 'p3', target: 'd2', type: 'linked_device', weight: 0.40 },
    { source: 'p4', target: 'u5', type: 'legitimate', weight: 0.20 },
  ],
};

// ============ QUANTUM METRICS ============
export const demoQuantumMetrics: QuantumMetric[] = [
  { id: 'q1', system_name: 'SWIFT Messaging Gateway', algorithm: 'RSA-2048', key_size: 2048, vulnerability_score: 92, migration_status: 'in_progress', migration_progress: 35, estimated_completion: '2027-Q2', risk_level: 'critical', recommendation: 'Migrate to CRYSTALS-Dilithium for digital signatures immediately' },
  { id: 'q2', system_name: 'Core Banking System', algorithm: 'RSA-4096', key_size: 4096, vulnerability_score: 78, migration_status: 'planning', migration_progress: 15, estimated_completion: '2028-Q1', risk_level: 'high', recommendation: 'Begin migration planning to ML-KEM (FIPS 203) for key encapsulation' },
  { id: 'q3', system_name: 'UPI Payment Engine', algorithm: 'ECC-P256', key_size: 256, vulnerability_score: 88, migration_status: 'in_progress', migration_progress: 45, estimated_completion: '2027-Q3', risk_level: 'critical', recommendation: 'Replace ECDSA with CRYSTALS-Dilithium; ECC is fully broken by quantum computers' },
  { id: 'q4', system_name: 'Mobile Banking App', algorithm: 'AES-256', key_size: 256, vulnerability_score: 25, migration_status: 'completed', migration_progress: 100, estimated_completion: 'Complete', risk_level: 'low', recommendation: 'AES-256 provides adequate quantum resistance (Grover reduces to 128-bit effective)' },
  { id: 'q5', system_name: 'Internet Banking Portal', algorithm: 'TLS 1.3 (ECDHE)', key_size: 256, vulnerability_score: 82, migration_status: 'planning', migration_progress: 20, estimated_completion: '2027-Q4', risk_level: 'high', recommendation: 'Implement hybrid key exchange with ML-KEM alongside ECDHE' },
  { id: 'q6', system_name: 'Card Payment Network', algorithm: 'RSA-2048', key_size: 2048, vulnerability_score: 90, migration_status: 'not_started', migration_progress: 0, estimated_completion: '2028-Q2', risk_level: 'critical', recommendation: 'Urgent: Begin migration to post-quantum algorithms for card transaction signing' },
  { id: 'q7', system_name: 'ATM Network', algorithm: 'Triple-DES', key_size: 168, vulnerability_score: 95, migration_status: 'in_progress', migration_progress: 55, estimated_completion: '2027-Q1', risk_level: 'critical', recommendation: 'Triple-DES is already weak; migrate to AES-256 as interim, then ML-KEM' },
  { id: 'q8', system_name: 'Customer Database Encryption', algorithm: 'AES-128', key_size: 128, vulnerability_score: 45, migration_status: 'planning', migration_progress: 10, estimated_completion: '2027-Q4', risk_level: 'medium', recommendation: 'Upgrade to AES-256; current AES-128 reduced to 64-bit effective by Grover\'s algorithm' },
  { id: 'q9', system_name: 'Email Security (S/MIME)', algorithm: 'RSA-2048', key_size: 2048, vulnerability_score: 85, migration_status: 'not_started', migration_progress: 0, estimated_completion: '2028-Q3', risk_level: 'high', recommendation: 'Transition to SPHINCS+ for digital signatures in email communications' },
  { id: 'q10', system_name: 'API Gateway (mTLS)', algorithm: 'ECC-P384', key_size: 384, vulnerability_score: 80, migration_status: 'planning', migration_progress: 25, estimated_completion: '2027-Q4', risk_level: 'high', recommendation: 'Implement hybrid certificates with both ECC and ML-DSA' },
  { id: 'q11', system_name: 'HSM Key Storage', algorithm: 'RSA-4096', key_size: 4096, vulnerability_score: 72, migration_status: 'in_progress', migration_progress: 40, estimated_completion: '2027-Q3', risk_level: 'high', recommendation: 'Upgrade HSM firmware to support PQC algorithms' },
  { id: 'q12', system_name: 'Blockchain Ledger', algorithm: 'SHA-256 + ECDSA', key_size: 256, vulnerability_score: 70, migration_status: 'planning', migration_progress: 5, estimated_completion: '2028-Q4', risk_level: 'high', recommendation: 'Evaluate quantum-resistant signature schemes for blockchain consensus' },
  { id: 'q13', system_name: 'VPN Infrastructure', algorithm: 'IKEv2 + RSA-2048', key_size: 2048, vulnerability_score: 88, migration_status: 'in_progress', migration_progress: 30, estimated_completion: '2027-Q2', risk_level: 'critical', recommendation: 'Deploy ML-KEM for IKEv2 key exchange' },
  { id: 'q14', system_name: 'Document Signing System', algorithm: 'DSA-2048', key_size: 2048, vulnerability_score: 86, migration_status: 'not_started', migration_progress: 0, estimated_completion: '2028-Q1', risk_level: 'high', recommendation: 'Replace DSA with CRYSTALS-Dilithium for document signing' },
  { id: 'q15', system_name: 'Biometric Auth System', algorithm: 'AES-256 + HMAC-SHA256', key_size: 256, vulnerability_score: 20, migration_status: 'completed', migration_progress: 100, estimated_completion: 'Complete', risk_level: 'low', recommendation: 'Current implementation is quantum-resistant. Continue monitoring NIST guidelines.' },
];

// ============ SIMULATION SCENARIOS ============
export const demoSimulationScenarios: SimulationScenario[] = [
  { id: 'sim1', name: 'Digital Arrest Scam', description: 'Simulate a digital arrest scam where the caller impersonates a law enforcement officer and threatens the victim with immediate arrest.', difficulty: 'hard', category: 'Social Engineering', icon: 'Phone',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'Incoming call from +91-88xxx-xxxxx', ai_analysis: 'New unknown number detected. Checking against threat database...', risk_score: 15, detection_point: false },
      { step_number: 2, timestamp: '00:15', event: 'Caller identifies as "Inspector Verma from CBI Cyber Crime Division"', ai_analysis: 'Authority impersonation detected. Risk elevated — CBI does not make such calls.', risk_score: 45, detection_point: false },
      { step_number: 3, timestamp: '01:30', event: '"Your Aadhaar is linked to a money laundering case. FIR #CR/2026/4521 filed."', ai_analysis: 'Fake case number pattern detected. Urgency manipulation language identified.', risk_score: 72, detection_point: false },
      { step_number: 4, timestamp: '03:00', event: '"You must transfer ₹12,00,000 to a Supreme Court escrow account immediately or face arrest."', ai_analysis: '🚨 ALERT: Financial coercion detected! No legitimate authority demands immediate money transfer. This is a confirmed scam pattern.', risk_score: 96, detection_point: true },
      { step_number: 5, timestamp: '03:15', event: 'TrustShield AI blocks the transaction and alerts the user', ai_analysis: 'Transaction blocked. Emergency alert sent. Call recording preserved for investigation.', risk_score: 96, detection_point: false },
    ]
  },
  { id: 'sim2', name: 'KYC Update Fraud', description: 'Simulate a KYC update scam using a combination of SMS phishing and follow-up phone call.', difficulty: 'medium', category: 'Phishing', icon: 'Mail',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'SMS received: "Dear Customer, your KYC is expiring today. Update immediately: http://sbi-kyc-update.com"', ai_analysis: 'SMS received from non-banking number. URL domain analysis in progress...', risk_score: 35, detection_point: false },
      { step_number: 2, timestamp: '00:05', event: 'URL analysis: Domain registered 2 days ago, hosting in Russia, no SSL EV cert', ai_analysis: '⚠️ Phishing indicators: New domain, foreign hosting, no legitimate banking certification.', risk_score: 68, detection_point: true },
      { step_number: 3, timestamp: '00:30', event: 'Follow-up call: "This is SBI support. Did you receive the KYC update SMS?"', ai_analysis: 'Coordinated SMS+Call pattern detected — classic KYC scam technique.', risk_score: 85, detection_point: false },
      { step_number: 4, timestamp: '01:00', event: 'Caller requests OTP sent to phone', ai_analysis: '🚨 OTP solicitation detected! Banks never ask for OTP over phone.', risk_score: 95, detection_point: false },
    ]
  },
  { id: 'sim3', name: 'UPI Collect Fraud', description: 'Simulate a UPI collect request scam where the victim is tricked into approving a debit request.', difficulty: 'easy', category: 'UPI Fraud', icon: 'Smartphone',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'OLX listing for second-hand laptop. Buyer contacts seller.', ai_analysis: 'Marketplace transaction monitoring initiated.', risk_score: 10, detection_point: false },
      { step_number: 2, timestamp: '05:00', event: '"I\'m sending ₹25,000 via UPI. Please accept the request."', ai_analysis: 'UPI collect request detected. Monitoring for reversed flow...', risk_score: 30, detection_point: false },
      { step_number: 3, timestamp: '05:30', event: 'UPI COLLECT request for ₹25,000 received (money goes FROM victim)', ai_analysis: '🚨 Reverse UPI fraud detected! Collect request will DEBIT money, not credit it.', risk_score: 88, detection_point: true },
      { step_number: 4, timestamp: '05:45', event: 'TrustShield AI shows warning: "This will DEBIT ₹25,000 from your account"', ai_analysis: 'User warned. Transaction paused pending confirmation.', risk_score: 88, detection_point: false },
    ]
  },
  { id: 'sim4', name: 'Investment Scam', description: 'Simulate a cryptocurrency investment scam with initial "profit" payouts to build trust.', difficulty: 'hard', category: 'Financial Fraud', icon: 'TrendingUp',
    steps: [
      { step_number: 1, timestamp: 'Day 1', event: 'Added to "Elite Crypto Traders" WhatsApp group with 200+ members', ai_analysis: 'Group monitoring activated. Multiple fake testimonials detected.', risk_score: 20, detection_point: false },
      { step_number: 2, timestamp: 'Day 3', event: 'Admin posts: "We guarantee 40% monthly returns. Join our premium plan."', ai_analysis: '⚠️ Unrealistic return promises detected (40% monthly = 5700% annual).', risk_score: 55, detection_point: false },
      { step_number: 3, timestamp: 'Day 5', event: 'Victim invests ₹50,000. Receives ₹20,000 "profit" after 2 days.', ai_analysis: 'Ponzi pattern detected: Initial small payouts used to build trust before larger extraction.', risk_score: 72, detection_point: true },
      { step_number: 4, timestamp: 'Day 8', event: '"Invest ₹35,00,000 in our VIP plan for guaranteed 60% returns"', ai_analysis: '🚨 HIGH RISK: Escalation to large amount after trust-building phase. Classic investment scam.', risk_score: 95, detection_point: false },
    ]
  },
  { id: 'sim5', name: 'Courier Package Scam', description: 'Simulate a courier scam where the caller claims a package with illegal items is seized.', difficulty: 'medium', category: 'Social Engineering', icon: 'Package',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'Call from "FedEx Customer Service": "A package in your name has been seized by customs."', ai_analysis: 'Unsolicited call from unknown number claiming to be courier service.', risk_score: 25, detection_point: false },
      { step_number: 2, timestamp: '02:00', event: '"The package contains 5 fake passports and drugs. We are connecting you to the police."', ai_analysis: '⚠️ Fear tactics detected. Legitimate courier services don\'t connect to police directly.', risk_score: 60, detection_point: false },
      { step_number: 3, timestamp: '05:00', event: '"Police officer" demands ₹6,50,000 bail amount to prevent arrest', ai_analysis: '🚨 SCAM CONFIRMED: Multi-actor social engineering. No bail is collected via phone transfer.', risk_score: 92, detection_point: true },
    ]
  },
  { id: 'sim6', name: 'SIM Swap Attack', description: 'Simulate a SIM swap attack where the attacker takes over the victim\'s mobile number.', difficulty: 'expert', category: 'Account Takeover', icon: 'Smartphone',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'Attacker gathers victim info from social media and dark web', ai_analysis: 'Pre-attack reconnaissance phase. No direct indicators yet.', risk_score: 5, detection_point: false },
      { step_number: 2, timestamp: '02:00', event: 'Attacker contacts carrier with fake ID, requests SIM replacement', ai_analysis: 'SIM change event detected by carrier monitoring.', risk_score: 45, detection_point: false },
      { step_number: 3, timestamp: '02:05', event: 'Victim\'s phone loses network. Attacker\'s new SIM activated.', ai_analysis: '⚠️ SIM swap detected! Network loss coincides with SIM change event.', risk_score: 78, detection_point: true },
      { step_number: 4, timestamp: '02:10', event: 'Password reset OTP received on new SIM. Banking password changed.', ai_analysis: '🚨 Account takeover in progress! Password reset from new SIM — all transactions frozen.', risk_score: 95, detection_point: false },
    ]
  },
  { id: 'sim7', name: 'Lottery Prize Scam', description: 'Simulate a lottery/prize scam promising large winnings in exchange for processing fees.', difficulty: 'easy', category: 'Advance Fee Fraud', icon: 'Gift',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'Email: "Congratulations! You\'ve won ₹50,00,000 in the RBI Lucky Draw!"', ai_analysis: 'Lottery scam template detected. RBI does not conduct lotteries.', risk_score: 70, detection_point: true },
      { step_number: 2, timestamp: '01:00', event: '"Pay ₹25,000 processing fee to claim your prize"', ai_analysis: '🚨 Advance fee fraud confirmed. Legitimate prizes never require payment.', risk_score: 95, detection_point: false },
    ]
  },
  { id: 'sim8', name: 'Tech Support Scam', description: 'Simulate a tech support scam where the attacker remotely accesses the victim\'s device.', difficulty: 'medium', category: 'Remote Access', icon: 'Monitor',
    steps: [
      { step_number: 1, timestamp: '00:00', event: 'Pop-up: "Your computer is infected! Call Microsoft Support: 1800-XXX-XXXX"', ai_analysis: 'Fake tech support pop-up detected. Legitimate companies don\'t show such warnings.', risk_score: 40, detection_point: false },
      { step_number: 2, timestamp: '05:00', event: '"Support agent" asks victim to install AnyDesk for remote access', ai_analysis: '⚠️ Remote access tool installation requested. High risk of device compromise.', risk_score: 72, detection_point: true },
      { step_number: 3, timestamp: '10:00', event: 'Attacker accesses banking app via remote desktop', ai_analysis: '🚨 Unauthorized banking access via remote session! All sessions terminated.', risk_score: 96, detection_point: false },
    ]
  },
];

// ============ ALERTS ============
export const demoAlerts: Alert[] = [
  { id: 'a1', type: 'fraud', title: 'Digital Arrest Scam Detected', message: 'A live call impersonating CBI officer was intercepted. Transaction of ₹12,00,000 has been blocked.', severity: 'critical', status: 'unread', source: 'Voice AI Engine', created_at: new Date(Date.now() - 1800000).toISOString() },
  { id: 'a2', type: 'threat', title: 'APT-29 C2 Communication', message: 'Outbound traffic to known C2 server detected and blocked on SWIFT gateway.', severity: 'critical', status: 'unread', source: 'Network IDS', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: 'a3', type: 'fraud', title: 'UPI Velocity Anomaly', message: '3 transactions of ₹99,000 each within 10 minutes from account xxxx1234.', severity: 'high', status: 'unread', source: 'Fraud Engine', created_at: new Date(Date.now() - 5400000).toISOString() },
  { id: 'a4', type: 'threat', title: 'Brute Force on Admin Portal', message: '847 failed login attempts from IP 103.xx.xx.42 in 5 minutes. IP blocked.', severity: 'high', status: 'read', source: 'WAF', created_at: new Date(Date.now() - 7200000).toISOString() },
  { id: 'a5', type: 'system', title: 'AI Model Update Deployed', message: 'Fraud detection model v3.7.2 deployed with 2.3% precision improvement.', severity: 'low', status: 'read', source: 'ML Pipeline', created_at: new Date(Date.now() - 10800000).toISOString() },
  { id: 'a6', type: 'fraud', title: 'SIM Swap Alert', message: 'SIM swap detected for customer Sneha Reddy. Account frozen automatically.', severity: 'critical', status: 'actioned', source: 'SIM Monitor', created_at: new Date(Date.now() - 14400000).toISOString() },
  { id: 'a7', type: 'family', title: 'Family Safety Alert', message: 'Your mother (Sunita Sharma) received a suspicious call from +91-70xxx. Alert sent.', severity: 'high', status: 'unread', source: 'Family Shield', created_at: new Date(Date.now() - 18000000).toISOString() },
  { id: 'a8', type: 'threat', title: 'Phishing Domain Active', message: 'New phishing domain hdfc-banking-verify.in detected targeting HDFC customers.', severity: 'high', status: 'read', source: 'Domain Monitor', created_at: new Date(Date.now() - 21600000).toISOString() },
  { id: 'a9', type: 'fraud', title: 'Mule Account Network', message: 'Network of 12 mule accounts identified. ₹8,50,000 in layered transactions flagged.', severity: 'high', status: 'actioned', source: 'Graph Analytics', created_at: new Date(Date.now() - 28800000).toISOString() },
  { id: 'a10', type: 'system', title: 'Certificate Expiry Warning', message: 'SSL certificate for payments.trustshield.ai expires in 14 days.', severity: 'medium', status: 'unread', source: 'Cert Monitor', created_at: new Date(Date.now() - 36000000).toISOString() },
  { id: 'a11', type: 'threat', title: 'Zero-Day Exploit Attempt', message: 'CVE-2026-XXXX exploitation attempt blocked by WAF on Oracle DB.', severity: 'critical', status: 'actioned', source: 'IPS', created_at: new Date(Date.now() - 43200000).toISOString() },
  { id: 'a12', type: 'fraud', title: 'Investment Scam Campaign', message: 'WhatsApp group "Elite Crypto Traders" identified as investment scam operation.', severity: 'medium', status: 'read', source: 'Pattern Engine', created_at: new Date(Date.now() - 50400000).toISOString() },
  { id: 'a13', type: 'emergency', title: 'Emergency Mode Triggered', message: 'Shake gesture detected on user device. Emergency protocols activated.', severity: 'critical', status: 'actioned', source: 'Mobile App', created_at: new Date(Date.now() - 57600000).toISOString() },
  { id: 'a14', type: 'threat', title: 'Supply Chain Risk', message: 'Compromised npm package lodash-utils@2.1.0 detected in project dependencies.', severity: 'high', status: 'unread', source: 'SCA Scanner', created_at: new Date(Date.now() - 64800000).toISOString() },
  { id: 'a15', type: 'fraud', title: 'KYC Scam Campaign', message: '45 customers in Pune targeted with fake KYC SMS campaign.', severity: 'medium', status: 'read', source: 'SMS Analyzer', created_at: new Date(Date.now() - 72000000).toISOString() },
  { id: 'a16', type: 'threat', title: 'Credential Stuffing', message: '12,000 credential pairs tested against mobile banking API. Rate limiting enforced.', severity: 'high', status: 'actioned', source: 'API Gateway', created_at: new Date(Date.now() - 79200000).toISOString() },
  { id: 'a17', type: 'fraud', title: 'QR Code Attack', message: 'Malicious QR codes detected at 3 Mumbai ATM locations.', severity: 'high', status: 'read', source: 'QR Scanner', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 'a18', type: 'system', title: 'Database Backup Complete', message: 'Automated backup of security event database completed successfully.', severity: 'low', status: 'read', source: 'System', created_at: new Date(Date.now() - 93600000).toISOString() },
  { id: 'a19', type: 'family', title: 'Father Added to Shield', message: 'Ramesh Sharma has been added to your Family Shield protection.', severity: 'low', status: 'read', source: 'Family Shield', created_at: new Date(Date.now() - 100800000).toISOString() },
  { id: 'a20', type: 'threat', title: 'Ransomware IOCs Updated', message: '47 new Lazarus Group IOCs added to blocklist from CERT-In advisory.', severity: 'medium', status: 'read', source: 'Threat Intel', created_at: new Date(Date.now() - 108000000).toISOString() },
];

// ============ FAMILY MEMBERS ============
export const demoFamilyMembers: FamilyMember[] = [
  { id: 'fm1', name: 'Sunita Sharma', phone: '+91 98765 11111', relationship: 'Mother', last_activity: new Date(Date.now() - 3600000).toISOString(), protection_status: 'active' },
  { id: 'fm2', name: 'Ramesh Sharma', phone: '+91 98765 22222', relationship: 'Father', last_activity: new Date(Date.now() - 7200000).toISOString(), protection_status: 'active' },
  { id: 'fm3', name: 'Neha Sharma', phone: '+91 98765 33333', relationship: 'Sister', last_activity: new Date(Date.now() - 1800000).toISOString(), protection_status: 'warning' },
  { id: 'fm4', name: 'Rohan Sharma', phone: '+91 98765 44444', relationship: 'Brother', last_activity: new Date(Date.now() - 14400000).toISOString(), protection_status: 'active' },
  { id: 'fm5', name: 'Deepika Sharma', phone: '+91 98765 55555', relationship: 'Spouse', last_activity: new Date(Date.now() - 900000).toISOString(), protection_status: 'active' },
];

// ============ SCAM TYPES ============
export const demoScamTypes: ScamType[] = [
  { id: 'sc1', name: 'Digital Arrest Scam', icon: 'Phone', description: 'Scammers impersonate law enforcement officers and threaten victims with immediate arrest unless they transfer money.', detection_count: 2847, how_it_works: ['Caller claims to be from CBI/Police/ED/Customs', 'Claims victim\'s Aadhaar/PAN is linked to criminal case', 'Threatens immediate arrest and FIR registration', 'Demands money transfer to "safe account" or "escrow"', 'May use video call with fake police uniform'], common_phrases: ['Digital arrest warrant issued', 'Your Aadhaar is used in money laundering', 'FIR will be registered in your name', 'Transfer to Supreme Court escrow account', 'Do not tell anyone or you will be arrested'], red_flags: ['No legitimate law enforcement demands money over phone', 'Real arrest warrants are served in person by police', 'No "digital arrest" concept exists in Indian law', 'CBI/ED never calls to demand money'], ai_capability: 'TrustShield AI analyzes call patterns, voice stress, authority impersonation language, and urgency manipulation with 97% accuracy.', reported_cases: 12450 },
  { id: 'sc2', name: 'KYC Update Scam', icon: 'FileText', description: 'Victims receive SMS/email claiming their KYC is expiring and must be updated via a malicious link.', detection_count: 4523, how_it_works: ['SMS/Email sent claiming KYC expiry', 'Link directs to fake bank website', 'Victim enters credentials on phishing page', 'Follow-up call asks for OTP', 'Account drained within minutes'], common_phrases: ['Your KYC is expiring today', 'Account will be blocked in 24 hours', 'Click here to update KYC immediately', 'Share OTP for verification'], red_flags: ['Banks never send KYC links via SMS', 'Urgency to update "today" is a red flag', 'Never share OTP with anyone', 'Check URL carefully for misspellings'], ai_capability: 'SMS content analysis detects KYC scam language patterns. URL scanner identifies phishing domains with 99% accuracy.', reported_cases: 28900 },
  { id: 'sc3', name: 'Courier/Package Scam', icon: 'Package', description: 'Callers claim a courier package in the victim\'s name has been seized with illegal contents.', detection_count: 1892, how_it_works: ['Call from "courier company" about seized package', 'Claims package contains drugs/passports/contraband', 'Transfers call to fake "police officer"', 'Demands bail money to avoid arrest', 'May ask for personal details for "verification"'], common_phrases: ['Package seized by customs', 'Drugs found in your parcel', 'Connecting you to police station', 'Pay bail amount immediately'], red_flags: ['Courier companies don\'t call about seized packages', 'Police don\'t collect bail over phone', 'No one can "connect" you to police for bail'], ai_capability: 'Real-time call analysis detects multi-actor scam patterns and fake authority impersonation.', reported_cases: 8700 },
  { id: 'sc4', name: 'Lottery/Prize Scam', icon: 'Gift', description: 'Victims are told they\'ve won a lottery or prize and must pay processing fees to claim it.', detection_count: 3156, how_it_works: ['SMS/Email/Call claiming lottery win', 'Asked to pay "processing fee" or "tax"', 'Fake website shows winning confirmation', 'Multiple fees demanded at different stages', 'Prize never delivered'], common_phrases: ['Congratulations! You\'ve won ₹50,00,000', 'Pay ₹25,000 processing fee', 'RBI Lucky Draw winner', 'You\'ve been selected randomly'], red_flags: ['You can\'t win a lottery you didn\'t enter', 'Legitimate prizes don\'t require payment', 'RBI doesn\'t conduct lotteries', 'Processing fees are always a scam'], ai_capability: 'Pattern matching identifies lottery scam templates across SMS, email, and call transcripts.', reported_cases: 15600 },
  { id: 'sc5', name: 'Investment/Crypto Scam', icon: 'TrendingUp', description: 'Victims are lured with unrealistic returns on cryptocurrency or stock investments.', detection_count: 2234, how_it_works: ['Recruited via social media or WhatsApp group', 'Shown fake trading platform with fake profits', 'Initial small investment returns paid (Ponzi)', 'Encouraged to invest larger amounts', 'Platform disappears with all invested money'], common_phrases: ['Guaranteed 40% monthly returns', 'Risk-free crypto investment', 'Limited slots available', 'Our AI trading bot never loses'], red_flags: ['No investment guarantees returns', '40%+ monthly returns are impossible', 'Pressure to invest quickly', 'Unregulated platforms'], ai_capability: 'Financial pattern analysis detects Ponzi schemes and unrealistic return promises with behavioral analysis.', reported_cases: 6800 },
  { id: 'sc6', name: 'Friend Asking Money', icon: 'Users', description: 'Scammers hack social media accounts and message contacts asking for urgent money.', detection_count: 1567, how_it_works: ['Social media account is hacked/cloned', 'Messages sent to all contacts', 'Urgent story about being stuck/medical emergency', 'Asks for immediate UPI transfer', 'Real person is unaware their account is compromised'], common_phrases: ['I\'m stuck at hospital, send ₹10,000 urgently', 'My wallet was stolen, please help', 'I\'ll return the money tomorrow', 'Can\'t call right now, just transfer'], red_flags: ['Always verify via phone call before transferring', 'Check for subtle changes in communication style', 'Urgency without ability to call is suspicious', 'Verify the UPI ID belongs to your friend'], ai_capability: 'Communication style analysis and social graph verification detect account impersonation.', reported_cases: 9200 },
  { id: 'sc7', name: 'Fake Refund Scam', icon: 'RotateCcw', description: 'Scammers pose as companies offering refunds but trick victims into making payments.', detection_count: 1890, how_it_works: ['Call/SMS claiming refund for previous purchase', 'Asked to install remote access app', 'Scammer accesses phone remotely', 'UPI collect request sent (money goes OUT)', 'Victim thinks they\'re receiving money but are paying'], common_phrases: ['Your refund of ₹2,500 is pending', 'Install AnyDesk for verification', 'Enter your UPI PIN to receive refund', 'Accept this UPI request to get your money'], red_flags: ['Refunds never require you to enter PIN', 'No legitimate company asks for remote access', 'UPI collect requests DEBIT your account', 'Never install apps on caller\'s instruction'], ai_capability: 'UPI transaction direction analysis and remote access app detection prevent reverse-payment frauds.', reported_cases: 11300 },
  { id: 'sc8', name: 'Tech Support Scam', icon: 'Monitor', description: 'Fake tech support calls or pop-ups trick victims into giving remote access to their devices.', detection_count: 1345, how_it_works: ['Scary pop-up about virus/hacking', 'Victim calls fake support number', 'Asked to install remote access software', 'Scammer shows fake "problems" on computer', 'Charges for unnecessary "repairs" or steals data'], common_phrases: ['Your computer is infected with virus', 'Call Microsoft Support immediately', 'Your bank account is compromised', 'We need remote access to fix the issue'], red_flags: ['Microsoft/Apple never show pop-up warnings', 'No legitimate company cold-calls for tech support', 'Never give remote access to strangers', 'Pop-up numbers are always fake'], ai_capability: 'Browser pop-up detection and remote access monitoring prevent unauthorized device access.', reported_cases: 5400 },
];

// ============ CALLER VERIFICATION DEMO RESULT ============
export const demoCallerResult: CallerVerifyResult = {
  phone_number: '+91 88765 43210',
  risk_score: 92,
  reputation: 'dangerous',
  reports_count: 347,
  scam_types: ['Digital Arrest Scam', 'CBI Impersonation', 'Money Laundering Threat'],
  ai_explanation: 'This number has been reported 347 times across multiple fraud databases. It is primarily associated with digital arrest scams where callers impersonate CBI officers. The number shows a call pattern of 50-80 calls per day to different numbers, typical of organized scam call centers. Geographic analysis suggests the calls originate from a VoIP service.',
  similar_numbers: ['+91 88765 43211', '+91 88765 43212', '+91 88765 43215', '+91 88765 43220'],
  recommendation: 'block',
};

// ============ SMS VERIFICATION DEMO RESULT ============
export const demoSMSResult: SMSVerifyResult = {
  authenticity_score: 12,
  is_fake_refund: false,
  phishing_link_detected: true,
  urgency_manipulation: true,
  flagged_phrases: [
    { phrase: 'KYC is expiring today', reason: 'Urgency manipulation — banks provide 30+ days notice', start_index: 25, end_index: 48 },
    { phrase: 'Account will be blocked', reason: 'Fear-based coercion language', start_index: 50, end_index: 74 },
    { phrase: 'http://sbi-kyc-update.com', reason: 'Phishing URL — domain registered 2 days ago, not an official SBI domain', start_index: 95, end_index: 122 },
  ],
  cross_reference: 'SBI officially communicates KYC updates via registered email and in-app notifications only. They never send SMS links for KYC updates.',
  ai_explanation: 'This SMS exhibits multiple indicators of a KYC phishing scam: (1) False urgency with "expiring today", (2) Threat of account blocking, (3) Malicious URL that mimics SBI domain but is actually a phishing site. The URL was registered 2 days ago and is hosted on a server in Russia. Authenticity score: 12/100 — this is almost certainly a scam.',
  verdict: 'scam',
};

// ============ LIVE SCORING DEMO ============
export const demoConversationScore: ConversationScoreResponse = {
  overall_risk: 87,
  scam_probability: 91,
  detected_scam_type: 'Digital Arrest Scam',
  flagged_phrases: [
    { phrase: 'I am Inspector Verma from CBI', reason: 'Authority impersonation — CBI officers don\'t make such calls', start_index: 0, end_index: 30 },
    { phrase: 'your Aadhaar number is linked to a money laundering case', reason: 'False accusation to create fear', start_index: 32, end_index: 88 },
    { phrase: 'you will be arrested within 2 hours', reason: 'Urgency manipulation and false threat', start_index: 90, end_index: 124 },
    { phrase: 'transfer ₹12,00,000 to this safe account', reason: 'Financial coercion — no legitimate authority demands money transfer', start_index: 126, end_index: 165 },
  ],
  urgency_score: 92,
  manipulation_score: 88,
  financial_pressure_score: 95,
  ai_explanation: 'This conversation exhibits extreme risk indicators consistent with a digital arrest scam. The caller impersonates a CBI officer (authority impersonation), makes false accusations about money laundering (fear creation), threatens immediate arrest (urgency manipulation), and demands a large money transfer (financial coercion). All four pillars of a digital arrest scam are present.',
};

// ============ ANALYTICS DATA ============
export const demoAnalyticsData = {
  detectionRate: 98.7,
  avgResponseTime: 1.2,
  falsePositiveRate: 2.1,
  threatsPerDay: 127,
  fraudByType: [
    { type: 'Digital Arrest', count: 284, trend: 15 },
    { type: 'UPI Fraud', count: 452, trend: -8 },
    { type: 'Phishing', count: 389, trend: 5 },
    { type: 'SIM Swap', count: 98, trend: -12 },
    { type: 'Investment Scam', count: 223, trend: 22 },
    { type: 'KYC Scam', count: 178, trend: -3 },
    { type: 'Courier Scam', count: 189, trend: 10 },
    { type: 'Account Takeover', count: 145, trend: -5 },
  ],
  topAttackVectors: [
    { vector: 'Social Engineering', percentage: 38 },
    { vector: 'Phishing (SMS)', percentage: 24 },
    { vector: 'Phishing (Email)', percentage: 15 },
    { vector: 'Malware', percentage: 10 },
    { vector: 'Network Attack', percentage: 8 },
    { vector: 'Insider Threat', percentage: 5 },
  ],
  regionData: [
    { region: 'Mumbai', cases: 456 },
    { region: 'Delhi NCR', cases: 389 },
    { region: 'Bangalore', cases: 312 },
    { region: 'Hyderabad', cases: 278 },
    { region: 'Chennai', cases: 234 },
    { region: 'Pune', cases: 198 },
    { region: 'Kolkata', cases: 167 },
    { region: 'Ahmedabad', cases: 145 },
  ],
};
