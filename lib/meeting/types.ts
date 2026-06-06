export type AgentId =
  | "strategist"
  | "scholar"
  | "experienceCeo"
  | "chairman";

export type MeetingRound =
  | "agenda"
  | "initialOpinion"
  | "critique1"
  | "critique2"
  | "chairmanSummary"
  | "finalCritique"
  | "finalProposal"
  | "finalDecision";

export type MeetingMessage = {
  id: string;
  round: string;
  roundLabel: string;
  speaker: AgentId;
  speakerName: string;
  content: string;
  createdAt: string;
};

export type MeetingInput = {
  idea: string;
  objective?: string;
  targetHypothesis?: string;
  competitors?: string;
  budget?: string;
  constraints?: string;
  outputMode?: string;
};

export type MeetingResult = {
  messages: MeetingMessage[];
  finalDecision: string;
};
