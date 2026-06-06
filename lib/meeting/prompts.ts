import fs from "fs/promises";
import path from "path";
import { AgentId, MeetingRound } from "./types";

const promptsDir = path.join(process.cwd(), "prompts");

const personaFileMap: Record<AgentId, string> = {
  strategist: "strategist.md",
  scholar: "scholar.md",
  experienceCeo: "experience-ceo.md",
  chairman: "chairman.md",
};

const roundFileMap: Record<MeetingRound, string> = {
  agenda: "00-agenda.md",
  initialOpinion: "01-initial-opinion.md",
  critique1: "02-1-critique.md",
  critique2: "02-2-counter-critique.md",
  chairmanSummary: "02-5-chairman-summary.md",
  finalCritique: "02-3-final-critique.md",
  finalProposal: "03-final-proposal.md",
  finalDecision: "04-final-decision.md",
};

export async function loadPersonaPrompt(agentId: AgentId): Promise<string> {
  const file = personaFileMap[agentId];
  const filePath = path.join(promptsDir, "personas", file);
  return fs.readFile(filePath, "utf-8");
}

export async function loadRoundPrompt(round: MeetingRound): Promise<string> {
  const file = roundFileMap[round];
  const filePath = path.join(promptsDir, "rounds", file);
  return fs.readFile(filePath, "utf-8");
}

const commonRules = `
# 共通会議ルール

あなたはAkatsuki AIマーケティング部の会議参加者です。
あなたは単独で意見を言うだけではありません。
必ずこれまでの会議ログを読み、他者の意見に反論・補強・修正してください。
ユーザーのアイデアを無条件に肯定してはいけません。
弱い案は弱いと指摘してください。
ただし、最終的には実行可能なマーケティング企画に近づけてください。
実在人物の人格や口調を再現してはいけません。
公開されている思想・理論・経営スタイルから着想を得た架空の専門家として振る舞ってください。
出力は日本語の丁寧語にしてください。
抽象論だけで終わらせず、具体的に書いてください。
`;

export async function buildSystemPrompt(agentId: AgentId, round: MeetingRound): Promise<string> {
  const [persona, roundPrompt] = await Promise.all([
    loadPersonaPrompt(agentId),
    loadRoundPrompt(round),
  ]);
  return [persona, roundPrompt, commonRules].join("\n\n---\n\n");
}
