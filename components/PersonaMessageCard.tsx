"use client";

import { MeetingMessage } from "@/lib/meeting/types";

type Props = {
  message: MeetingMessage;
};

const speakerStyles: Record<string, { border: string; badge: string; icon: string }> = {
  strategist: {
    border: "border-l-red-500",
    badge: "bg-red-100 text-red-800",
    icon: "⚔️",
  },
  scholar: {
    border: "border-l-blue-500",
    badge: "bg-blue-100 text-blue-800",
    icon: "📊",
  },
  experienceCeo: {
    border: "border-l-green-500",
    badge: "bg-green-100 text-green-800",
    icon: "🏨",
  },
  chairman: {
    border: "border-l-purple-500",
    badge: "bg-purple-100 text-purple-800",
    icon: "🎯",
  },
};

function formatContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("### ")) {
      elements.push(
        <h4 key={key++} className="text-sm font-bold text-gray-800 mt-4 mb-1">
          {line.replace(/^###\s+/, "")}
        </h4>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h3 key={key++} className="text-base font-bold text-gray-900 mt-4 mb-2">
          {line.replace(/^##\s+/, "")}
        </h3>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <h2 key={key++} className="text-lg font-bold text-gray-900 mt-4 mb-2">
          {line.replace(/^#\s+/, "")}
        </h2>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      elements.push(
        <li key={key++} className="text-sm text-gray-700 ml-4 list-disc">
          {line.replace(/^[-*]\s+/, "")}
        </li>
      );
    } else if (line.match(/^\d+\.\s/)) {
      elements.push(
        <li key={key++} className="text-sm text-gray-700 ml-4 list-decimal">
          {line.replace(/^\d+\.\s+/, "")}
        </li>
      );
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <p key={key++} className="text-sm font-bold text-gray-800">
          {line.replace(/\*\*/g, "")}
        </p>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      const formatted = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>");
      elements.push(
        <p
          key={key++}
          className="text-sm text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatted }}
        />
      );
    }
  }

  return elements;
}

export default function PersonaMessageCard({ message }: Props) {
  const style = speakerStyles[message.speaker] ?? speakerStyles.chairman;

  return (
    <div className={`bg-white border border-gray-200 border-l-4 ${style.border} rounded-lg p-5 shadow-sm`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{style.icon}</span>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${style.badge}`}>
          {message.speakerName}
        </span>
      </div>
      <div className="space-y-1">{formatContent(message.content)}</div>
    </div>
  );
}
