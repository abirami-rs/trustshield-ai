// ============ User & Auth ============
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
  phone?: string;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

// ============ Threats ============
export interface Threat {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  status: 'active' | 'mitigated' | 'investigating' | 'resolved';
  source: string;
  confidence: number;
  indicators: string[];
  recommendations: string[];
  ai_explanation: string;
  created_at: string;
  updated_at: string;
}

export interface ThreatIntel {
  id: string;
  type: 'ip' | 'domain' | 'hash' | 'email' | 'phone';
  value: string;
  risk_score: number;
  source: string;
  first_seen: string;
  last_seen: string;
  tags: string[];
  description: string;
}

// ============ Fraud ============
export interface FraudCase {
  id: string;
  case_number: string;
  type: string;
  status: 'open' | 'investigating' | 'resolved' | 'escalated';
  victim_name: string;
  victim_phone: string;
  amount: number;
  currency: string;
  risk_score: number;
  channel: string;
  ai_explanation: string;
  features: FeatureContribution[];
  timeline: CaseEvent[];
  created_at: string;
  updated_at: string;
}

export interface FeatureContribution {
  feature: string;
  contribution: number;
  direction: 'positive' | 'negative';
}

export interface CaseEvent {
  timestamp: string;
  event: string;
  details: string;
}

export interface Transaction {
  id: string;
  sender: string;
  receiver: string;
  amount: number;
  currency: string;
  type: string;
  channel: string;
  status: 'completed' | 'blocked' | 'flagged' | 'pending';
  risk_score: number;
  timestamp: string;
  location?: string;
}

// ============ Scanner ============
export interface ScanResult {
  id: string;
  type: 'qr' | 'url' | 'upi';
  input: string;
  risk_score: number;
  is_malicious: boolean;
  threats_found: string[];
  details: Record<string, unknown>;
  ai_analysis: string;
  scanned_at: string;
}

// ============ Graph Intelligence ============
export interface GraphNode {
  id: string;
  label: string;
  type: 'phone' | 'upi' | 'device' | 'bank_account' | 'victim' | 'suspect';
  risk_score: number;
  metadata: Record<string, unknown>;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
  weight: number;
  label?: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// ============ Alerts ============
export interface Alert {
  id: string;
  type: 'fraud' | 'threat' | 'system' | 'family' | 'emergency';
  title: string;
  message: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'unread' | 'read' | 'actioned';
  source: string;
  created_at: string;
}

// ============ Quantum ============
export interface QuantumMetric {
  id: string;
  system_name: string;
  algorithm: string;
  key_size: number;
  vulnerability_score: number;
  migration_status: 'not_started' | 'planning' | 'in_progress' | 'completed';
  migration_progress: number;
  estimated_completion: string;
  risk_level: 'critical' | 'high' | 'medium' | 'low';
  recommendation: string;
}

// ============ Simulator ============
export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  category: string;
  icon: string;
  steps: SimulationStep[];
}

export interface SimulationStep {
  step_number: number;
  timestamp: string;
  event: string;
  ai_analysis: string;
  risk_score: number;
  detection_point: boolean;
}

export interface SimulationResult {
  scenario_id: string;
  outcome: 'blocked' | 'detected' | 'prevented' | 'missed';
  total_steps: number;
  detection_step: number;
  risk_trajectory: number[];
  feature_importance: FeatureContribution[];
  ai_explanation: string;
  duration_ms: number;
}

// ============ Dashboard ============
export interface DashboardStats {
  threats_blocked: number;
  fraud_prevented_amount: number;
  active_alerts: number;
  system_risk_score: number;
  threats_trend: number;
  fraud_trend: number;
  alerts_trend: number;
  risk_trend: number;
}

export interface LiveFeedEvent {
  id: string;
  type: 'threat' | 'fraud' | 'scan' | 'alert' | 'system';
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  title: string;
  description: string;
  timestamp: string;
  source: string;
}

export interface TimelinePoint {
  date: string;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

// ============ Caller/SMS Verification ============
export interface CallerVerifyResult {
  phone_number: string;
  risk_score: number;
  reputation: 'safe' | 'suspicious' | 'dangerous';
  reports_count: number;
  scam_types: string[];
  ai_explanation: string;
  similar_numbers: string[];
  recommendation: 'answer' | 'caution' | 'block';
}

export interface SMSVerifyResult {
  authenticity_score: number;
  is_fake_refund: boolean;
  phishing_link_detected: boolean;
  urgency_manipulation: boolean;
  flagged_phrases: FlaggedPhrase[];
  cross_reference: string;
  ai_explanation: string;
  verdict: 'legitimate' | 'suspicious' | 'scam';
}

export interface FlaggedPhrase {
  phrase: string;
  reason: string;
  start_index: number;
  end_index: number;
}

// ============ Live Scoring ============
export interface ConversationScoreResponse {
  overall_risk: number;
  scam_probability: number;
  detected_scam_type: string | null;
  flagged_phrases: FlaggedPhrase[];
  urgency_score: number;
  manipulation_score: number;
  financial_pressure_score: number;
  ai_explanation: string;
}

// ============ Family Shield ============
export interface FamilyMember {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  last_activity: string;
  protection_status: 'active' | 'warning' | 'danger';
  avatar?: string;
}

// ============ Scam Types ============
export interface ScamType {
  id: string;
  name: string;
  icon: string;
  description: string;
  detection_count: number;
  how_it_works: string[];
  common_phrases: string[];
  red_flags: string[];
  ai_capability: string;
  reported_cases: number;
}

// ============ Explainable AI ============
export interface ExplainableResult {
  prediction: string;
  confidence: number;
  features: FeatureContribution[];
  explanation: string;
  model_version: string;
}
