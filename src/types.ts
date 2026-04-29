import type { ReactNode } from 'react';

export type View = 'DASHBOARD' | 'LOG_DETAILS' | 'SCENARIO_EDITOR' | 'RUNNING';
export type Status = 'PASSED' | 'FAILED' | 'TESTING' | 'IDLE' | 'ACTIVE' | 'PAUSED' | 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
export type AgentType = 'REASONING' | 'CREATIVE' | 'PRECISE' | 'FLASH';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: Status;
  progress: number;
  scenarioIds: string[];
}

export interface Scenario {
  id: string;
  name: string;
  lastRun: string;
  status: Status;
  details?: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  content: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'json';
  campaignId?: string;
}

export interface EvalResult {
  agentType: AgentType;
  icon: ReactNode;
  title: string;
  model: string;
  text: string;
  tokens: number;
  latency: string;
  cost: string;
  iframeSrcDoc: string;
}

export interface RunningScenario {
  name: string;
  status: 'COMPLETED' | 'RUNNING' | 'PENDING';
}

export interface TestCase {
  id: string;
  tc: string;
  name: string;
  tags: string[];
}

export interface ScenarioQuestion {
  id: string;
  text: string;
  source: 'MANUAL' | 'CUSTOMER_MESSAGE' | 'SEED';
}

export interface ConversationMessage {
  id: string;
  speaker: 'customer' | 'agent';
  text: string;
  timestamp: string;
}
