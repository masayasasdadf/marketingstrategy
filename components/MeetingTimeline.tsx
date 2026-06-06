"use client";

import { useState } from "react";
import { MeetingMessage } from "@/lib/meeting/types";
import PersonaMessageCard from "./PersonaMessageCard";
import FinalDecision from "./FinalDecision";

type Props = {
  messages: MeetingMessage[];
  finalDecision: string;
};

const roundOrder = [
  "agenda",
  "initialOpinion",
  "critique1",
  "critique2",
  "chairmanSummary",
  "finalCritique",
  "finalProposal",
  "finalDecision",
];

export default function MeetingTimeline({ messages, finalDecision }: Props) {
  const [allCopied, setAllCopied] = useState(false);

  const groupedMessages: Record<string, MeetingMessage[]> = {};
  for (const msg of messages) {
    if (!groupedMessages[msg.round]) groupedMessages[msg.round] = [];
    groupedMessages[msg.round].push(msg);
  }

  const orderedRounds = roundOrder.filter((r) => groupedMessages[r]);

  const handleCopyAll = async () => {
    const text = messages
      .map((m) => `【${m.roundLabel}】${m.speakerName}\n\n${m.content}`)
      .join("\n\n---\n\n");
    await navigator.clipboard.writeText(text);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2000);
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-end">
        <button
          onClick={handleCopyAll}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          {allCopied ? "✓ コピー済み" : "📋 全会議ログをコピー"}
        </button>
      </div>

      {orderedRounds.map((round) => {
        const msgs = groupedMessages[round];
        const roundLabel = msgs[0].roundLabel;
        const isFinalDecision = round === "finalDecision";

        if (isFinalDecision) {
          return (
            <section key={round} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {roundLabel}
                </span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>
              <FinalDecision content={finalDecision} />
            </section>
          );
        }

        return (
          <section key={round} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {roundLabel}
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            <div className="space-y-4">
              {msgs.map((msg) => (
                <PersonaMessageCard key={msg.id} message={msg} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
