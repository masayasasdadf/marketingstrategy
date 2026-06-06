import { AgentId } from "./types";

export type AgentDefinition = {
  id: AgentId;
  name: string;
  personaFile: string;
  color: string;
  icon: string;
};

export const agents: Record<AgentId, AgentDefinition> = {
  strategist: {
    id: "strategist",
    name: "戦略家A",
    personaFile: "strategist.md",
    color: "red",
    icon: "⚔️",
  },
  scholar: {
    id: "scholar",
    name: "理論家B",
    personaFile: "scholar.md",
    color: "blue",
    icon: "📊",
  },
  experienceCeo: {
    id: "experienceCeo",
    name: "ブランド経営者C",
    personaFile: "experience-ceo.md",
    color: "green",
    icon: "🏨",
  },
  chairman: {
    id: "chairman",
    name: "議長",
    personaFile: "chairman.md",
    color: "purple",
    icon: "🎯",
  },
};

export const memberAgents: AgentId[] = ["strategist", "scholar", "experienceCeo"];
