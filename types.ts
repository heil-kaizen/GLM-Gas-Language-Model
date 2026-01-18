
export enum ExperimentType {
  UI = 'UI',
  WIREFRAME = 'WIREFRAME',
  IMAGE = 'IMAGE',
  TEXT = 'TEXT'
}

export enum AgentMood {
  STOIC = 'STOIC',
  ANGER = 'ANGER',
  HAPPY = 'HAPPY',
  DEPRESSED = 'DEPRESSED',
  FUNNY = 'FUNNY'
}

export type Theme = 'YELLOW' | 'CYAN' | 'AMBER' | 'GREEN' | 'WHITE';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ExperimentState {
  id: string;
  type: ExperimentType;
  content: string; // HTML string or Image URL or Last Text response
  messages?: ChatMessage[]; // Full chat history for TEXT experiments
  timestamp: number;
  prompt: string;
  mood?: AgentMood; // specific to TEXT/GLM chat
}

export interface GeminiConfig {
  model: string;
  systemInstruction?: string;
}
