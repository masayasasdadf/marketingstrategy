import { callDeepSeek } from "../ai/deepseek";
import { agents, memberAgents } from "./agents";
import { buildSystemPrompt } from "./prompts";
import { AgentId, MeetingInput, MeetingMessage, MeetingResult, MeetingRound } from "./types";

const roundLabels: Record<MeetingRound, string> = {
  agenda: "Round 0：議長の論点設定",
  initialOpinion: "Round 1：初期見解",
  critique1: "Round 2-1：初回反論",
  critique2: "Round 2-2：再反論",
  chairmanSummary: "Round 2.5：議長の中間整理",
  finalCritique: "Round 2-3：最終反論",
  finalProposal: "Round 3：最終提案",
  finalDecision: "Round 4：最終決議",
};

function formatMeetingLog(messages: MeetingMessage[]): string {
  if (messages.length === 0) return "（まだ発言はありません）";

  const grouped: Record<string, MeetingMessage[]> = {};
  for (const msg of messages) {
    if (!grouped[msg.roundLabel]) grouped[msg.roundLabel] = [];
    grouped[msg.roundLabel].push(msg);
  }

  return Object.entries(grouped)
    .map(([roundLabel, msgs]) => {
      const entries = msgs.map((m) => `${m.speakerName}：\n${m.content}`).join("\n\n");
      return `[${roundLabel}]\n${entries}`;
    })
    .join("\n\n---\n\n");
}

function buildUserPrompt(
  agentId: AgentId,
  round: MeetingRound,
  input: MeetingInput,
  messages: MeetingMessage[]
): string {
  const agent = agents[agentId];
  const roundLabel = roundLabels[round];
  const meetingLog = formatMeetingLog(messages);

  const inputSummary = [
    `【事業アイデア・施策】\n${input.idea}`,
    input.objective ? `【目的・ゴール】\n${input.objective}` : null,
    input.targetHypothesis ? `【ターゲット仮説】\n${input.targetHypothesis}` : null,
    input.competitors ? `【競合・市場環境】\n${input.competitors}` : null,
    input.budget ? `【予算・リソース】\n${input.budget}` : null,
    input.constraints ? `【制約条件】\n${input.constraints}` : null,
    input.outputMode ? `【出力モード】\n${input.outputMode}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  return `あなたは「${agent.name}」として発言してください。

## ユーザー入力

${inputSummary}

## これまでの会議ログ

${meetingLog}

## 現在のラウンド

${roundLabel}

## あなたが今回やるべきこと

ラウンド指示に従い、会議ログを踏まえた上で発言してください。
過去の発言を参照し、相互反論・補強・修正を行ってください。`;
}

async function runAgent(
  agentId: AgentId,
  round: MeetingRound,
  input: MeetingInput,
  messages: MeetingMessage[]
): Promise<MeetingMessage> {
  const agent = agents[agentId];
  const systemPrompt = await buildSystemPrompt(agentId, round);
  const userPrompt = buildUserPrompt(agentId, round, input, messages);

  const content = await callDeepSeek({ systemPrompt, userPrompt });

  return {
    id: `${agentId}-${round}-${Date.now()}`,
    round,
    roundLabel: roundLabels[round],
    speaker: agentId,
    speakerName: agent.name,
    content,
    createdAt: new Date().toISOString(),
  };
}

export async function runMeeting(input: MeetingInput): Promise<MeetingResult> {
  const messages: MeetingMessage[] = [];

  // Round 0: chairman agenda
  const agendaMsg = await runAgent("chairman", "agenda", input, messages);
  messages.push(agendaMsg);

  // Round 1: initial opinions
  for (const agentId of memberAgents) {
    const msg = await runAgent(agentId, "initialOpinion", input, messages);
    messages.push(msg);
  }

  // Round 2-1: critique1
  for (const agentId of memberAgents) {
    const msg = await runAgent(agentId, "critique1", input, messages);
    messages.push(msg);
  }

  // Round 2-2: critique2
  for (const agentId of memberAgents) {
    const msg = await runAgent(agentId, "critique2", input, messages);
    messages.push(msg);
  }

  // Round 2.5: chairman summary
  const summaryMsg = await runAgent("chairman", "chairmanSummary", input, messages);
  messages.push(summaryMsg);

  // Round 2-3: final critique
  for (const agentId of memberAgents) {
    const msg = await runAgent(agentId, "finalCritique", input, messages);
    messages.push(msg);
  }

  // Round 3: final proposals
  for (const agentId of memberAgents) {
    const msg = await runAgent(agentId, "finalProposal", input, messages);
    messages.push(msg);
  }

  // Round 4: final decision
  const finalMsg = await runAgent("chairman", "finalDecision", input, messages);
  messages.push(finalMsg);

  return {
    messages,
    finalDecision: finalMsg.content,
  };
}
